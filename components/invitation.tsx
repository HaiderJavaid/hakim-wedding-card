"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { WEDDING, whatsappUrl } from "@/lib/wedding";

const reveal = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };
const panelReveal = { hidden: {}, visible: { transition: { staggerChildren: .16, delayChildren: .08 } } };
const childReveal = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };
const coupleReveal = { hidden: { opacity: 0, y: "105%" }, visible: { opacity: 1, y: 0, transition: { duration: 1.05, delay: .35, ease: [0.22, 1, 0.36, 1] as const } } };

function SectionSprigs({ variant = "a", extra }: { variant?: "a" | "b" | "c"; extra?: "mid-left" | "front-right" }) {
  const firstAsset = variant === "b" ? "botanical-rear-right.png" : "botanical-rear-left.png";
  const secondAsset = variant === "b" ? "botanical-rear-left.png" : "botanical-rear-right.png";
  const extraAsset = extra ?? (variant === "c" ? "mid-left" : undefined);
  const firstX = variant === "b" ? 50 : -50;
  const secondX = variant === "b" ? -50 : 50;
  return <div className={`section-sprigs sprigs-${variant}`} aria-hidden="true">
    <motion.img src={`/images/invitation/cinematic-opening/${firstAsset}`} alt="" initial={{ x: firstX, rotate: -7 }} whileInView={{ x: 0, rotate: 0 }} viewport={{ once: false, amount: .01 }} transition={{ duration: .9, delay: .42, ease: "easeOut" }}/>
    <motion.img src={`/images/invitation/cinematic-opening/${secondAsset}`} alt="" initial={{ x: secondX, rotate: 7 }} whileInView={{ x: 0, rotate: 0 }} viewport={{ once: false, amount: .01 }} transition={{ duration: .9, delay: .66, ease: "easeOut" }}/>
    {extraAsset && <motion.img className={`sprig-extra extra-${extraAsset}`} src={`/images/invitation/cinematic-opening/botanical-${extraAsset}.png`} alt="" initial={{ x: extraAsset === "mid-left" ? -58 : 58, rotate: extraAsset === "mid-left" ? -8 : 8 }} whileInView={{ x: 0, rotate: 0 }} viewport={{ once: false, amount: .01 }} transition={{ duration: .95, delay: .9, ease: "easeOut" }}/>} 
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

function MapIcon() {
  return <span className="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></svg></span>;
}

export function Invitation() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [scene, setScene] = useState<"preload" | "bismillah" | "envelope" | "opening" | "hero">(reduced ? "hero" : "preload");
  const [showBar, setShowBar] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const [heroScrollFxReady, setHeroScrollFxReady] = useState(false);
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
    if (scene !== "hero" || reduced) return;
    setHeroScrollFxReady(false);
    const timer = window.setTimeout(() => setHeroScrollFxReady(true), 3400);
    return () => window.clearTimeout(timer);
  }, [scene, reduced]);
  useEffect(() => {
    if (!heroScrollFxReady || scene !== "hero" || reduced || !root.current || !heroArt.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const layers = gsap.utils.toArray<HTMLElement>("[data-parallax]", heroArt.current);
      layers.forEach((layer) => gsap.to(layer, { yPercent: Number(layer.dataset.parallax || 0) * -22, scale: 1 + Number(layer.dataset.parallax || 0) * .08, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: .5 } }));
    }, root);
    return () => context.revert();
  }, [heroScrollFxReady, scene, reduced]);
  const openEnvelope = () => { if (scene !== "envelope") return; setScene("opening"); window.setTimeout(() => setScene("hero"), 2600); };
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
        {(scene === "envelope" || scene === "opening") && <div key="envelope" className={`envelope-screen realistic-envelope-screen opening-layer ${scene === "opening" ? "is-opening" : ""}`}><div className="envelope-deco" aria-hidden="true"><motion.img className="deco-leaf deco-one" src="/images/invitation/cinematic-opening/botanical-rear-left.png" alt="" initial={{ opacity: 0, x: -48, y: -8 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: .85, delay: 1.58, ease: "easeOut" }}/><motion.img className="deco-leaf deco-two" src="/images/invitation/cinematic-opening/botanical-rear-right.png" alt="" initial={{ opacity: 0, x: 48, y: 10 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: .85, delay: 1.82, ease: "easeOut" }}/><motion.img className="deco-leaf deco-three" src="/images/invitation/cinematic-opening/botanical-mid-left.png" alt="" initial={{ opacity: 0, x: -40, y: 28, rotate: -8 }} animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }} transition={{ duration: .85, delay: 2.06, ease: "easeOut" }}/><motion.img className="deco-leaf deco-four" src="/images/invitation/cinematic-opening/botanical-front-right.png" alt="" initial={{ opacity: 0, x: 40, y: 34, rotate: 8 }} animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }} transition={{ duration: .85, delay: 2.3, ease: "easeOut" }}/></div><motion.div className="envelope-entrance" initial={{ opacity: 0, x: "105vw", rotate: 18, scale: 1.15 }} animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }} transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}><div className="real-envelope" aria-hidden="true"><div className="envelope-shadow"/><div className="envelope-card"/><div className="envelope-back"/><div className="envelope-side left"/><div className="envelope-side right"/><div className="envelope-bottom"/><div className="envelope-flap"/></div><button className="seal-hit-area" onClick={openEnvelope} aria-label="Buka jemputan"><img className="envelope-seal-image" src="/images/invitation/cinematic-opening/wax-seal-hm.png" alt=""/></button></motion.div><motion.div className="envelope-copy" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: 1.1, ease: "easeOut" }}><p className="eyebrow">JEMPUTAN ISTIMEWA</p><p>Untuk Tuan / Puan / Encik / Cik</p></motion.div><motion.p className="tap-hint" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: 1.28, ease: "easeOut" }}>Sentuh cop mohor untuk membuka</motion.p></div>}
      </AnimatePresence>
    </section>}
    {scene === "hero" && <>
      <section className="hero snap-panel" id="utama"><motion.div className="hero-art" ref={heroArt} aria-hidden="true" initial={{ opacity: 0, scale: 1.18 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}><motion.img className="hero-garden" data-parallax=".08" src="/images/invitation/cinematic-opening/garden-background.png" alt="" initial={{ opacity: 0 }} animate={{ opacity: .14 }} transition={{ duration: 1.25 }}/><motion.img className="hero-botanical rear-left" data-parallax=".16" src="/images/invitation/cinematic-opening/botanical-rear-left.png" alt="" initial={{ opacity: 0, x: -22, scale: 1.1 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 1.2, delay: .42 }}/><motion.img className="hero-botanical rear-right" data-parallax=".16" src="/images/invitation/cinematic-opening/botanical-rear-right.png" alt="" initial={{ opacity: 0, x: 22, scale: 1.1 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 1.2, delay: .58 }}/><motion.img className="hero-botanical mid-left" data-parallax=".28" src="/images/invitation/cinematic-opening/botanical-mid-left.png" alt="" initial={{ opacity: 0, x: -34, scale: 1.12 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 1.25, delay: .92 }}/><motion.img className="hero-botanical mid-right" data-parallax=".28" src="/images/invitation/cinematic-opening/botanical-mid-right.png" alt="" initial={{ opacity: 0, x: 34, scale: 1.12 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 1.25, delay: 1.08 }}/><motion.img className="hero-botanical front-left" data-parallax=".62" src="/images/invitation/cinematic-opening/botanical-front-left.png" alt="" initial={{ opacity: 0, x: -56, y: 28, scale: 1.15 }} animate={{ opacity: 1, x: 0, y: 0, scale: 1 }} transition={{ duration: 1.35, delay: 1.45 }}/><motion.img className="hero-botanical front-right" data-parallax=".62" src="/images/invitation/cinematic-opening/botanical-front-right.png" alt="" initial={{ opacity: 0, x: 56, y: 28, scale: 1.15 }} animate={{ opacity: 1, x: 0, y: 0, scale: 1 }} transition={{ duration: 1.35, delay: 1.62 }}/><motion.img className="hero-vignette" data-parallax=".7" src="/images/invitation/cinematic-opening/garden-vignette.png" alt="" initial={{ opacity: 0 }} animate={{ opacity: .18 }} transition={{ duration: 1.2, delay: 1.55 }}/></motion.div><motion.div className="hero-wash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.1, delay: .2 }}/><motion.div className="hero-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 2.55 }}><p className="eyebrow">WALIMATULURUS</p><h1>Hakim <i>&amp;</i> Hana</h1><p className="hero-date">26 SEPTEMBER 2026 · KUALA LUMPUR</p><button className="scroll-cue" onClick={() => goTo("jemputan")}>Scroll ke bawah <span>↓</span></button></motion.div></section>
      <section className="content" id="jemputan">
        <motion.section className="intro content-panel snap-panel" variants={panelReveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: .62 }}><SectionSprigs variant="a"/><motion.p className="arabic" variants={childReveal} transition={{ duration: .75 }}>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</motion.p><motion.p className="eyebrow" variants={childReveal} transition={{ duration: .75 }}>JEMPUTAN PERKAHWINAN</motion.p><motion.h2 variants={childReveal} transition={{ duration: .75 }}>Dengan penuh kesyukuran ke hadrat Allah SWT</motion.h2><motion.p className="body-copy" variants={childReveal} transition={{ duration: .75 }}>Kami, <strong>{WEDDING.hosts}</strong>, dengan segala hormatnya menjemput Dato&apos;/ Datin/ Tuan/ Puan/ Encik/ Cik ke majlis perkahwinan putera dan puteri kami.</motion.p></motion.section>
        <motion.section className="names-card content-panel snap-panel" variants={panelReveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: .62 }}><SectionSprigs variant="b"/><motion.span className="ornament" variants={childReveal} transition={{ duration: .75 }}>✦</motion.span><motion.h3 variants={childReveal} transition={{ duration: .75 }}>{WEDDING.groom}</motion.h3><motion.p variants={childReveal} transition={{ duration: .75 }}>&amp;</motion.p><motion.h3 variants={childReveal} transition={{ duration: .75 }}>{WEDDING.bride}</motion.h3><motion.div className="couple-portrait" variants={coupleReveal}><img className="couple-illustration" src="/images/invitation/couple-illustration.png" alt="Ilustrasi pengantin"/></motion.div></motion.section>
        <motion.section className="event-details content-panel snap-panel" variants={panelReveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: .62 }}><SectionSprigs variant="c" extra="mid-left"/><motion.p className="eyebrow" variants={childReveal} transition={{ duration: .75 }}>BUTIRAN MAJLIS</motion.p><motion.h2 variants={childReveal} transition={{ duration: .75 }}>Sabtu, 26 September 2026</motion.h2><motion.div className="details-grid" variants={childReveal} transition={{ duration: .75 }}><div><span>MASA</span><strong>11:00 pagi - 3:30 petang</strong></div><div><span>LOKASI</span><strong>{WEDDING.venue}<br/><small>{WEDDING.address}</small></strong></div></motion.div><motion.a className="outline-button" variants={childReveal} transition={{ duration: .75 }} href={WEDDING.mapUrl} target="_blank" rel="noreferrer">Open map <span>↗</span></motion.a></motion.section>
        <motion.section className="countdown-section content-panel snap-panel" variants={panelReveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: .62 }}><SectionSprigs variant="a"/><motion.p className="eyebrow" variants={childReveal} transition={{ duration: .75 }}>MENGHITUNG HARI</motion.p><motion.div variants={childReveal} transition={{ duration: .75 }}><Countdown/></motion.div></motion.section>
        <motion.section className="rsvp-section content-panel snap-panel" id="rsvp" variants={panelReveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: .62 }}><SectionSprigs variant="b"/><motion.p className="eyebrow" variants={childReveal} transition={{ duration: .75 }}>SAHKAN KEHADIRAN</motion.p><motion.h2 variants={childReveal} transition={{ duration: .75 }}>Kehadiran anda amat bermakna buat kami</motion.h2><motion.p variants={childReveal} transition={{ duration: .75 }}>Mohon sahkan kehadiran sebelum majlis berlangsung.</motion.p><motion.div variants={childReveal} transition={{ duration: .75 }}><Link className="gold-button" href="/rsvp" onClick={leaveForRsvp}>Isi borang RSVP</Link></motion.div></motion.section>
        <motion.section className="closing content-panel snap-panel" variants={panelReveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: .62 }}><SectionSprigs variant="c"/><motion.p className="arabic" variants={childReveal} transition={{ duration: .75 }}>بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</motion.p><motion.p variants={childReveal} transition={{ duration: .75 }}>"Semoga Allah memberkati kamu berdua dan menghimpunkan kamu berdua dalam kebaikan."</motion.p><motion.span variants={childReveal} transition={{ duration: .75 }}>Terima kasih</motion.span></motion.section>
      </section>
      <motion.nav className="bottom-bar" initial={{ y: 100 }} animate={{ y: showBar ? 0 : 100 }} transition={{ type: "spring", stiffness: 250, damping: 27 }} aria-label="Tindakan pantas"><Link href="/rsvp" onClick={leaveForRsvp}><RsvpIcon/><span className="nav-label">RSVP</span></Link><a href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon/><span className="nav-label">WhatsApp</span></a><a href={WEDDING.mapUrl} target="_blank" rel="noreferrer"><MapIcon/><span className="nav-label">Map</span></a></motion.nav>
    </>}
  </motion.main>;
}
