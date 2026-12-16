"""Portable static bundle and offline browser regression fixture. No network access."""
import re,base64,json,sys,mimetypes,subprocess,tempfile
from pathlib import Path
root=Path(__file__).resolve().parents[1]/'dist'
def data(name,compacto=False):
    mime=mimetypes.guess_type(name)[0] or 'image/webp'
    if name.endswith('.ogg'):
        mime='audio/ogg'
        raw=(root/name).read_bytes()
    elif compacto and name=='marca/equipo09.png':
        # WebP de alta calidad solo en la copia compacta. Conservar tamaño y canal alfa.
        mime='image/webp'
        raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(root/name),
            '-c:v','libwebp','-quality','94','-compression_level','6','-f','webp','pipe:1'])
    elif compacto:
        # Sólo el paquete compacto. Mantener las UV y los tres canales de luz
        # a resolución completa, sin submuestreo de color en la oclusión.
        mime='image/avif'
        with tempfile.TemporaryDirectory() as temp:
            out=Path(temp)/'luz.avif'
            subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',str(root/name),
                '-c:v','libaom-av1','-still-picture','1','-cpu-used','6','-threads','4',
                '-row-mt','1','-tiles','2x2','-crf','44','-pix_fmt','yuv444p',str(out)],check=True)
            raw=out.read_bytes()
    else:
        raw=(root/name).read_bytes()
    return 'data:'+mime+';base64,'+base64.b64encode(raw).decode()
def standalone(meson=False,final=False,libreria=False,compacto=False,audio_local=False):
    campaign=json.loads((root/'datos/jornadas.json').read_text(encoding='utf8'))
    campaign.pop('jornadas')
    campaign.pop('clientes',None)
    (root/'datos/publico.json').write_text(json.dumps(campaign,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    pack={s:data(s) if not s.endswith('.json') else json.loads((root/s).read_text(encoding='utf8')) for s in ('marca/atlas.json','marca/atlas.png','marca/nota-luz.webp','marca/manga18.webp','marca/historias18.webp','marca/kiosco18.webp','datos/jornadas.json','datos/dialogos_es_CL.json')}
    for recurso in ['marca/logo_inverso.svg',*(f'marca/estudio-{i}.webp' for i in range(5))]:
        pack[recurso]=data(recurso)
    for foto in sorted((root/'marca/manual').glob('*.webp')):
        recurso=foto.relative_to(root).as_posix()
        pack[recurso]=data(recurso)
    pack['marca/ambientes21.webp']=data('marca/ambientes21.webp')
    for k in range(1 if final or libreria else 6):
        luz='luz'+str(k or '')
        pack[luz+'.json']=json.loads((root/(luz+'.json')).read_text(encoding='utf8'))
        pack[luz+'.webp']=data(luz+'.webp',compacto)
        solar='marca/sol-'+str(pack[luz+'.json']['hash'])+'.webp'
        pack[solar]=data(solar,compacto)
    if not libreria: pack['audio/invierno.ogg']=data('audio/invierno.ogg')
    if not final:
        for file in sorted((root/'audio').glob('*.ogg')):
            if file.name=='invierno.ogg': continue
            name='audio/'+file.name
            pack[name]='dist/'+name if audio_local else data(name)
    if meson:
        sample=subprocess.check_output(['node','tools/meson14.cjs'],cwd=root.parent,encoding='utf8')
        pack['ensayo14']=json.loads(sample.splitlines()[-1])
    html=(root/'index.html').read_text(encoding='utf8').replace('href="marca/simbolo.svg"','href="'+data('marca/simbolo.svg')+'"')
    css=(root/'interfaz.css').read_text(encoding='utf8')+'\n'+(root/'intranet21.css').read_text(encoding='utf8')
    html=html.replace('<link rel="stylesheet" href="intranet21.css">','')
    css+='\n'+(root/'pausa.css').read_text(encoding='utf8')
    html=html.replace('<link rel="stylesheet" href="pausa.css">','')
    css+='\n'+(root/'hud-turno.css').read_text(encoding='utf8')
    html=html.replace('<link rel="stylesheet" href="hud-turno.css">','')
    for hoja in ['bandas.css','personaje.css','manual.css']:
        css+='\n'+(root/hoja).read_text(encoding='utf8')
        html=html.replace(f'<link rel="stylesheet" href="{hoja}">','')
    css=re.sub(r'url\(([^)]+)\)',lambda m:'url('+data(m[1],compacto and m[1]=='marca/equipo09.png')+')',css)
    html=html.replace('<link rel="stylesheet" href="interfaz.css">','<style>'+css+'</style>')
    barlow=(root/'font/barlow-condensed-OFL.txt').read_text(encoding='utf8').replace('-->', '-- >')
    html=html.replace('</head>','<!-- Barlow Condensed\n'+barlow+'-->\n</head>')
    if libreria: html=html.replace('</title>', ' · Muestra</title><script>window.LIBRERIA18=true</script>')
    if final: html=html.replace('</title>',' · Prueba del final</title><script>window.FINAL17=true</script>')
    html=html.replace('<body>','<body><script>window.PACK='+json.dumps(pack,separators=(',',':'))+'</script>')
    notice=(root/'font/OFL.txt').read_text(encoding='utf8').replace('-->', '-- >')
    html=html.replace('</head>','<!-- IBM Plex\n'+notice+'-->\n</head>')
    return re.sub(r'<script src="(.*?)"></script>',lambda m:'<script>\n'+(root/m[1]).read_text(encoding='utf8').replace('</script','<\\/script')+'\n</script>',html)
if __name__=='__main__':
    Path(sys.argv[1] if len(sys.argv)>1 else 'Q-express.html').write_text(standalone(meson='--meson' in sys.argv,final='--final' in sys.argv,libreria='--libreria' in sys.argv,compacto='--compacto' in sys.argv,audio_local='--audio-local' in sys.argv),encoding='utf8')
