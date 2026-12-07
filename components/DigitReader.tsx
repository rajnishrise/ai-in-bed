"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Draw a digit, and a small neural network running in your browser guesses it.
 * The model (784 → 128 → 64 → 10, int8 weights, ~110 KB) is fetched only when
 * this component mounts, so no other page pays for it. Plain JS maths, no
 * libraries, nothing sent to a server.
 */

type Layer = { w: Int8Array; scale: Float32Array; bias: Float32Array; inp: number; out: number };

const SIZES = [784, 128, 64, 10];
const MODEL_URL = "/models/digits-mlp.bin";

function parse(buf: ArrayBuffer): Layer[] {
  const layers: Layer[] = [];
  let at = 0;
  for (let i = 0; i < 3; i++) {
    const inp = SIZES[i];
    const out = SIZES[i + 1];
    const w = new Int8Array(buf, at, inp * out);
    at += inp * out;
    const scale = new Float32Array(buf, at, out);
    at += out * 4;
    const bias = new Float32Array(buf, at, out);
    at += out * 4;
    layers.push({ w, scale, bias, inp, out });
  }
  return layers;
}

function run(layers: Layer[], x: Float32Array) {
  const acts: Float32Array[] = [];
  let h = x;
  layers.forEach((L, li) => {
    const z = new Float32Array(L.out);
    for (let i = 0; i < L.inp; i++) {
      const xi = h[i];
      if (xi === 0) continue;
      const row = i * L.out;
      for (let j = 0; j < L.out; j++) z[j] += xi * L.w[row + j];
    }
    for (let j = 0; j < L.out; j++) {
      z[j] = z[j] * L.scale[j] + L.bias[j];
      if (li < 2 && z[j] < 0) z[j] = 0;
    }
    acts.push(z);
    h = z;
  });
  const logits = acts[2];
  const max = Math.max(...logits);
  const e = Array.from(logits, (v) => Math.exp(v - max));
  const sum = e.reduce((a, b) => a + b, 0);
  return { probs: e.map((v) => v / sum), hidden: acts[1] };
}

/** MNIST-style preprocessing: crop, fit in 20×20, centre by mass in 28×28. */
function toInput(src: HTMLCanvasElement): Float32Array | null {
  const ctx = src.getContext("2d")!;
  const { width: W, height: H } = src;
  const data = ctx.getImageData(0, 0, W, H).data;
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      if (data[(y * W + x) * 4 + 3] > 40) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  if (x1 < 0) return null;
  const bw = x1 - x0 + 1;
  const bh = y1 - y0 + 1;
  const k = 20 / Math.max(bw, bh);
  const tw = Math.max(1, Math.round(bw * k));
  const th = Math.max(1, Math.round(bh * k));
  const small = document.createElement("canvas");
  small.width = 28;
  small.height = 28;
  const s = small.getContext("2d", { willReadFrequently: true })!;
  s.imageSmoothingEnabled = true;
  s.imageSmoothingQuality = "high";
  s.drawImage(src, x0, y0, bw, bh, Math.round((28 - tw) / 2), Math.round((28 - th) / 2), tw, th);
  const px = s.getImageData(0, 0, 28, 28).data;
  const g = new Float32Array(784);
  let mx = 0, my = 0, m = 0;
  for (let i = 0; i < 784; i++) {
    const v = px[i * 4 + 3] / 255;
    g[i] = v;
    mx += (i % 28) * v;
    my += Math.floor(i / 28) * v;
    m += v;
  }
  const dx = Math.round(13.5 - mx / m);
  const dy = Math.round(13.5 - my / m);
  const out = new Float32Array(784);
  for (let y = 0; y < 28; y++)
    for (let x = 0; x < 28; x++) {
      const sx = x - dx;
      const sy = y - dy;
      if (sx >= 0 && sx < 28 && sy >= 0 && sy < 28) out[y * 28 + x] = g[sy * 28 + sx];
    }
  return out;
}

