"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface Props { onComplete: () => void }

export function Loader({ onComplete }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const state = { value: 0 };
    const timeline = gsap.timeline({ onComplete });

    timeline
      .to(".loader-eyes", { autoAlpha: 1, duration: 0.9, ease: "power2.out" })
      .to(".loader-eye-aura", { autoAlpha: 1, duration: 0.7, ease: "sine.out" }, 0.45)
      .to(".loader-eyes img", { clipPath: "inset(47% 0 47% 0)", duration: 0.1, ease: "none" }, 1.85)
      .to(".loader-eyes img", { clipPath: "inset(0 0 0 0)", duration: 0.12, ease: "none" })
      .to(state, {
        value: 100,
        duration: 3.55,
        ease: "power1.inOut",
        onUpdate: () => setProgress(Math.round(state.value)),
      }, 1.2)
      .to(".loader-eyes", { filter: "brightness(1.14)", duration: 0.35, ease: "sine.inOut" }, 4.5)
      .to(".loader-content", { autoAlpha: 0, duration: 0.5, ease: "power2.in" }, 5.0)
      .to(ref.current, { autoAlpha: 0, duration: 0.45, ease: "power2.inOut" }, 5.25);

    return () => { timeline.kill(); };
  }, [onComplete]);

  return <div ref={ref} className="loader" aria-label="Loading RYZE Digital">
    <div className="loader-content">
      <div className="loader-eyes" aria-hidden="true">
        <img src="/images/loader-eagle-eyes.png" alt="" />
        <span className="loader-eye-aura loader-eye-aura-left" />
        <span className="loader-eye-aura loader-eye-aura-right" />
      </div>
      <p className="loader-brand">R Y Z E&nbsp;&nbsp; D I G I T A L</p>
      <div className="loader-progress-track" aria-hidden="true"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
      <p className="loader-progress" aria-live="polite">{progress}%</p>
    </div>
  </div>;
}
