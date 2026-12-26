from pathlib import Path
import json,re
p=Path
s=p('template.html').read_text();lib=p('three.mjs').read_text().split('export {')[0]
scene=p('scene.js').read_text()
names=set(re.findall(r'T\.(\w+)',scene+s));names.update(scene.split('const {')[1].split('}=T')[0].split(','))
a=json.load(open('assets.json'));a['routes']=json.load(open('routes.json'))
import base64
a['lights8']='data:image/png;base64,'+base64.b64encode(p('cities8.png').read_bytes()).decode()
for k in ['meshes','sha256']:a['planets'].pop(k,None)
s=s.replace('__ENGINE__',lib).replace('__CLASSLIST__',','.join(sorted(names))).replace('__MODEL__',scene).replace('__DATA__',json.dumps(a,separators=(',',':')))
assert s.count('</script>')==1
p('../index.html').write_text(s)
