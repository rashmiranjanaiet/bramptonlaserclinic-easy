// A perspective projection of two sampled image planes. Both planes match
// the original CSS crop so their colors line up at either end of the burst.
export function scatter(canvas: HTMLCanvasElement, reverse: boolean) {
  const host = canvas.parentElement!;
  const photos = Array.from(host.querySelectorAll("img"));
  if (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    photos.some((img) => !img.naturalWidth)
  )
    return;
  if (reverse) photos.reverse();
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = (canvas.width = Math.min(1280, host.clientWidth)),
    h = (canvas.height = Math.round(
      (w * host.clientHeight) / host.clientWidth,
    ));
  const cols = Math.min(164, Math.floor(w / 4)),
    rows = Math.round((cols * h) / w);
  const plane = document.createElement("canvas");
  plane.width = cols;
  plane.height = rows;
  const source = plane.getContext("2d", { willReadFrequently: true })!;
  const colors = photos.map((img) => {
    const fit =
      getComputedStyle(img).objectFit === "cover" ? Math.max : Math.min;
    const ratio = fit(cols / img.naturalWidth, rows / img.naturalHeight);
    const width = img.naturalWidth * ratio,
      height = img.naturalHeight * ratio;
    source.fillStyle = "#fff";
    source.fillRect(0, 0, cols, rows);
    source.drawImage(
      img,
      (cols - width) / 2,
      (rows - height) / 2,
      width,
      height,
    );
    const data = source.getImageData(0, 0, cols, rows).data;
    return Array.from(
      { length: rows * cols },
      (_, n) => `rgb(${data[n * 4]},${data[n * 4 + 1]},${data[n * 4 + 2]})`,
    );
  });
  const seed = Array.from({ length: cols * rows }, () => [
    Math.random() - 0.5,
    Math.random() - 0.5,
    Math.random() - 0.5,
  ]);
  const start = performance.now();
  let handle = 0;
  const draw = (now: number) => {
    const t = Math.max(0, (now - start) / 1360),
      expand = Math.sin(Math.PI * t) ** 2;
    ctx.clearRect(0, 0, w, h);
    if (t >= 1) return;
    ctx.globalAlpha = Math.min(1, 10 * t, 10 * (1 - t));
    const palette = colors[t < 0.5 ? 0 : 1];
    for (let i = 0; i < seed.length; i++) {
      const [dx, dy, dz] = seed[i];
      const z = 1 / (1 - dz * expand * 1.35);
      const x =
        (((i % cols) + 0.5) / cols - 0.5 + dx * expand * 0.48) * w * z + w / 2;
      const y =
        ((Math.floor(i / cols) + 0.5) / rows - 0.5 + dy * expand * 0.92) *
          h *
          z +
        h / 2;
      const size = (w / cols) * (1.08 - 0.74 * expand) * z;
      ctx.fillStyle = palette[i];
      ctx.fillRect(x - size / 2, y - size / 2, size, size);
    }
    handle = requestAnimationFrame(draw);
  };
  handle = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(handle);
    ctx.clearRect(0, 0, w, h);
  };
}
