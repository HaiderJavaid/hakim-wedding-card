"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { WEDDING } from "@/lib/wedding";
import { startWeddingMusic } from "@/components/site-music";

const reveal = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };
const panelReveal = { hidden: {}, visible: { transition: { staggerChildren: .16, delayChildren: .08 } } };
const childReveal = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };
const coupleReveal = { hidden: { opacity: 0, y: "105%" }, visible: { opacity: 1, y: 0, transition: { duration: 1.8, delay: .85, ease: [0.22, 1, 0.36, 1] as const } } };

const whatsappContacts = [
  { name: "Mohd Azali", phone: "60192662757" },
  { name: "Che Gayah", phone: "60192671358" },
  { name: "Hana", phone: "60132542475" },
];

const whatsappMessage = "Assalamualaikum, saya ingin bertanya tentang majlis Walimatulurus Hakim dan Hana.";
const normalizePhone = (phone: string) => phone.replace(/\D/g, "");
const contactCallUrl = (phone: string) => `tel:+${normalizePhone(phone)}`;
const contactWhatsappUrl = (phone: string) => `https://wa.me/${normalizePhone(phone)}?text=${encodeURIComponent(whatsappMessage)}`;
const wazeUrl = `https://www.waze.com/ul?q=${encodeURIComponent(`${WEDDING.venue}, ${WEDDING.address}`)}&navigate=yes`;

function SectionSprigs({ variant = "a", extra, ornamentDelay = .56 }: { variant?: "a" | "b" | "c"; extra?: "mid-left" | "front-right"; ornamentDelay?: number }) {
  const assets = variant === "a" ? ["botanical-rear-left.png", "botanical-front-right.png"] : variant === "b" ? ["botanical-mid-right.png", "botanical-front-left.png"] : ["botanical-rear-right.png", "botanical-mid-left.png"];
  const firstX = variant === "b" ? 50 : -50;
  const secondX = variant === "c" ? -50 : 50;
  const reduced = useReducedMotion();
  const ornamentRef = useRef<HTMLImageElement>(null);
  const ornamentInView = useInView(ornamentRef, { once: false, amount: .65 });
  const [lastElementDelay, setLastElementDelay] = useState(ornamentDelay);
  useEffect(() => {
    const sprigs = ornamentRef.current?.parentElement;
    const panel = sprigs?.closest(".content-panel");
    if (!sprigs || !panel) return;
    const contentChildren = Array.from(panel.children).filter((child) => child !== sprigs);
    setLastElementDelay(.08 + Math.max(0, contentChildren.length - 1) * .16);
  }, [ornamentDelay]);
  return <div className={`section-sprigs sprigs-${variant}`} aria-hidden="true">
    <motion.img src={`/images/invitation/cinematic-opening/${assets[0]}`} alt="" initial={{ x: firstX, rotate: -7 }} whileInView={{ x: 0, rotate: 0 }} viewport={{ once: false, amount: .2 }} transition={{ duration: .9, delay: .2, ease: "easeOut" }}/>
    <motion.img src={`/images/invitation/cinematic-opening/${assets[1]}`} alt="" initial={{ x: secondX, rotate: 7 }} whileInView={{ x: 0, rotate: 0 }} viewport={{ once: false, amount: .2 }} transition={{ duration: .9, delay: .34, ease: "easeOut" }}/>
    <motion.img ref={ornamentRef} className="section-ornament" src="/images/invitation/cinematic-opening/garden-vignette.png" alt="" initial={{ opacity: 0 }} animate={{ opacity: ornamentInView ? .76 : 0 }} transition={{ duration: reduced ? 0 : 1, delay: reduced || !ornamentInView ? 0 : lastElementDelay, ease: [0.22, 1, 0.36, 1] }}/>
  </div>;
}

