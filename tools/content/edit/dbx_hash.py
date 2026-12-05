import hashlib,sys
def h(p):
    o=hashlib.sha256()
    with open(p,'rb') as f:
        while True:
            b=f.read(4*1024*1024)
            if not b: break
            o.update(hashlib.sha256(b).digest())
    return o.hexdigest()
for p in sys.argv[1:]: print(h(p), p)
