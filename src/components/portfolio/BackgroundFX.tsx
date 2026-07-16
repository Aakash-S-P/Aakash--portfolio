import { useEffect, useRef, useState } from "react";

export function BackgroundFX() {
  const [isFine, setIsFine] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsFine(mq.matches && !rm.matches);
    const onChange = () => setIsFine(mq.matches && !rm.matches);
    mq.addEventListener("change", onChange);
    rm.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      rm.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    if (!isFine) return;
    let raf = 0;
    let x = 0, y = 0, tx = 0, ty = 0;
    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const tick = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [isFine]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.22_0.06_265),oklch(0.12_0.03_265)_60%)]" />
      {/* grid */}
      <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      {/* orbs */}
      <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-blue/25 blur-3xl animate-orb" />
      <div
        className="absolute top-1/3 -right-40 h-[560px] w-[560px] rounded-full bg-purple/20 blur-3xl animate-orb"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[480px] w-[480px] rounded-full bg-cyan/15 blur-3xl animate-orb"
        style={{ animationDelay: "-12s" }}
      />
      {/* noise */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.7'/></svg>\")",
        }}
      />
      {/* cursor spotlight */}
      {isFine && (
        <div
          ref={ref}
          className="absolute h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,oklch(0.75_0.16_220/0.10),transparent_60%)] will-change-transform"
        />
      )}
    </div>
  );
}
