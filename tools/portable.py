"""Portable static bundle and offline browser regression fixture. No network access."""
import re,base64,json,sys,mimetypes
from pathlib import Path
root=Path(__file__).resolve().parents[1]/'dist'
def data(name):
    mime=mimetypes.guess_type(name)[0] or 'image/webp'
    return 'data:'+mime+';base64,'+base64.b64encode((root/name).read_bytes()).decode()
def standalone(meson=False,final=False):
    campaign=json.loads((root/'datos/jornadas.json').read_text(encoding='utf8'))
    campaign.pop('jornadas')
    campaign.pop('clientes',None)
    (root/'datos/publico.json').write_text(json.dumps(campaign,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    pack={s:data(s) if not s.endswith('.json') else json.loads((root/s).read_text(encoding='utf8')) for s in ('marca/atlas.json','marca/atlas.png','luz.json','luz.webp','luz1.json','luz1.webp','luz2.json','luz2.webp','datos/jornadas.json','datos/dialogos_es_CL.json')}
    for k in (3,4,5):
        if not final:
            pack['luz%d.json'%k]=json.loads((root/('luz%d.json'%k)).read_text())
            pack['luz%d.webp'%k]=data('luz%d.webp'%k)
    if final:
        for k in (1,2):
            for ext in ('json','webp'): del pack['luz%d.%s'%(k,ext)]
    pack['audio/invierno.mp3']=data('audio/invierno.mp3')
    if meson:
        import subprocess
        sample=subprocess.check_output(['node','tools/meson14.cjs'],cwd=root.parent,encoding='utf8')
        pack['ensayo14']=json.loads(sample.splitlines()[-1])
    html=(root/'index.html').read_text(encoding='utf8').replace('href="marca/simbolo.svg"','href="'+data('marca/simbolo.svg')+'"')
    css=(root/'interfaz.css').read_text(encoding='utf8')
    css=re.sub(r'url\(([^)]+)\)',lambda m:'url('+data(m[1])+')',css)
    html=html.replace('<link rel="stylesheet" href="interfaz.css">','<style>'+css+'</style>')
    if final: html=html.replace('</title>',' · Prueba del final</title><script>window.FINAL17=true</script>')
    html=html.replace('<body>','<body><script>window.PACK='+json.dumps(pack,separators=(',',':'))+'</script>')
    notice=(root/'font/OFL.txt').read_text(encoding='utf8').replace('-->', '-- >')
    html=html.replace('</head>','<!-- IBM Plex\n'+notice+'-->\n</head>')
    return re.sub(r'<script src="(.*?)"></script>',lambda m:'<script>\n'+(root/m[1]).read_text(encoding='utf8').replace('</script','<\\/script')+'\n</script>',html)
if __name__=='__main__':
    Path(sys.argv[1] if len(sys.argv)>1 else 'Q-express.html').write_text(standalone(meson='--meson' in sys.argv,final='--final' in sys.argv),encoding='utf8')
