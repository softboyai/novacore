import { useEffect, useState } from "react";
import { ArrowDown, Code2, GraduationCap } from "lucide-react";
import { LinkButton } from "./ui/button";

const industries = ["health", "farms", "banks", "schools", "hotels", "logistics"];

export default function HomeHero() {
  const [industryIndex, setIndustryIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const updateRotation = () => {
      window.clearInterval(timer);
      if (motionPreference.matches || paused) return;
      timer = window.setInterval(() => {
        setIndustryIndex((index) => (index + 1) % industries.length);
      }, 3600);
    };

    updateRotation();
    motionPreference.addEventListener("change", updateRotation);
    return () => {
      window.clearInterval(timer);
      motionPreference.removeEventListener("change", updateRotation);
    };
  }, [paused]);

  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">NovaCore hub <span aria-hidden="true">/</span> Kigali, Rwanda</span>
          <h1>Applied AI for every industry.</h1>
          <p className="hero__sub">
            NovaCore hub builds AI systems for organizations in Rwanda and teaches their teams to use AI in their own work. Based in Kigali.
          </p>
          <p
            className="hero__descriptor"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            AI for <span className="hero__phrase" aria-hidden="true" key={industries[industryIndex]}>{industries[industryIndex]}</span>
            <span className="sr-only">health, farms, banks, schools, hotels and logistics</span>
          </p>
          <div className="hero__actions">
            <LinkButton href="/solutions/" variant="solutions">Have something built <span className="button__arrow">↗</span></LinkButton>
            <LinkButton href="/academy/" variant="academy">Train my team <span className="button__arrow">↗</span></LinkButton>
          </div>
          <p className="hero__reassurance">20 minutes. No preparation needed. <span aria-hidden="true">·</span> <a href="/contact/?need=not-sure">Not sure?</a></p>
        </div>
        <div className="hero__visual">
          <div className="hero__visual-meta">
            <span>NovaCore hub</span>
            <span>Kigali / Rwanda</span>
          </div>
          <div className="hero__brand-card">
            <img
              src="/images/novacore-logo.webp"
              width="800"
              height="800"
              alt="NovaCore hub logo"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="hero__offers" aria-hidden="true">
            <div className="hero__offer hero__offer--solutions">
              <span><Code2 size={15} aria-hidden="true" /> 01 / BUILD</span>
              <strong>Systems</strong>
            </div>
            <div className="hero__offer hero__offer--academy">
              <span><GraduationCap size={15} aria-hidden="true" /> 02 / LEARN</span>
              <strong>Teams</strong>
            </div>
          </div>
        </div>
      </div>
      <a className="hero-scroll" href="#ways-ai" aria-label="Explore ways AI is used"><ArrowDown size={16} /><span>Explore AI</span></a>
      <style>{`
        .hero-scroll { position:absolute; z-index:3; bottom:22px; left:50%; display:flex; align-items:center; gap:7px; color:var(--ink-soft); font:11px var(--font-primary); text-transform:uppercase; letter-spacing:.08em; transform:translateX(-50%); }
        @media (max-width:820px) { .hero-scroll { display:none; } }
      `}</style>
    </section>
  );
}
