"""Construye los paquetes fuera del repositorio. La clave nunca pasa por el cliente."""
from pathlib import Path
import hashlib, shutil, subprocess, sys, zipfile
root = Path(__file__).resolve().parents[1]
out = Path(sys.argv[1]).resolve()
if out == root or root in out.parents:
    raise SystemExit("Elige una carpeta privada fuera del repositorio.")
windows = root / "windows"
node_sha = "48d1892809ac34d21aed7b21b3fbf6d6a4273b34a6637215e02f2d8fcefcb38e"
if hashlib.sha256((out / "node.exe").read_bytes()).hexdigest() != node_sha:
    raise SystemExit("Se requiere node.exe oficial 24.24.0 x64.")
subprocess.run(["node", "-e", """
 const fs=require('fs'),crypto=require('crypto');
 const pem=crypto.createPublicKey(fs.readFileSync(process.argv[1])).export({type:'spki',format:'pem'});
 if(pem.trim()!==fs.readFileSync('tools/anfitrion.public','utf8').trim())process.exit(1);
""", str(out / "anfitrion.key")], cwd=root, check=True)
for kind in ("cliente", "host"):
    folder = out / kind
    if folder.exists():
        raise SystemExit(f"Ya existe {folder}. Elige un destino de compilación vacío.")
    folder.mkdir()
    def copy(src, dest):
        target = folder / dest
        target.parent.mkdir(parents=True, exist_ok=True)
        if src.is_dir():
            shutil.copytree(src, target)
        else:
            shutil.copy2(src, target)
    for filename in ("node.exe", "node.LICENSE"):
        copy(out / filename, filename)
    for rel in ("dist", "servidor.cjs", "windows/red.cjs", "windows/"+kind+".cjs"):
        copy(root / rel, rel)
    for name in ("audio", "autoridad", "base", "sedes", "enlace", "estado-red"):
        copy(root / "tools" / (name+".cjs"), "tools/"+name+".cjs")
    if kind == "host":
        copy(root / "node_modules/ws", "node_modules/ws")
        copy(root / "tools/anfitrion.public", "tools/anfitrion.public")
        copy(windows / "Iniciar.cmd", "Iniciar.cmd")
        copy(out / "anfitrion.key", "anfitrion.key")
    else:
        for name in ("Jugar.cmd", "Servidor.cmd"):
            copy(windows / name, name)
    (folder / "LEEME.txt").write_text((windows / (kind.upper()+".txt")).read_text(encoding="utf-8"),encoding="utf-8-sig",newline="\r\n")
    for file in folder.rglob("*"):
        if file.is_file() and file.name!="anfitrion.key" and (file.suffix in (".key",".pem") or b"BEGIN PRIVATE KEY" in file.read_bytes()):
            raise SystemExit("Archivo privado no autorizado en la distribución.")
shutil.copy2(windows / "cliente.nsi", out / "cliente.nsi")
subprocess.run(["makensis", "-V2", "cliente.nsi"], cwd=out, check=True)
with zipfile.ZipFile(out / "Q-Express_Cliente_Windows.zip", "w") as z:
    for file in ("Q-Express_Instalar.exe", "cliente/LEEME.txt"):
        z.write(out / file, Path(file).name)
with zipfile.ZipFile(out / "Q-Express_Host_Privado.zip", "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
    for file in sorted((out / "host").rglob("*")):
        if file.is_file():
            z.write(file, "Q-Express_Host/"+file.relative_to(out / "host").as_posix())
