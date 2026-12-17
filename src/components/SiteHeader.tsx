import { useEffect, useState } from "react";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import * as Dialog from "@radix-ui/react-dialog";
import * as Accordion from "@radix-ui/react-accordion";
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  Code2,
  GraduationCap,
  Menu,
  Moon,
  Search,
  Sun,
  Waypoints,
  Workflow,
  X,
} from "lucide-react";
import { Button, LinkButton } from "./ui/button";

type Props = { activePillar?: "solutions" | "academy" | "" };
type Item = { href: string; title: string; detail: string; Icon: typeof Code2 };

const solutionItems: Item[] = [
  { href: "/solutions/ai-engineering/", title: "AI engineering", detail: "Custom systems, grounded in your data and rules.", Icon: Code2 },
  { href: "/solutions/web-and-booking-systems/", title: "Web and booking systems", detail: "Websites, booking flows and admin dashboards.", Icon: Code2 },
  { href: "/solutions/seo/", title: "Technical and local SEO", detail: "Help the right customers find your business.", Icon: Search },
  { href: "/solutions/medledger/", title: "MedLedger", detail: "Insurance claims checks for clinics.", Icon: Building2 },
  { href: "/solutions/pre-clearance/", title: "Pre-Clearance", detail: "Review Rwanda customs files before clearance.", Icon: Building2 },
  { href: "/solutions/", title: "Full-stack software", detail: "React, Node.js, PostgreSQL and MongoDB.", Icon: Workflow },
];

const academyItems: Item[] = [
  { href: "/academy/workshops/", title: "Team workshops", detail: "Build a practical tool around one real task.", Icon: GraduationCap },
  { href: "/academy/universities/", title: "Universities", detail: "Workshops, research and capstone clinics.", Icon: Building2 },
  { href: "/academy/", title: "Open-source AI lab", detail: "Learn with public tools and shared guides.", Icon: Waypoints },
  { href: "/academy/", title: "Training formats", detail: "On site or online for organizations.", Icon: GraduationCap },
];

function BrandMark() {
  return (
    <span className="wordmark__mark" aria-hidden="true">
      <img src="/images/novacore-mark.webp" width="40" height="44" alt="" />
    </span>
  );
}

function Wordmark() {
  return (
    <a className="wordmark" href="/" aria-label="NovaCore hub home">
      <BrandMark />
      <span className="wordmark__name">NovaCore <span className="wordmark__hub">hub</span></span>
    </a>
  );
}

function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const syncTheme = () => setDark(document.documentElement.classList.contains("dark"));
    syncTheme();
    window.addEventListener("novacore-theme-change", syncTheme);
    return () => window.removeEventListener("novacore-theme-change", syncTheme);
  }, []);

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute("content", next ? "#071423" : "#ffffff");
    });
    try {
      localStorage.setItem("novacore-theme", next ? "dark" : "light");
    } catch (error) {
      console.warn("Theme preference could not be saved.", error);
    }
    window.dispatchEvent(new Event("novacore-theme-change"));
    setDark(next);
  }

  return (
    <button className={compact ? "icon-button" : "icon-button"} type="button" onClick={toggle} aria-label={`Switch to ${dark ? "light" : "dark"} theme`}>
      {dark ? <Sun size={17} strokeWidth={1.7} /> : <Moon size={17} strokeWidth={1.7} />}
    </button>
  );
}

function MenuPanel({ items, pillar }: { items: Item[]; pillar: "solutions" | "academy" }) {
  return (
    <NavigationMenu.Content className="menu-panel">
      <div className="menu-panel__grid">
        {items.map(({ href, title, detail, Icon }) => (
          <NavigationMenu.Link className="menu-panel__link" href={href} key={title} data-pillar={pillar}>
            <span className="menu-panel__icon"><Icon size={18} strokeWidth={1.65} /></span>
            <span>
              <span className="menu-panel__title">{title}<ArrowUpRight size={13} style={{ display: "inline", marginLeft: 5 }} /></span>
              <span className="menu-panel__description">{detail}</span>
            </span>
          </NavigationMenu.Link>
        ))}
      </div>
    </NavigationMenu.Content>
  );
}

function MobilePillar({ title, items, close, pillar }: { title: string; items: Item[]; close: () => void; pillar: "solutions" | "academy" }) {
  return (
    <Accordion.Item className="mobile-sheet__accordion" value={pillar}>
      <Accordion.Header>
        <Accordion.Trigger className="mobile-sheet__accordion-trigger">
          {title}<ChevronDown size={18} />
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content className="mobile-sheet__subnav">
        {items.map(({ href, title: itemTitle }) => (
          <Dialog.Close asChild key={itemTitle}>
            <a href={href} onClick={close}>{itemTitle}</a>
          </Dialog.Close>
        ))}
      </Accordion.Content>
    </Accordion.Item>
  );
}