export function DigitReader() {
  const pad = useRef<HTMLCanvasElement>(null);
  const seen = useRef<HTMLCanvasElement>(null);
  const model = useRef<Layer[] | null>(null);
  const drawing = useRef(false);
  const last = useRef<[number, number] | null>(null);
  const raf = useRef(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [probs, setProbs] = useState<number[] | null>(null);
  const [hidden, setHidden] = useState<number[] | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(MODEL_URL)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then((b) => {
        if (!alive) return;
        model.current = parse(b);
        setStatus("ready");
      })
      .catch(() => alive && setStatus("error"));
    return () => {
      alive = false;
    };
  }, []);

  const predict = useCallback(() => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const c = pad.current;
      if (!c || !model.current) return;
      const x = toInput(c);
      const view = seen.current?.getContext("2d");
      if (view) {
        const img = view.createImageData(28, 28);
        for (let i = 0; i < 784; i++) {
          const v = x ? x[i] : 0;
          img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = 255;
          img.data[i * 4 + 3] = Math.round(v * 255);
        }
        view.clearRect(0, 0, 28, 28);
        view.putImageData(img, 0, 0);
      }
      if (!x) {
        setProbs(null);
        setHidden(null);
        return;
      }
      const r = run(model.current, x);
      const hmax = Math.max(...r.hidden, 1e-6);
      setProbs(r.probs);
      setHidden(Array.from(r.hidden, (v) => v / hmax));
    });
  }, []);

  const point = (e: React.PointerEvent<HTMLCanvasElement>): [number, number] => {
    const c = pad.current!;
    const r = c.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * c.width, ((e.clientY - r.top) / r.height) * c.height];
  };

  const stroke = (to: [number, number]) => {
    const ctx = pad.current!.getContext("2d")!;
    const from = last.current ?? to;
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 22;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(from[0], from[1]);
    ctx.lineTo(to[0], to[1]);
    ctx.stroke();
    last.current = to;
  };

  const clear = () => {
    const c = pad.current;
    c?.getContext("2d")!.clearRect(0, 0, c.width, c.height);
    predict();
  };

  const top = probs ? probs.indexOf(Math.max(...probs)) : -1;

  return (
    <div className="digit-lab">
      <div className="digit-pad-wrap">
        <canvas
          ref={pad}
          width={280}
          height={280}
          className="digit-pad"
          aria-label="Drawing pad: draw a single digit from 0 to 9"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drawing.current = true;
            last.current = null;
            stroke(point(e));
          }}
          onPointerMove={(e) => {
            if (!drawing.current) return;
            stroke(point(e));
            predict();
          }}
          onPointerUp={() => {
            drawing.current = false;
            last.current = null;
            predict();
          }}
          onPointerCancel={() => {
            drawing.current = false;
          }}
        />
        {!probs && <p className="digit-hint">{status === "error" ? "The model didn't load. Check your connection and refresh." : "Draw a digit here, 0 to 9"}</p>}
        <button type="button" className="btn btn-ghost digit-clear" onClick={clear}>
          Clear
        </button>
      </div>

      <div className="digit-side" aria-live="polite">
        <div className="digit-guess">
          <span className="term-label">{status === "loading" ? "Loading the model…" : "The AI thinks it's a"}</span>
          <strong>{top >= 0 ? top : "?"}</strong>
          {probs && <span className="muted">{Math.round(probs[top] * 100)}% sure</span>}
        </div>
        <ol className="digit-bars" aria-label="How likely each digit is">
          {Array.from({ length: 10 }, (_, d) => (
            <li key={d} className={d === top ? "on" : undefined}>
              <span>{d}</span>
              <i style={{ ["--p" as string]: probs ? probs[d] : 0 }} />
            </li>
          ))}
        </ol>
        <div className="digit-insides">
          <figure>
            <canvas ref={seen} width={28} height={28} className="digit-seen" aria-hidden />
            <figcaption>What it sees: 28 × 28 pixels</figcaption>
          </figure>
          <figure>
            <div className="digit-neurons" aria-hidden>
              {Array.from({ length: 64 }, (_, i) => (
                <i key={i} style={{ ["--a" as string]: hidden ? hidden[i] : 0 }} />
              ))}
            </div>
            <figcaption>64 hidden neurons firing</figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