function Countdown() {
  const [remaining, setRemaining] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const update = () => { const diff = Math.max(0, WEDDING.date.getTime() - Date.now()); setRemaining({ days: Math.floor(diff / 86400000), hours: Math.floor(diff / 3600000) % 24, minutes: Math.floor(diff / 60000) % 60, seconds: Math.floor(diff / 1000) % 60 }); };
    update(); const timer = window.setInterval(update, 1000); return () => window.clearInterval(timer);
  }, []);
  return <div className="countdown" aria-label="Kiraan detik ke majlis">{Object.entries(remaining).map(([name, value]) => <div key={name}><strong>{String(value).padStart(2, "0")}</strong><span>{name === "days" ? "Hari" : name === "hours" ? "Jam" : name === "minutes" ? "Minit" : "Saat"}</span></div>)}</div>;
}

function RsvpIcon() {
  return <span className="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3.5h9l3 3v14H6z"/><path d="M15 3.5v3h3"/><path d="m9 13 2 2 4-4"/></svg></span>;
}

function WhatsAppIcon() {
  return <span className="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8.3 7.8c.3-.3.8-.3 1.1 0l1.2 1.5c.2.3.2.7-.1 1l-.8.7c.8 1.7 2 2.9 3.7 3.7l.7-.8c.3-.3.7-.3 1-.1l1.5 1.2c.3.3.4.8 0 1.1l-.7.7c-.7.7-1.8.9-2.7.6a10.5 10.5 0 0 1-6.7-6.7c-.3-.9-.1-2 .6-2.7z"/></svg></span>;
}

function WhatsappBrandIcon() {
  return <svg className="brand-icon brand-whatsapp" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="currentColor"/><path fill="#fff" d="M22.9 9.4A9.7 9.7 0 0 0 6.5 20.7L5 26.3l5.7-1.5a9.7 9.7 0 0 0 4.6 1.2h.1A9.7 9.7 0 0 0 22.9 9.4Zm-7.5 14.8a8 8 0 0 1-4.1-1.1l-.3-.2-3.4.9.9-3.3-.2-.3a8 8 0 1 1 7.1 4Zm4.4-5.9c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.3.1-.4l.5-.6c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.4c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2s.9 2.3 1 2.5c.1.2 1.7 2.6 4.1 3.6.6.3 1 .4 1.4.5.6.2 1.1.2 1.5.1.5-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1-.1-.1-.2-.2-.5-.3Z"/></svg>;
}

function PhoneBrandIcon() {
  return <svg className="brand-icon brand-phone" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="currentColor"/><path fill="#fff" d="M11.4 7.6c.5-.5 1.2-.6 1.8-.2l2.4 1.7c.6.4.8 1.2.5 1.8l-.9 2.1c.9 1.8 2.3 3.2 4.1 4.1l2.1-.9c.6-.3 1.4-.1 1.8.5l1.7 2.4c.4.6.3 1.3-.2 1.8l-1.2 1.2c-.8.8-2 1.1-3.1.8-3.1-.8-6-2.5-8.3-4.8s-4-5.2-4.8-8.3c-.3-1.1 0-2.3.8-3.1l1.3-1.1Z"/></svg>;
}

function GoogleMapsBrandIcon() {
  return <svg className="brand-icon brand-maps" viewBox="0 0 32 32" aria-hidden="true"><path fill="#34a853" d="M16 29.2 5.2 15.8A10.8 10.8 0 0 1 16 2a10.8 10.8 0 0 1 10.8 13.8L16 29.2Z"/><path fill="#4285f4" d="m16 29.2-4-5 6-10.5 8.8 2.1L16 29.2Z"/><path fill="#fbbc04" d="m5.2 15.8 7.1 1.7 5.7-4.7-4.2-9.8A10.8 10.8 0 0 0 5.2 15.8Z"/><path fill="#ea4335" d="M13.8 3 18 12.8l8.8 3A10.8 10.8 0 0 0 13.8 3Z"/><circle cx="16" cy="13.2" r="3.2" fill="#fff"/></svg>;
}

