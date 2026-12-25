import { useEffect, useRef } from "react";

/**
 * Small translucent December snowflake crystals drifting gently downward.
 * Fixed-position canvas overlay, pointer-events disabled.
 */
function drawSnowflake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  angle: number,
  alpha: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = `rgba(220, 242, 255, ${alpha})`;
  ctx.shadowColor = `rgba(170, 220, 255, ${alpha * 0.8})`;
  ctx.shadowBlur = 4;
  ctx.lineWidth = Math.max(1.1, r * 0.16);
  ctx.lineCap = "round";

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    // Small V-branches matching classic 6-point snowflake crystal
    const b = r * 0.62;
    const bl = r * 0.28;
    ctx.moveTo(0, -b);
    ctx.lineTo(-bl, -b - bl * 0.85);
    ctx.moveTo(0, -b);
    ctx.lineTo(bl, -b - bl * 0.85);
    ctx.stroke();
  }
  ctx.restore();
}

const SnowParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let raf = 0;

    const count = Math.min(55, Math.max(20, Math.floor((width * height) / 32000)));
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 5 + 4, // crisp visible size: 4px - 9px radius
      vy: Math.random() * 1.4 + 0.85, // noticeably faster falling speed
      vx: (Math.random() - 0.5) * 0.4,
      a: Math.random() * 0.4 + 0.55, // clearly visible icy-blue white (0.55 - 0.95)
      drift: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.008,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of flakes) {
        p.drift += 0.01;
        p.x += p.vx + Math.sin(p.drift) * 0.18;
        p.y += p.vy;
        p.angle += p.spin;
        if (p.y > height + 12) {
          p.y = -12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        drawSnowflake(ctx, p.x, p.y, p.r, p.angle, p.a);
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5] w-full h-full"
    />
  );
};

export default SnowParticles;
