# Trains the digit reader demo model (public/models/digits-mlp.bin).
# Needs numpy + scipy and the four MNIST .gz files in /tmp/mnist (CC BY-SA 3.0, LeCun & Cortes).
# Output layout per layer: int8 weights [in*out], float32 scale [out], float32 bias [out].
import gzip, numpy as np, struct, json, sys
from scipy import ndimage
rng = np.random.default_rng(0)
def imgs(f):
    d = gzip.open(f).read(); n = struct.unpack('>I', d[4:8])[0]
    return np.frombuffer(d, np.uint8, offset=16).reshape(n, 28, 28).astype(np.float32) / 255
def labs(f):
    return np.frombuffer(gzip.open(f).read(), np.uint8, offset=8).astype(np.int64)
X = imgs('/tmp/mnist/train-images-idx3-ubyte.gz'); Y = labs('/tmp/mnist/train-labels-idx1-ubyte.gz')
Xt = imgs('/tmp/mnist/t10k-images-idx3-ubyte.gz'); Yt = labs('/tmp/mnist/t10k-labels-idx1-ubyte.gz')

def aug(x):
    a = np.deg2rad(rng.uniform(-14, 14)); s = rng.uniform(0.82, 1.12); sh = rng.uniform(-0.15, 0.15)
    M = np.array([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]]) @ np.array([[1, sh], [0, 1]]) / s
    c = np.array([13.5, 13.5]); off = c - M @ c + rng.uniform(-2, 2, 2)
    y = ndimage.affine_transform(x, M, offset=off, order=1)
    r = rng.random()
    if r < 0.2: y = ndimage.grey_dilation(y, size=(2, 2))
    elif r < 0.3: y = ndimage.grey_erosion(y, size=(2, 2)) * 0.5 + y * 0.5
    return np.clip(y, 0, 1)

Xa = np.stack([aug(x) for x in X]); Xb = np.stack([aug(x) for x in X])
XX = np.concatenate([X, Xa, Xb]).reshape(-1, 784); YY = np.concatenate([Y, Y, Y])
print('data', XX.shape, flush=True)
sizes = [784, 128, 64, 10]
W = [rng.normal(0, np.sqrt(2 / a), (a, b)).astype(np.float32) for a, b in zip(sizes, sizes[1:])]
B = [np.zeros(b, np.float32) for b in sizes[1:]]
P = W + B; m = [np.zeros_like(p) for p in P]; v = [np.zeros_like(p) for p in P]; t = 0
def fwd(x, W, B):
    hs = [x]
    for i in range(3):
        z = hs[-1] @ W[i] + B[i]
        hs.append(np.maximum(z, 0) if i < 2 else z)
    return hs
for ep in range(12):
    lr = 1e-3 * (0.75 ** ep)
    idx = rng.permutation(len(XX))
    for k in range(0, len(idx), 128):
        b = idx[k:k + 128]; x = XX[b]; y = YY[b]
        hs = fwd(x, W, B); z = hs[-1]; z = z - z.max(1, keepdims=True); p = np.exp(z); p /= p.sum(1, keepdims=True)
        g = p; g[np.arange(len(y)), y] -= 1; g /= len(y)
        gW = [None] * 3; gB = [None] * 3
        for i in (2, 1, 0):
            gW[i] = hs[i].T @ g + 1e-5 * W[i]; gB[i] = g.sum(0)
            if i: g = (g @ W[i].T) * (hs[i] > 0)
        t += 1
        for j, (pp, gg) in enumerate(zip(P, gW + gB)):
            m[j] = 0.9 * m[j] + 0.1 * gg; v[j] = 0.999 * v[j] + 0.001 * gg * gg
            pp -= lr * (m[j] / (1 - 0.9 ** t)) / (np.sqrt(v[j] / (1 - 0.999 ** t)) + 1e-8)
    acc = (fwd(Xt.reshape(-1, 784), W, B)[-1].argmax(1) == Yt).mean()
    print(ep, acc, flush=True)
# int8 quantise weights per output column
out = bytearray(); meta = []
Wq = []
for i in range(3):
    sc = np.abs(W[i]).max(0) / 127
    q = np.round(W[i] / sc).astype(np.int8)
    Wq.append(q.astype(np.float32) * sc)
    meta.append(sizes[i])
    out += q.tobytes(); out += sc.astype(np.float32).tobytes(); out += B[i].astype(np.float32).tobytes()
acc = (fwd(Xt.reshape(-1, 784), Wq, B)[-1].argmax(1) == Yt).mean()
print('quantised acc', acc, 'bytes', len(out))
open('/tmp/digits/digits.bin', 'wb').write(bytes(out))
json.dump({'acc': float(acc)}, open('/tmp/digits/acc.json', 'w'))