function WazeBrandIcon() {
  return <svg className="brand-icon brand-waze" viewBox="0 0 32 32" aria-hidden="true"><path fill="#33a8ff" d="M16 3.2C9.1 3.2 4 7.6 4 13.3c0 5.2 4.1 8.2 9.1 8.4l-.5 3.2c-.1.8.8 1.3 1.4.8l3.4-2.5c6.3-.4 10.6-4.4 10.6-9.9C28 7.6 22.8 3.2 16 3.2Z"/><path fill="#fff" d="M9.1 13.6c.3-2.7 2.7-4.5 5.9-4.5 3.7 0 6.2 2.3 6.2 5.4v2.7h-2v-1.3h-6.7c-.4 1.1-1.3 1.8-2.5 1.8-1.6 0-2.7-1.1-2.7-2.5 0-.6.2-1.1.5-1.6l1.3-.1Zm2.2-.3h7.9c-.5-1.4-1.9-2.3-4.1-2.3-1.8 0-3.2.8-3.8 2.3Zm-1.3 2.8c.7 0 1.1-.4 1.1-1s-.4-1-1.1-1-1.1.4-1.1 1 .4 1 1.1 1Zm8.5 5.1a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Zm3.7 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Z"/></svg>;
}

function MapIcon() {
  return <span className="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></svg></span>;
}