export default function SiteHeader({ activePillar = "" }: Props) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let previousY = window.scrollY;
    let ticking = false;
    function update() {
      const currentY = window.scrollY;
      const mobile = window.matchMedia("(max-width: 820px)").matches;
      setScrolled(currentY > 10);
      setHidden(mobile && currentY > previousY && currentY > 150);
      previousY = currentY;
      ticking = false;
    }
    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="site-header" data-active-pillar={activePillar} data-hidden={hidden} data-scrolled={scrolled}>
      <div className="nav-inner">
        <Wordmark />
        <NavigationMenu.Root className="desktop-nav" delayDuration={100} skipDelayDuration={200}>
          <NavigationMenu.List className="desktop-nav__list">
            <NavigationMenu.Item>
              <NavigationMenu.Trigger data-active={activePillar === "solutions" ? "solutions" : undefined}>
                Solutions <span className="pillar-dot" style={{ background: "var(--solutions)" }} /><ChevronDown className="nav-trigger__icon" />
              </NavigationMenu.Trigger>
              <MenuPanel items={solutionItems} pillar="solutions" />
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavigationMenu.Trigger data-active={activePillar === "academy" ? "academy" : undefined}>
                Academy <span className="pillar-dot" style={{ background: "var(--academy)" }} /><ChevronDown className="nav-trigger__icon" />
              </NavigationMenu.Trigger>
              <MenuPanel items={academyItems} pillar="academy" />
            </NavigationMenu.Item>
            <NavigationMenu.Item><NavigationMenu.Link className="desktop-nav__link" href="/industries/">Industries</NavigationMenu.Link></NavigationMenu.Item>
            <NavigationMenu.Item><NavigationMenu.Link className="desktop-nav__link" href="/work/">Work</NavigationMenu.Link></NavigationMenu.Item>
            <NavigationMenu.Item><NavigationMenu.Link className="desktop-nav__link" href="/about/">About</NavigationMenu.Link></NavigationMenu.Item>
          </NavigationMenu.List>
          <NavigationMenu.Viewport className="nav-viewport" />
        </NavigationMenu.Root>
        <div className="nav-actions">
          <ThemeToggle />
          <LinkButton className="nav-cta nav-actions__cta" href={activePillar === "academy" ? "/contact/?need=train" : "/contact/?need=build"} variant="primary">{activePillar === "academy" ? "Request a workshop" : "Book a call"} <ArrowUpRight size={15} /></LinkButton>
          <Dialog.Root>
            <Dialog.Trigger asChild><button className="icon-button mobile-trigger" aria-label="Open navigation"><Menu size={20} /></button></Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="mobile-overlay" />
              <Dialog.Content className="mobile-sheet">
                <div className="mobile-sheet__head">
                  <Wordmark />
                  <Dialog.Close asChild><button className="icon-button" aria-label="Close navigation"><X size={20} /></button></Dialog.Close>
                </div>
                <Dialog.Title className="sr-only">Site navigation</Dialog.Title>
                <Dialog.Description className="sr-only">Choose a page or contact NovaCore hub.</Dialog.Description>
                <nav className="mobile-sheet__nav" aria-label="Mobile navigation">
                  <Accordion.Root type="single" collapsible>
                    <MobilePillar title="Solutions" items={solutionItems} close={() => {}} pillar="solutions" />
                    <MobilePillar title="Academy" items={academyItems} close={() => {}} pillar="academy" />
                  </Accordion.Root>
                  {[
                    ["Industries", "/industries/"],
                    ["Work", "/work/"],
                    ["About", "/about/"],
                    ["Contact", "/contact/"],
                  ].map(([label, href]) => (
                    <Dialog.Close asChild key={label}><a className="mobile-sheet__link" href={href}>{label}<ArrowUpRight size={17} /></a></Dialog.Close>
                  ))}
                </nav>
                <div style={{ marginTop: 21 }}><ThemeToggle /></div>
                <div className="mobile-sheet__bottom">
                  <Dialog.Close asChild><LinkButton href={activePillar === "academy" ? "/contact/?need=train" : "/contact/?need=build"} variant="primary">{activePillar === "academy" ? "Request a workshop" : "Book a call"}<ArrowUpRight size={15} /></LinkButton></Dialog.Close>
                  <Dialog.Close asChild><a className="icon-button" href="tel:+250787878745" aria-label="Call NovaCore hub"><span aria-hidden="true">☎</span></a></Dialog.Close>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
      <style>{`
        .site-header[data-hidden="true"] { transform: translateY(-100%); }
        .site-header[data-active-pillar="solutions"] .desktop-nav [data-active="solutions"] { color: var(--solutions); }
        .site-header[data-active-pillar="academy"] .desktop-nav [data-active="academy"] { color: var(--academy); }
        @media (max-width: 820px) { .site-header[data-scrolled="true"] { background: color-mix(in srgb, var(--canvas) 82%, transparent); backdrop-filter: blur(14px); border-color: var(--line); } }
      `}</style>
    </header>
  );
}
