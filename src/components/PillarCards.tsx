import { ArrowUpRight, Code2, GraduationCap } from "lucide-react";
import type { PointerEvent } from "react";
import { LinkButton } from "./ui/button";

function updateSpotlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
}

export default function PillarCards() {
  return (
    <div className="pillars-grid">
      <article className="pillar-card" onPointerMove={updateSpotlight}>
        <div className="pillar-card__top">
          <span className="pillar-label"><span className="pillar-dot" />NovaCore Solutions</span>
          <span className="pillar-card__icon"><Code2 size={20} aria-hidden="true" /></span>
        </div>
        <div className="pillar-card__body">
          <h3>Have something built.</h3>
          <p>AI systems, custom software, booking systems and websites for organizations in Rwanda. Designed and delivered by the founder and engineer.</p>
        </div>
        <div className="pillar-card__bottom">
          <LinkButton className="button--ghost" href="/solutions/" variant="ghost">Explore Solutions <ArrowUpRight size={16} /></LinkButton>
          <span className="pillar-card__index">01 / BUILD</span>
        </div>
      </article>
      <article className="pillar-card pillar-card--academy" onPointerMove={updateSpotlight}>
        <div className="pillar-card__top">
          <span className="pillar-label"><span className="pillar-dot" />NovaCore Academy</span>
          <span className="pillar-card__icon"><GraduationCap size={21} aria-hidden="true" /></span>
        </div>
        <div className="pillar-card__body">
          <h3>Train your team.</h3>
          <p>Hands-on sessions help your staff apply AI and open-source software to daily work. Learn online or at your venue.</p>
        </div>
        <div className="pillar-card__bottom">
          <LinkButton className="button--ghost" href="/academy/" variant="ghost">Explore Academy <ArrowUpRight size={16} /></LinkButton>
          <span className="pillar-card__index">02 / LEARN</span>
        </div>
      </article>
    </div>
  );
}