export function Invitation() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [scene, setScene] = useState<"preload" | "bismillah" | "envelope" | "opening" | "hero">(reduced ? "hero" : "preload");
  const [showBar, setShowBar] = useState(false);
  const [showWhatsappModal, setShowWhatsappModal] = useState(false);
  const [showMapModal, setShowMapModal] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const root = useRef<HTMLElement>(null);
  const heroArt = useRef<HTMLDivElement>(null);
  const touchStartY = useRef<number | null>(null);
  const snapping = useRef(false);
  const leaving = useRef(false);

  useEffect(() => {
    if (scene !== "preload" || reduced) return;
    const assets = [
      "/images/invitation/cinematic-opening/garden-background.png",
      "/images/invitation/cinematic-opening/botanical-rear-left.png",
      "/images/invitation/cinematic-opening/botanical-rear-right.png",
      "/images/invitation/cinematic-opening/botanical-mid-left.png",
      "/images/invitation/cinematic-opening/botanical-mid-right.png",
      "/images/invitation/cinematic-opening/botanical-front-left.png",
      "/images/invitation/cinematic-opening/botanical-front-right.png",
      "/images/invitation/cinematic-opening/garden-vignette.png",
      "/images/invitation/cinematic-opening/envelope-body.png",
      "/images/invitation/cinematic-opening/wax-seal-hm.png",
    ];
    let cancelled = false;
    const imageLoads = assets.map((src) => new Promise<void>((resolve) => {
      const image = new Image();
      image.onload = () => resolve();
      image.onerror = () => resolve();
      image.src = src;
    }));
    const lottieLoad = fetch("/images/invitation/cinematic-opening/bismillah.lottie", { cache: "force-cache" }).then(() => undefined).catch(() => undefined);
    Promise.all([...imageLoads, lottieLoad]).then(() => {
      window.setTimeout(() => {
        if (!cancelled) setScene("bismillah");
      }, 120);
    });
    return () => { cancelled = true; };
  }, [reduced, scene]);

  useEffect(() => {
    if (scene !== "bismillah" || reduced) return;
    const timer = window.setTimeout(() => setScene("envelope"), 3650);
    return () => window.clearTimeout(timer);
  }, [reduced, scene]);
  useEffect(() => { const handle = () => setShowBar(window.scrollY > window.innerHeight * .45); window.addEventListener("scroll", handle, { passive: true }); return () => window.removeEventListener("scroll", handle); }, []);
  useEffect(() => {
    if (!showWhatsappModal && !showMapModal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setShowWhatsappModal(false);
      setShowMapModal(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", onKeyDown); };
  }, [showMapModal, showWhatsappModal]);
  useEffect(() => {
    if (scene !== "hero" || reduced) return;
    const snapTo = (direction: 1 | -1) => {
      if (snapping.current) return;
      const panels = Array.from(document.querySelectorAll<HTMLElement>(".snap-panel"));
      if (!panels.length) return;
      const current = panels.reduce((best, panel, index) => {
        const distance = Math.abs(panel.getBoundingClientRect().top);
        return distance < best.distance ? { index, distance } : best;
      }, { index: 0, distance: Number.POSITIVE_INFINITY }).index;
      const target = panels[Math.max(0, Math.min(panels.length - 1, current + direction))];
      if (!target || target === panels[current]) return;
      snapping.current = true;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => { snapping.current = false; }, 900);
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 18) return;
      event.preventDefault();
      snapTo(event.deltaY > 0 ? 1 : -1);
    };
    const onTouchStart = (event: TouchEvent) => { touchStartY.current = event.touches[0]?.clientY ?? null; };
    const onTouchEnd = (event: TouchEvent) => {
      if (touchStartY.current == null) return;
      const endY = event.changedTouches[0]?.clientY ?? touchStartY.current;
      const delta = touchStartY.current - endY;
      touchStartY.current = null;
      if (Math.abs(delta) > 42) snapTo(delta > 0 ? 1 : -1);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [reduced, scene]);
  useEffect(() => {
    if (scene !== "hero" || reduced || !root.current || !heroArt.current) return;
    if (window.matchMedia("(max-width: 699px)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    let context: gsap.Context | undefined;
    const timer = window.setTimeout(() => {
      if (!root.current || !heroArt.current) return;
      context = gsap.context(() => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-parallax]", heroArt.current);
        layers.forEach((layer) => gsap.to(layer, { yPercent: Number(layer.dataset.parallax || 0) * -22, scale: 1 + Number(layer.dataset.parallax || 0) * .08, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: .5 } }));
      }, root);
    }, 3600);
    return () => {
      window.clearTimeout(timer);
      context?.revert();
    };
  }, [scene, reduced]);
  const openEnvelope = () => { if (scene !== "envelope") return; startWeddingMusic(); setScene("opening"); window.setTimeout(() => setScene("hero"), 2600); };
  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const leaveForRsvp = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (leaving.current) return;
    leaving.current = true;
    setIsLeaving(true);
    window.setTimeout(() => router.push("/rsvp"), reduced ? 0 : 480);
  };

  return <motion.main
    ref={root}
    className="invitation-shell"
    animate={{ opacity: isLeaving ? 0 : 1 }}
    transition={{ duration: reduced ? 0 : 0.48, ease: [0.4, 0, 1, 1] }}
    style={{ pointerEvents: isLeaving ? "none" : "auto" }}
  >
    {scene !== "hero" && <section className="opening-stage">
      <AnimatePresence mode="wait">
        {scene === "preload" && <motion.div key="preload" className="preload-screen opening-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .25 }}/>}
        {scene === "bismillah" && <motion.div key="bismillah" className="bismillah-screen opening-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .42, ease: "easeOut" }}><DotLottieReact className="bismillah-lottie" src="/images/invitation/cinematic-opening/bismillah.lottie" autoplay loop={false} speed={1.75}/><p>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p></motion.div>}
        {(scene === "envelope" || scene === "opening") && <div key="envelope" className={`envelope-screen realistic-envelope-screen opening-layer ${scene === "opening" ? "is-opening" : ""}`}><div className="envelope-deco" aria-hidden="true"><motion.img className="deco-leaf deco-one" src="/images/invitation/cinematic-opening/botanical-rear-left.png" alt="" initial={{ opacity: 0, x: -48, y: -8 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: .85, delay: 1.58, ease: "easeOut" }}/><motion.img className="deco-leaf deco-two" src="/images/invitation/cinematic-opening/botanical-rear-right.png" alt="" initial={{ opacity: 0, x: 48, y: 10 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: .85, delay: 1.82, ease: "easeOut" }}/><motion.img className="deco-leaf deco-three" src="/images/invitation/cinematic-opening/botanical-mid-left.png" alt="" initial={{ opacity: 0, x: -40, y: 28, rotate: -8 }} animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }} transition={{ duration: .85, delay: 2.06, ease: "easeOut" }}/><motion.img className="deco-leaf deco-four" src="/images/invitation/cinematic-opening/botanical-front-right.png" alt="" initial={{ opacity: 0, x: 40, y: 34, rotate: 8 }} animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }} transition={{ duration: .85, delay: 2.3, ease: "easeOut" }}/></div><motion.div className="envelope-entrance" initial={{ opacity: 0, x: "105vw", rotate: 18, scale: 1.15 }} animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }} transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}><div className="real-envelope" aria-hidden="true"><img className="envelope-body-image" src="/images/invitation/cinematic-opening/envelope-body.png" alt=""/><img className="envelope-open-image" src="/images/invitation/cinematic-opening/envelope-flap-open-liner.png" alt=""/><img className="envelope-closed-image" src="/images/invitation/cinematic-opening/envelope-flap-closed.png" alt=""/></div><button className="seal-hit-area" onClick={openEnvelope} aria-label="Buka jemputan"><img className="envelope-seal-image" src="/images/invitation/cinematic-opening/wax-seal-hm.png" alt=""/></button></motion.div><motion.div className="envelope-copy" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: 1.1, ease: "easeOut" }}><p className="eyebrow">JEMPUTAN ISTIMEWA</p><p>Untuk Tuan / Puan / Encik / Cik</p></motion.div><motion.p className="tap-hint" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: .7, delay: 1.28, ease: "easeOut" }}>Sentuh cop mohor untuk membuka</motion.p></div>}
      </AnimatePresence>
    </section>}
    {scene === "hero" && <>
      <section className="hero snap-panel" id="utama"><motion.div className="hero-art" ref={heroArt} aria-hidden="true" initial={{ opacity: 0, scale: 1.18 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}><motion.img className="hero-garden" data-parallax=".08" src="/images/invitation/cinematic-opening/garden-background.png" alt="" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.25 }}/><motion.img className="hero-botanical rear-left" data-parallax=".16" src="/images/invitation/cinematic-opening/botanical-rear-left.png" alt="" initial={{ opacity: 0, x: -22, scale: 1.1 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 1.2, delay: .42 }}/><motion.img className="hero-botanical rear-right" data-parallax=".16" src="/images/invitation/cinematic-opening/botanical-rear-right.png" alt="" initial={{ opacity: 0, x: 22, scale: 1.1 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 1.2, delay: .58 }}/><motion.img className="hero-botanical mid-left" data-parallax=".28" src="/images/invitation/cinematic-opening/botanical-mid-left.png" alt="" initial={{ opacity: 0, x: -34, scale: 1.12 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 1.25, delay: .92 }}/><motion.img className="hero-botanical mid-right" data-parallax=".28" src="/images/invitation/cinematic-opening/botanical-mid-right.png" alt="" initial={{ opacity: 0, x: 34, scale: 1.12 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 1.25, delay: 1.08 }}/><motion.img className="hero-botanical front-left" data-parallax=".62" src="/images/invitation/cinematic-opening/botanical-front-left.png" alt="" initial={{ opacity: 0, x: -56, y: 28, scale: 1.15 }} animate={{ opacity: 1, x: 0, y: 0, scale: 1 }} transition={{ duration: 1.35, delay: 1.45 }}/><motion.img className="hero-botanical front-right" data-parallax=".62" src="/images/invitation/cinematic-opening/botanical-front-right.png" alt="" initial={{ opacity: 0, x: 56, y: 28, scale: 1.15 }} animate={{ opacity: 1, x: 0, y: 0, scale: 1 }} transition={{ duration: 1.35, delay: 1.62 }}/><motion.img className="hero-vignette" data-parallax=".7" src="/images/invitation/cinematic-opening/garden-vignette.png" alt="" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 1.55 }}/></motion.div><motion.div className="hero-wash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.1, delay: .2 }}/><motion.div className="hero-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 2.55 }}><p className="eyebrow">WALIMATULURUS</p><h1>Hana <i>&amp;</i> Hakim</h1><p className="hero-date">26 SEPTEMBER 2026 · KUALA LUMPUR</p><button className="scroll-cue" onClick={() => goTo("jemputan")}>Scroll ke bawah <span>↓</span></button></motion.div></section>
      <section className="content" id="jemputan">
        <motion.section className="intro content-panel snap-panel" variants={panelReveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: .62 }}><SectionSprigs variant="a"/><motion.p className="arabic" variants={childReveal} transition={{ duration: .75 }}>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</motion.p><motion.p className="eyebrow" variants={childReveal} transition={{ duration: .75 }}>JEMPUTAN PERKAHWINAN</motion.p><motion.h2 variants={childReveal} transition={{ duration: .75 }}>Dengan penuh kesyukuran ke hadrat Allah SWT</motion.h2><motion.p className="body-copy" variants={childReveal} transition={{ duration: .75 }}>Kami, <strong>{WEDDING.hosts}</strong>, dengan segala hormatnya menjemput Dato&apos;/ Datin/ Tuan/ Puan/ Encik/ Cik ke majlis perkahwinan puteri kami.</motion.p></motion.section>
        <motion.section className="names-card content-panel snap-panel" variants={panelReveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: .62 }}><SectionSprigs variant="b"/><motion.span className="ornament" variants={childReveal} transition={{ duration: .75 }}>✦</motion.span><motion.h3 variants={childReveal} transition={{ duration: .75 }}>{WEDDING.bride}</motion.h3><motion.p variants={childReveal} transition={{ duration: .75 }}>&amp;</motion.p><motion.h3 variants={childReveal} transition={{ duration: .75 }}>{WEDDING.groom}</motion.h3><motion.div className="couple-portrait" variants={coupleReveal}><img className="couple-illustration" src="/images/invitation/couple-illustration.png" alt="Ilustrasi pengantin"/></motion.div></motion.section>
        <motion.section className="event-details content-panel snap-panel" variants={panelReveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: .62 }}><SectionSprigs variant="c" extra="mid-left"/><motion.p className="eyebrow" variants={childReveal} transition={{ duration: .75 }}>BUTIRAN MAJLIS</motion.p><motion.h2 variants={childReveal} transition={{ duration: .75 }}>Sabtu, 26 September 2026</motion.h2><motion.div className="details-grid" variants={childReveal} transition={{ duration: .75 }}><div><span>MASA</span><strong>11:00 pagi - 3:30 petang</strong></div><div><span>LOKASI</span><strong>{WEDDING.venue}<br/><small>{WEDDING.address}</small></strong></div></motion.div><motion.button className="outline-button map-trigger" type="button" variants={childReveal} transition={{ duration: .75 }} onClick={() => setShowMapModal(true)}>Open map <span>↗</span></motion.button></motion.section>
        <motion.section className="countdown-section content-panel snap-panel" variants={panelReveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: .62 }}><SectionSprigs variant="a"/><motion.p className="eyebrow" variants={childReveal} transition={{ duration: .75 }}>MENGHITUNG HARI</motion.p><motion.div variants={childReveal} transition={{ duration: .75 }}><Countdown/></motion.div></motion.section>
        <motion.section className="rsvp-section content-panel snap-panel" id="rsvp" variants={panelReveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: .62 }}><SectionSprigs variant="b"/><motion.p className="eyebrow" variants={childReveal} transition={{ duration: .75 }}>SAHKAN KEHADIRAN</motion.p><motion.h2 variants={childReveal} transition={{ duration: .75 }}>Kehadiran anda amat bermakna buat kami</motion.h2><motion.p variants={childReveal} transition={{ duration: .75 }}>Mohon sahkan kehadiran sebelum majlis berlangsung.</motion.p><motion.div variants={childReveal} transition={{ duration: .75 }}><Link className="gold-button" href="/rsvp" onClick={leaveForRsvp}>Isi borang RSVP</Link></motion.div></motion.section>
        <motion.section className="closing content-panel snap-panel" variants={panelReveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: .62 }}><SectionSprigs variant="c"/><motion.p className="arabic" variants={childReveal} transition={{ duration: .75 }}>بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</motion.p><motion.p variants={childReveal} transition={{ duration: .75 }}>"Semoga Allah memberkati kamu berdua dan menghimpunkan kamu berdua dalam kebaikan."</motion.p><motion.span variants={childReveal} transition={{ duration: .75 }}>Terima kasih</motion.span></motion.section>
      </section>
      <motion.nav className="bottom-bar" initial={{ y: 100 }} animate={{ y: showBar ? 0 : 100 }} transition={{ type: "spring", stiffness: 250, damping: 27 }} aria-label="Tindakan pantas"><Link href="/rsvp" onClick={leaveForRsvp}><RsvpIcon/><span className="nav-label">RSVP</span></Link><button type="button" onClick={() => setShowWhatsappModal(true)} aria-haspopup="dialog" aria-expanded={showWhatsappModal}><WhatsAppIcon/><span className="nav-label">WhatsApp</span></button><button type="button" onClick={() => setShowMapModal(true)} aria-haspopup="dialog" aria-expanded={showMapModal}><MapIcon/><span className="nav-label">Map</span></button></motion.nav>
    </>}
    <AnimatePresence>
      {showWhatsappModal && <motion.div className="modal-backdrop whatsapp-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .22 }} onMouseDown={() => setShowWhatsappModal(false)}>
        <motion.section className="rsvp-modal whatsapp-modal" role="dialog" aria-modal="true" aria-labelledby="whatsapp-title" initial={{ opacity: 0, y: reduced ? 0 : 28, scale: reduced ? 1 : .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: reduced ? 0 : 18, scale: reduced ? 1 : .99 }} transition={{ duration: reduced ? 0 : .42, ease: [0.22, 1, 0.36, 1] }} onMouseDown={(event) => event.stopPropagation()}>
          <button className="close" type="button" onClick={() => setShowWhatsappModal(false)} aria-label="Tutup pilihan WhatsApp">×</button>
          <div className="modal-head whatsapp-modal-head"><h2 id="whatsapp-title">Hubungi kami</h2></div>
          <div className="modal-choice-list">
            {whatsappContacts.map((contact) => <div className="modal-choice" key={contact.name}><span className="modal-choice-label">{contact.name}</span><span className="modal-choice-actions"><a className="modal-icon-link" href={contactCallUrl(contact.phone)} aria-label={`Panggil ${contact.name}`} onClick={() => setShowWhatsappModal(false)}><PhoneBrandIcon/></a><a className="modal-icon-link" href={contactWhatsappUrl(contact.phone)} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${contact.name}`} onClick={() => setShowWhatsappModal(false)}><WhatsappBrandIcon/></a></span></div>)}
          </div>
        </motion.section>
      </motion.div>}
      {showMapModal && <motion.div className="modal-backdrop map-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .22 }} onMouseDown={() => setShowMapModal(false)}>
        <motion.section className="rsvp-modal map-modal" role="dialog" aria-modal="true" aria-labelledby="map-title" initial={{ opacity: 0, y: reduced ? 0 : 28, scale: reduced ? 1 : .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: reduced ? 0 : 18, scale: reduced ? 1 : .99 }} transition={{ duration: reduced ? 0 : .42, ease: [0.22, 1, 0.36, 1] }} onMouseDown={(event) => event.stopPropagation()}>
          <button className="close" type="button" onClick={() => setShowMapModal(false)} aria-label="Tutup pilihan peta">×</button>
          <div className="modal-head map-modal-head"><h2 id="map-title">Buka lokasi</h2></div>
          <div className="modal-choice-list"><a className="modal-choice" href={WEDDING.mapUrl} target="_blank" rel="noreferrer" onClick={() => setShowMapModal(false)}><span className="modal-choice-label">Google Maps</span><span className="modal-choice-action"><GoogleMapsBrandIcon/></span></a><a className="modal-choice" href={wazeUrl} target="_blank" rel="noreferrer" onClick={() => setShowMapModal(false)}><span className="modal-choice-label">Waze</span><span className="modal-choice-action"><WazeBrandIcon/></span></a></div>
        </motion.section>
      </motion.div>}
    </AnimatePresence>
  </motion.main>;
}
