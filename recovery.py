"""Restore to a NEW directory outside the repository. Keep output private."""
import base64, gzip, getpass, json, pathlib, shutil, sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

Path = pathlib.Path
root = Path(__file__).resolve().parent
if len(sys.argv)!=2:
    sys.exit("Specify a new private output directory outside the checkout.")
out = Path(sys.argv[1]).resolve()
if out == root or root in out.parents or out.exists():
    sys.exit("Choose a new directory outside the checkout.")
key = getpass.getpass("Private link (hidden) ").strip().rsplit('#',1)[-1]
aes = AESGCM(base64.urlsafe_b64decode(key + '='))
def read(name):
    chunks = sorted((root/'passage').glob(name+'-*.bin'))
    raw = b''.join(chunk.read_bytes() for chunk in chunks)
    return gzip.decompress(aes.decrypt(raw[:12],raw[12:],('meridian28/'+name).encode()))

ship=read('ship')
garden=json.loads(read('canopy'))
files=json.loads(read('source'))
out.mkdir(mode=0o700)
(out/'src').mkdir()
for name in ['river.mjs','verify-river.mjs','src/three.mjs','sections.json']:
    shutil.copyfile(root/name,out/name)
for name in root.glob('*.webp'):
    shutil.copyfile(name,out/name.name)
for name,data in {**files,**garden['assets']}.items():
    dest=(out/name).resolve()
    assert out in dest.parents
    dest.write_bytes(base64.b64decode(data,validate=True))
for name,script in garden['scripts'].items():
    assert Path(name).name==name
    (out/name).write_text(script,encoding='utf8')
(out/'canopy.html').write_text(garden['html'],encoding='utf8')
(out/'index.html').write_bytes(ship)
print('Restored both scenes and their editable source.')
