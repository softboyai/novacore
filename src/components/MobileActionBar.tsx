import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { LinkButton } from "./ui/button";

export default function MobileActionBar({ activePillar = "" }: { activePillar?: string }) {
  const [visible, setVisible] = useState(true);
  const label = activePillar === "academy" ? "Request a workshop" : "Book a call";
  const href = activePillar === "academy" ? "/contact/?need=train" : "/contact/?need=build";

  useEffect(() => {
    const form = document.getElementById("contact-form");
    const observer = form && "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), { threshold: 0.08 })
      : null;
    if (form && observer) observer.observe(form);

    const onFocus = (event: FocusEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement) setVisible(false);
    };
    const onBlur = () => window.setTimeout(() => {
      const focused = document.activeElement;
      if (!(focused instanceof HTMLInputElement || focused instanceof HTMLTextAreaElement || focused instanceof HTMLSelectElement)) setVisible(true);
    }, 120);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onBlur);
    return () => {
      observer?.disconnect();
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onBlur);
    };
  }, []);

  return (
    <div className="mobile-bottom-bar" data-visible={visible}>
      <LinkButton href={href} variant={activePillar === "academy" ? "academy" : "primary"}>{label}</LinkButton>
      <a className="icon-button" href="tel:+250787878745" aria-label="Call NovaCore hub"><Phone size={17} /></a>
    </div>
  );
}
