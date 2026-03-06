import { useEffect, useRef } from "react";
import Link from "../Molecules/Link";

const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let animId: number;

    const isDark = () => document.documentElement.classList.contains("dark");

    const stars = Array.from({ length: 180 }, () => ({
      x: 0,
      y: 0,
      r: Math.random() * 1.5 + 0.3,
      alpha: Math.random(),
      speed: Math.random() * 0.004 + 0.001,
    }));

    const orbitals = Array.from({ length: 3 }, (_, i) => ({
      radius: 120 + i * 70,
      angle: (i * Math.PI * 2) / 3,
      speed: 0.003 - i * 0.0007,
      dotCount: 4 + i * 2,
    }));

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      stars.forEach((s) => {
        s.x = Math.random() * canvas.width;
        s.y = Math.random() * canvas.height;
      });
    };

    resize();
    window.addEventListener("resize", resize);

    let t = 0;

    const draw = () => {
      const dark = isDark();
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Fill bg each frame instead of clearRect — no flash on mode switch
      ctx.fillStyle = dark ? "#080c14" : "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Stars
      stars.forEach((s) => {
        s.alpha = 0.3 + 0.7 * Math.abs(Math.sin(t * s.speed * 60));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(180, 210, 255, ${s.alpha})`
          : `rgba(30, 58, 138, ${s.alpha * 0.35})`;
        ctx.fill();
      });

      // Center glow
      const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, 300);
      if (dark) {
        grd.addColorStop(0, "rgba(56, 100, 255, 0.10)");
        grd.addColorStop(0.5, "rgba(20, 40, 120, 0.06)");
      } else {
        grd.addColorStop(0, "rgba(37, 99, 235, 0.08)");
        grd.addColorStop(0.5, "rgba(99, 102, 241, 0.04)");
      }
      grd.addColorStop(1, "transparent");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Orbital rings + dots
      orbitals.forEach((orb, i) => {
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          orb.radius,
          orb.radius * 0.28,
          -0.3,
          0,
          Math.PI * 2,
        );
        ctx.strokeStyle = dark
          ? `rgba(99, 155, 255, ${0.1 - i * 0.02})`
          : `rgba(37, 99, 235, ${0.18 - i * 0.03})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        for (let d = 0; d < orb.dotCount; d++) {
          const a =
            orb.angle + (d / orb.dotCount) * Math.PI * 2 + t * orb.speed * 60;
          const ex = cx + orb.radius * Math.cos(a);
          const ey = cy + orb.radius * 0.28 * Math.sin(a);
          const pulse = 0.5 + 0.5 * Math.sin(t * 2 + d);
          ctx.beginPath();
          ctx.arc(ex, ey, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = dark
            ? `rgba(120, 180, 255, ${0.6 * pulse})`
            : `rgba(37, 99, 235, ${0.45 * pulse})`;
          ctx.fill();
        }
      });

      t += 0.016;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    // No bg class needed — canvas owns the background color now
    <section className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden">
      {/* Canvas covers full section and handles its own bg — no flash */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Top fade */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-white to-transparent transition-all duration-50 dark:from-[#080c14]" />

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-white to-transparent transition-all duration-50 dark:from-[#080c14]" />

      {/* Scan line */}
      <div
        className="pointer-events-none absolute inset-x-0 h-px"
        style={{
          top: "38%",
          background:
            "linear-gradient(90deg, transparent, rgba(37,99,235,0.15), transparent)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 text-center">
        {/* Eyebrow tag */}
        <div className="flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-medium tracking-widest text-blue-600 uppercase transition-colors duration-50 dark:border-[rgba(99,155,255,0.3)] dark:bg-[rgba(99,155,255,0.07)] dark:text-[rgba(147,197,253,0.9)]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-blue-500"
            style={{ boxShadow: "0 0 6px rgba(37,99,235,0.7)" }}
          />
          Component Library · React · Tailwind
        </div>

        {/* Headline */}
        <div className="flex flex-col gap-3">
          <h1
            className="text-5xl leading-none font-black tracking-tight sm:text-7xl"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            {/* Light mode */}
            <span
              className="bg-linear-to-br from-blue-950 via-blue-600 to-blue-400 bg-clip-text text-transparent dark:hidden"
              style={{ filter: "drop-shadow(0 0 20px rgba(37,99,235,0.12))" }}
            >
              Cosmos UI
            </span>
            {/* Dark mode */}
            <span
              className="hidden bg-linear-to-br from-slate-100 via-blue-300 to-blue-600 bg-clip-text text-transparent dark:inline"
              style={{ filter: "drop-shadow(0 0 40px rgba(99,155,255,0.25))" }}
            >
              Cosmos UI
            </span>
          </h1>

          <h2 className="text-xl font-light tracking-wide text-blue-500 transition-colors duration-500 sm:text-2xl dark:text-blue-300/65">
            Build interfaces at the speed of thought.
          </h2>
        </div>

        {/* Subtext */}
        <p className="max-w-xl text-sm leading-relaxed font-normal text-blue-950/40 transition-colors duration-500 sm:text-base dark:text-blue-200/55">
          A curated collection of production-ready React components built with
          Tailwind CSS. Copy, paste, and ship. No config, No friction.
        </p>

        {/* CTA buttons */}
        <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
          {/* Primary */}
          <Link to="/components">
            <button
              className="cursor-pointer rounded-full bg-linear-to-br from-blue-600 to-blue-800 px-8 py-3 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                boxShadow:
                  "0 0 24px rgba(37,99,235,0.35), inset 0 1px 0 rgba(255,255,255,0.15)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 0 40px rgba(37,99,235,0.6), inset 0 1px 0 rgba(255,255,255,0.2)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 0 24px rgba(37,99,235,0.35), inset 0 1px 0 rgba(255,255,255,0.15)";
              }}
            >
              Browse Components
            </button>
          </Link>

          {/* Ghost */}
          <Link to="https://github.com/JaganReddy-dev/cosmos-ui">
            <button className="cursor-pointer rounded-full border border-blue-200 px-8 py-3 text-sm font-semibold tracking-wide text-blue-700 transition-all duration-300 hover:scale-105 hover:border-blue-400 hover:bg-blue-50 active:scale-95 dark:border-blue-400/25 dark:text-blue-200/85 dark:hover:border-blue-400/50 dark:hover:bg-blue-400/10">
              View on GitHub
            </button>
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-4 flex items-center gap-8 border-t border-blue-100 pt-8 transition-colors duration-500 dark:border-blue-400/10">
          {[
            { value: "10+", label: "Components" },
            { value: "MIT", label: "License" },
            { value: "v4", label: "Tailwind" },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-2xl font-bold text-blue-600 transition-colors duration-500 dark:text-blue-300/90">
                {value}
              </span>
              <span className="text-xs tracking-widest text-blue-400/50 uppercase transition-colors duration-500 dark:text-blue-300/40">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
