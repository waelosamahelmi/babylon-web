/**
 * Plays a numbered frame sequence by position instead of time.
 * Compressed frames all stay in memory; only a small window around the playhead is decoded.
 */
export interface Film { draw(position: number): void; resize(): void }

export function createFilm(canvas: HTMLCanvasElement, urlOf: (i: number) => string, count: number, window_: number, sharpness: number, onFirst: () => void): Film {
  const ctx = canvas.getContext("2d", { alpha: false })!;
  const blobs = new Array<Blob | undefined>(count);
  const bitmaps = new Map<number, ImageBitmap>();
  const decoding = new Set<number>();
  let wanted = 0;
  let shown = -1;

  // Coarse to fine: every 16th frame first, so any scroll position has something close by
  const order: number[] = [];
  for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < count; i += step) if (!order.includes(i)) order.push(i);
  if (!order.includes(count - 1)) order.splice(2, 0, count - 1);

  const paint = (i: number) => {
    const b = bitmaps.get(i);
    if (!b) return;
    const s = Math.max(canvas.width / b.width, canvas.height / b.height);
    ctx.drawImage(b, (canvas.width - b.width * s) / 2, (canvas.height - b.height * s) / 2, b.width * s, b.height * s);
    if (shown < 0) onFirst();
    shown = i;
  };

  const nearest = (i: number, has: (k: number) => boolean): number => {
    for (let d = 0; d < count; d++) {
      if (i - d >= 0 && has(i - d)) return i - d;
      if (i + d < count && has(i + d)) return i + d;
    }
    return -1;
  };

  const decode = async (i: number) => {
    const blob = blobs[i];
    if (!blob || bitmaps.has(i) || decoding.has(i)) return;
    decoding.add(i);
    try {
      const b = await createImageBitmap(blob);
      if (Math.abs(i - wanted) > window_ * 2) b.close();
      else bitmaps.set(i, b);
    } finally {
      decoding.delete(i);
    }
    refresh();
  };

  const refresh = () => {
    const best = nearest(wanted, (k) => bitmaps.has(k));
    if (best >= 0 && best !== shown) paint(best);
  };

  const tend = () => {
    const base = nearest(wanted, (k) => blobs[k] !== undefined);
    if (base >= 0) void decode(base);
    for (let d = 1; d <= window_; d++) { void decode(wanted + d); void decode(wanted - d); }
    for (const [k, b] of bitmaps) if (Math.abs(k - wanted) > window_ * 2 && k !== shown) { b.close(); bitmaps.delete(k); }
  };

  const queue = [...order];
  const worker = async () => {
    for (let i = queue.shift(); i !== undefined; i = queue.shift()) {
      try {
        const res = await fetch(urlOf(i));
        if (res.ok) blobs[i] = await res.blob();
      } catch { /* a missing frame is covered by its neighbour */ }
      if (Math.abs(i - wanted) <= window_ || shown < 0) tend();
    }
  };
  for (let k = 0; k < 6; k++) void worker();

  return {
    draw(position) {
      const next = Math.min(count - 1, Math.max(0, Math.round(position)));
      if (next === wanted && shown === wanted) return;
      wanted = next;
      refresh();
      tend();
    },
    resize() {
      const r = Math.min(devicePixelRatio, sharpness);
      canvas.width = Math.round(canvas.clientWidth * r);
      canvas.height = Math.round(canvas.clientHeight * r);
      ctx.imageSmoothingQuality = "high";
      const again = shown;
      shown = again < 0 ? -1 : -2;
      if (again >= 0) paint(again);
    },
  };
}
