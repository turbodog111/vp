// The fallback stage owns only the moving ribbons. The static wash belongs to CSS.
(() => {
  const inks = ['#ff726b', '#56dbbe', '#ab8cff'];
  const edges = ['#ffc19c', '#affaf0', '#ded2ff'];
  const start = [.31, .77, .67], slopes = [.32, -.40, .12], speeds = [.29, -.23, .18];
  const bands = [0, .20, .58, 1];
  const unit = n => Math.max(0, Math.min(1, n));
  const tau = Math.PI * 2;
  const samples = 9;
  const face = new Float64Array(samples), hem = new Float64Array(samples);

  function band(bars, lo, hi) {
    const first = Math.floor(bars.length * lo), end = Math.ceil(bars.length * hi);
    let sum = 0, peak = 0;
    for (let i = first; i < end; i++) {
      const value = bars[i]; sum += value; peak = Math.max(peak, value);
    }
    return unit(3.7 * sum / Math.max(1, end - first) + peak * 1.25);
  }

  // Smooth interpolating curves through the same points for the silk, rim and highlight.
  function edge(ctx, ys, width, backwards = false) {
    const step = width * 1.08 / (samples - 1), dx = backwards ? -step : step;
    const x0 = -width * .04, dir = backwards ? -1 : 1;
    for (let i = backwards ? samples - 1 : 0, n = 1; n < samples; n++, i += dir) {
      const j = i + dir, x = x0 + i * step;
      const before = ys[Math.min(samples - 1, Math.max(0, i - dir))];
      const after = ys[Math.min(samples - 1, Math.max(0, j + dir))];
      ctx.bezierCurveTo(x + dx/3, ys[i] + (ys[j] - before)/6,
        x + dx*2/3, ys[j] - (after - ys[i])/6, x + dx, ys[j]);
    }
  }
  function at(ys, u) {
    const p = unit(u) * (samples - 1), i = Math.min(samples - 2, Math.floor(p)), f = p - i;
    const a=ys[Math.max(0,i-1)], b=ys[i], c=ys[i+1], d=ys[Math.min(samples-1,i+2)];
    return b + .5*f*(c-a + f*(2*a-5*b+4*c-d + f*(3*(b-c)+d-a)));
  }
  function draw(ctx, w, h, {time, bars, pulse, chorus, reduced}) {
    const t = reduced ? 0 : time, hit = reduced ? 0 : unit(pulse), lift = reduced ? 0 : unit(chorus);
    const scale = Math.max(.7, Math.min(w,h)/610);
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let i = 0; i < 3; i++) {
      const level = reduced ? .25 : band(bars, bands[i], bands[i+1]);
      const phase = t * speeds[i] + i * 2.3;
      for (let n = 0; n < samples; n++) {
        const u = n/(samples-1);
        face[n] = h * (start[i] + slopes[i]*u
          + (.047 + level*.058 + lift*.024)*Math.sin(phase + u*(4.9+i*.7))
          + .021*Math.sin(phase*.58 - u*8.1));
        hem[n] = face[n] + h*(.018 + level*.042 + hit*.014)*Math.sin(phase*.68 + u*tau + i);
      }
      ctx.fillStyle = inks[i]; ctx.globalAlpha = .12 + level*.13 + hit*.06;
      ctx.beginPath(); ctx.moveTo(-w*.04,face[0]); edge(ctx,face,w);
      ctx.lineTo(w*1.04,hem[samples-1]); edge(ctx,hem,w,true); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = inks[i]; ctx.globalAlpha = .51 + level*.24; ctx.lineWidth = scale*(1.25 + level*.85);
      ctx.beginPath(); ctx.moveTo(-w*.04,face[0]); edge(ctx,face,w); ctx.stroke();
      // A little reflection slides along each fold. It brightens on attacks;
      // it never flashes the background or throws particles over the lyrics.
      if (reduced) continue;
      const cursor = ((t*(.105+i*.027) + i*.32) % 1.25) - .12;
      const length = .033 + level*.045 + hit*.021;
      const from = Math.max(0,cursor-length), to = Math.min(1,cursor);
      if (to <= from) continue;
      ctx.strokeStyle = edges[i]; ctx.globalAlpha = .36 + level*.27 + hit*.33;
      ctx.lineWidth = scale*(1.65 + hit*1.2);
      ctx.beginPath();
      for (let k=0;k<=4;k++) {
        const u = from+(to-from)*k/4, x=w*(u*1.08-.04), y=at(face,u);
        if (k) ctx.lineTo(x,y); else ctx.moveTo(x,y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
  const stage = {draw};
  if (typeof module !== 'undefined' && module.exports) module.exports = stage;
  else window.VpPrismStage = stage;
})();
