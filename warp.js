// Turning, not sliding. The picture is bent like the inside of a drum, the way it looks when you
// stand in the middle of a round room and turn your head: things swell a little as they come round
// the edge of your eye, and the middle stays still and close.
const Warp = (() => {
  let off = null; const on = () => !window.__flat;
  const focal = (W, H, w) => w * (W > H * 1.2 ? 1.15 : 1.55);
  function apply(g, W, H, cx = W / 2, w = W, y0 = H * .5) { if (!on()) return; const c = g.canvas, d = c.width / W; if (!off || off.width !== c.width || off.height !== c.height) off = cv(c.width, c.height); const o = off.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, off.width, off.height); o.drawImage(c, 0, 0);
    g.save(); g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = '#0e0818'; g.fillRect(cx - w / 2, 0, w, H); const F = focal(W, H, w), st = w > 900 ? 3 : 2;
    for (let sx = cx - w / 2; sx < cx + w / 2; sx += st) { const u = sx + st / 2 - cx, th = Math.atan(u / F), src = cx + F * th, k = 1 / Math.cos(th), sw = st / (1 + (u / F) ** 2); g.drawImage(off, (src - sw / 2) * d, 0, sw * d, c.height, sx, y0 - y0 * k, st + .6, H * k); }
    const e = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); e.addColorStop(0, 'rgba(10,5,20,.35)'); e.addColorStop(.12, 'rgba(10,5,20,0)'); e.addColorStop(.88, 'rgba(10,5,20,0)'); e.addColorStop(1, 'rgba(10,5,20,.35)'); g.fillStyle = e; g.fillRect(cx - w / 2, 0, w, H); g.restore(); }
  // a tap on the bent picture, put back where it would be on the flat one
  function inv(x, y, W, H, cx = W / 2, w = W, y0 = H * .5) { if (!on()) return [x, y]; const F = focal(W, H, w), th = Math.atan((x - cx) / F); return [cx + F * th, y0 + (y - y0) * Math.cos(th)]; }
  return { apply, inv };
})();
{ let drew = 0; const d0 = Scene.draw; Scene.draw = (...a) => { drew = 1; return d0(...a); };
  const f0 = frame; frame = n => { drew = 0; f0(n); if (drew && ['room', 'card', 'move'].includes(mode)) { Warp.apply(ctx, W, H); } };
  const t0 = tapRoom; window.tapRoom0 = t0; tapRoom = (x, y) => { if (mode === 'scene' || !['room', 'card', 'move'].includes(mode)) return t0(x, y); const [a, b] = Warp.inv(x, y, W, H); return t0(a, b); }; }
