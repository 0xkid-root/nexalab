"use client";

import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedWord1 from "./AnimatedWord1";
import { useEffect, useRef } from "react";

export default function Hero1() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 35 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.4,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      a: Math.random() * 0.35 + 0.08,
    }));

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(37,99,235,${p.a})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Counter animation
  useEffect(() => {
    const targets = [
      { id: "stat-0", to: 50 },
      { id: "stat-1", to: 20 },
      { id: "stat-2", to: 15 },
      { id: "stat-3", to: 5 },
    ];

    targets.forEach(({ id, to }, i) => {
      setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        let start = 0;
        const dur = 900;
        const fn = (ts: number) => {
          if (!start) start = ts;
          const prog = Math.min((ts - start) / dur, 1);
          const ease = 1 - Math.pow(1 - prog, 3);
          el.textContent = Math.round(ease * to) + "+";
          if (prog < 1) requestAnimationFrame(fn);
        };
        requestAnimationFrame(fn);
      }, 600 + i * 150);
    });
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24"
      style={{ background: "#f8faff" }}
    >
      {/* Grid pattern background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(37,99,235,0.055) 1px, transparent 1px),
            linear-gradient(90deg, rgba(37,99,235,0.055) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-[700px] h-[360px] rounded-full"
          style={{
            background: "radial-gradient(ellipse, rgba(37,99,235,0.13) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
        <div
          className="absolute -bottom-10 -left-20 w-[280px] h-[280px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(37,99,235,0.09) 0%, transparent 70%)",
            filter: "blur(35px)",
          }}
        />
        <div
          className="absolute -bottom-10 -right-20 w-[280px] h-[280px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(99,143,255,0.08) 0%, transparent 70%)",
            filter: "blur(35px)",
          }}
        />
      </div>

      {/* Spinning rings */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -54%)",
          width: 520,
          height: 520,
        }}
      >
        {[
          { size: 180, border: "rgba(37,99,235,0.18)", anim: "spin-slow 18s linear infinite" },
          { size: 300, border: "rgba(37,99,235,0.10)", anim: "spin-reverse 28s linear infinite" },
          { size: 460, border: "rgba(37,99,235,0.05)", anim: "spin-slow 44s linear infinite" },
        ].map((r, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: r.size,
              height: r.size,
              border: `0.5px solid ${r.border}`,
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              animation: r.anim,
            }}
          />
        ))}
      </div>

      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">

          {/* Badge */}
          {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-medium mb-6 animate-fade-up"
            style={{
              background: "rgba(37,99,235,0.06)",
              borderColor: "rgba(37,99,235,0.22)",
              color: "#2563eb",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ background: "#2563eb" }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ background: "#2563eb" }}
              />
            </span>
            Now accepting new projects
          </div> */}

          {/* Heading */}
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight"
            style={{ color: "#0f172a", letterSpacing: "-0.03em" }}
          >
            <span className="shimmer-text">Building Software</span>
            <br />
            <span style={{ color: "#0f172a" }}>
              For <AnimatedWord1 />
            </span>
          </h1>

          {/* Description */}
          <p
            className="mt-8 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto"
            style={{ color: "#64748b" }}
          >
            We help startups and enterprises build scalable web applications,
            mobile apps, AI solutions, blockchain platforms, and custom software
            that accelerates business growth.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              className="hero-btn-primary inline-flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold text-white transition-all"
              style={{ background: "#2563eb" }}
            >
              Start Your Project
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              className="hero-btn-secondary inline-flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-medium transition-all"
              style={{
                border: "0.5px solid #cbd5e1",
                color: "#0f172a",
                background: "transparent",
              }}
            >
              <Play className="h-4 w-4" />
              See Our Work
            </button>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-0 mt-20 pt-10"
            ref={statsRef}
            style={{ borderTop: "0.5px solid #e2e8f0" }}
          >
            {[
              { label: "Projects Delivered" },
              { label: "Happy Clients" },
              { label: "Technologies" },
              { label: "Years Experience" },
            ].map((s, i) => (
              <div
                key={i}
                className="px-4"
                style={{
                  borderRight: i < 3 ? "0.5px solid #e2e8f0" : "none",
                  animationDelay: `${0.6 + i * 0.15}s`,
                }}
              >
                <h3
                  id={`stat-${i}`}
                  className="text-3xl font-bold"
                  style={{ color: "#2563eb", letterSpacing: "-0.02em" }}
                >
                  0+
                </h3>
                <p className="mt-2 text-sm" style={{ color: "#94a3b8" }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: translate(-50%,-50%) rotate(0deg); }
          to   { transform: translate(-50%,-50%) rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: translate(-50%,-50%) rotate(360deg); }
          to   { transform: translate(-50%,-50%) rotate(0deg); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        .shimmer-text {
          background: linear-gradient(
            90deg,
            #0f172a 0%,
            #2563eb 35%,
            #60a5fa 55%,
            #0f172a 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }
        .hero-btn-primary {
          position: relative;
          overflow: hidden;
        }
        .hero-btn-primary::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(255,255,255,0.13) 0%, transparent 100%);
          border-radius: inherit;
        }
        .hero-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(37,99,235,0.38);
        }
        .hero-btn-primary:active { transform: scale(0.98); }
        .hero-btn-secondary:hover {
          background: rgba(37,99,235,0.05) !important;
          border-color: rgba(37,99,235,0.3) !important;
          transform: translateY(-1px);
        }
      `}</style>
    </section>
  );
}