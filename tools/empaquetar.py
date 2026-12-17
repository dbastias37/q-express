"""Genera el ZIP listo para GitHub. Solo recoge archivos conocidos del proyecto."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED, ZIP_STORED
import hashlib
import io
import sys

root = Path(__file__).resolve().parents[1]
out = (Path(sys.argv[1]) if len(sys.argv) > 1 else root.parent / 'Q-Express_22_GitHub_Render.zip').resolve()
if root in out.parents:
    raise SystemExit('Elige un destino fuera del proyecto.')
# El repositorio incluye todas las dependencias del juego y de npm test.
# El material histórico y los originales de producción se pueden extraer aparte.
main = set('''.gitignore README.md ORIGEN.md
    Q-Express.html Iniciar_cooperativo.cmd package.json package-lock.json
    servidor.cjs render.yaml
    windows/cliente.cjs windows/host.cjs windows/red.cjs windows/cliente.nsi
    windows/Servidor.cmd windows/Jugar.cmd windows/Iniciar.cmd windows/empaquetar.py
    windows/CLIENTE.txt windows/HOST.txt tools/anfitrion.public tools/enlace.cjs tools/estado-red.cjs
    tools/audio.cjs tools/autoridad.cjs tools/base.cjs tools/modelo.cjs tools/portable.py tools/meson14.cjs
    tools/sedes.cjs tools/bake.sh tools/escena.cjs tools/hornear.cpp
    tools/invierno.py tools/empaquetar.py pruebas/flujo.js pruebas/resultados17.json'''.split())
extra = {'DOPAMINE_MAXXING.md', 'TIENDA_05.md', 'BANCO_02.md', 'Diagnostico_Q-Express.md'}
for folder in ('dist', 'online', 'pruebas', 'sources', 'tools', 'validacion', 'trailer'):
    for path in (root / folder).rglob('*'):
        rel = path.relative_to(root)
        if not path.is_file() or any(t.startswith('.') or t in ('__pycache__', 'node_modules') for t in rel.parts):
            continue
        if path.is_symlink() or root not in path.resolve().parents:
            continue
        # Las fuentes de la edición 22 se distribuyen junto con los modelos compilados.
        if rel.parent == Path('tools/npc22') and (
            path.suffix in ('.js', '.mjs') or path.name in ('README.md', 'package.json', 'package-lock.json')
        ):
            main.add(rel.as_posix())
            continue
        if folder == 'trailer' and rel.parts[1] not in (
            'fonts','vfx','README.md','movie.cjs','director.js','story.js',
            'cut.py','render.py','music.py','exportar.sh','package.json'):
            continue
        if path.suffix.lower() not in {
            '.html','.css','.js','.cjs','.py','.sh','.json','.sql','.woff','.ttf',
            '.md','.ogg','.txt','.svg','.png','.webp','.jpg','.cpp'}:
            continue
        name = rel.as_posix()
        if folder in ('dist', 'online') or (folder == 'pruebas' and path.suffix == '.cjs' and
            path.stem not in ('exportar','plantas','visual')):
            main.add(name)
        elif name not in main:
            extra.add(name)

def save(z, name, data):
    info = ZipInfo(name, (2026,12,14,2,20,0))
    info.create_system = 3
    info.external_attr = (0o100755 if name.endswith('.sh') else 0o100644) << 16
    z.writestr(info, data, compress_type=ZIP_STORED if name.endswith('.zip') else ZIP_DEFLATED, compresslevel=9)

def materials():
    name = root / 'Materiales.zip'
    # Reconstruir desde los originales extraídos, o conservar la copia recibida.
    if name.is_file() and not (root / 'trailer/README.md').is_file():
        with ZipFile(name) as z:
            if z.testzip() is not None:
                raise ValueError('Materiales.zip está dañado.')
        return name.read_bytes()
    buf = io.BytesIO()
    with ZipFile(buf, 'w') as z:
        for key in sorted(extra):
            save(z, key, (root/key).read_bytes())
    return buf.getvalue()

extras = materials()
with ZipFile(out, 'w') as z:
    sums = []
    for key in sorted(main | {'Materiales.zip'}):
        data = extras if key == 'Materiales.zip' else (root/key).read_bytes()
        sums.append(hashlib.sha256(data).hexdigest()+'  '+key+'\n')
        save(z, key, data)
    save(z, 'SHA256.txt', ''.join(sums).encode())
print(out.name, len(sums)+1, 'archivos', out.stat().st_size, 'bytes', hashlib.sha256(out.read_bytes()).hexdigest())
