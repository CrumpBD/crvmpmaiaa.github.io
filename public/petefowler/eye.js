// Repeat the periscope eye in the sky, the water and the record grooves.
const tau = Math.PI * 2;
const ink = '#211737';
const colours = ['#ff649b', '#ff8439', '#ffcf35', '#fff3c8', '#46d7be', '#9061dd'];
const almond = new Path2D('M-72 0 Q0 -81 72 0 Q0 81 -72 0Z');
export function eye(ctx, x, y, r, phase, tilt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  const blink = Math.max(0.055, 1 - Math.max(0, Math.cos(phase * 2)) ** 90);
  ctx.scale(r / 50, r / 50);
  ctx.lineWidth = 5;
  ctx.strokeStyle = ink;
  ctx.save();
  ctx.scale(1, blink);
  ctx.fillStyle = '#fff3c8';
  ctx.fill(almond);
  ctx.stroke(almond);
  ctx.clip(almond);
  ctx.scale(1, 1 / blink);
  for (const [offset, top, radius, colour] of [
    [0, 0, 33, '#48d6bb'],
    [0, 0, 19, ink],
    [9, -9, 7, '#fff3c8'],
  ]) {
    ctx.beginPath();
    ctx.arc(Math.sin(phase * 3) * 17 + offset, top, radius, 0, tau);
    ctx.fillStyle = colour;
    ctx.fill();
    if (radius === 33) ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

// A stack of rippling, ink-edged colour bands. A single sweep of the
// radius through the petals changes a flower into a vinyl groove.
export function bloom(ctx, x, y, radius, phase, petals) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(phase * 0.3);
  ctx.strokeStyle = ink;
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(2, radius * 0.011);
  for (let j = 0; j < 7; j++) {
    const r = radius * (1 - j * 0.095);
    ctx.beginPath();
    for (let k = 0; k <= 180; k++) {
      const a = (tau * k) / 180;
      const size =
        r * (1 + 0.067 * Math.sin(a * petals + phase + 0.48 * j) + 0.024 * Math.cos(3 * a + phase));
      ctx.lineTo(size * Math.cos(a), size * Math.sin(a));
    }
    ctx.closePath();
    ctx.fillStyle = j === 6 ? ink : colours[j];
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
function draw(now) {
  if (!canvas.isConnected) return;
  const phase = motion.matches ? 0.8 : 0.8 + now / 1150;
  ctx.clearRect(0, 0, 1100, 1100);
  bloom(ctx, 550, 550, 468, phase, 12);
  eye(ctx, 550, 550, 155, phase, -0.12);
  if (!motion.matches) requestAnimationFrame(draw);
}
motion.addEventListener('change', () => {
  if (!motion.matches) requestAnimationFrame(draw);
});
draw(0);
