"use client";

import Link from "next/link";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { AnimatePresence, motion, type Variants, useReducedMotion } from "framer-motion";
import { FormEvent, useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import styles from "./rsvp-page.module.css";

type Step = 1 | 2 | 3;
type FormData = { name: string; pax: number; phone: string; message: string };
type SubmitState = "idle" | "sending" | "done";

const initial: FormData = { name: "", pax: 1, phone: "", message: "" };
const phonePattern = /^[0-9+()\-\s]{8,22}$/;
const normalisePhone = (phone: string) => phone.replace(/\D/g, "").replace(/^0/, "60");

export function RsvpPage() {
  const reducedMotion = useReducedMotion();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormData>(initial);
  const [error, setError] = useState("");
  const [state, setState] = useState<SubmitState>("idle");

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  useEffect(() => {
    if (step === 1) return;
    const fieldId = step === 2 ? "rsvp-phone" : "rsvp-message";
    const timer = window.setTimeout(() => document.getElementById(fieldId)?.focus(), reducedMotion ? 0 : 520);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, step]);

  const validateStep = () => {
    if (step === 1 && form.name.trim().length < 2) {
      setError("Sila masukkan nama penuh.");
      return false;
    }
    if (step === 1 && form.pax < 1) {
      setError("Sila pilih bilangan tetamu.");
      return false;
    }
    if (step === 2 && !phonePattern.test(form.phone.trim())) {
      setError("Sila masukkan nombor telefon yang sah.");
      return false;
    }
    return true;
  };

  const next = () => {
    setError("");
    if (!validateStep()) return;
    setStep((current) => (Math.min(current + 1, 3) as Step));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === "sending") return;
    if (step < 3) {
      next();
      return;
    }

    setError("");
    setState("sending");
    try {
      const phone = normalisePhone(form.phone);
      if (phone.length < 8 || phone.length > 15) throw new Error("Sila masukkan nombor telefon yang sah.");
      await setDoc(doc(db, "rsvps", phone), {
        guest_name: form.name.trim(),
        phone,
        attendance: "hadir",
        pax: form.pax,
        message: form.message.trim(),
        created_at: serverTimestamp(),
      });
      setState("done");
    } catch (submissionError) {
      const message = submissionError instanceof Error ? submissionError.message : "";
      setError(message.includes("permission") ? "Nombor ini telah menghantar RSVP, atau borang belum boleh menerima RSVP lagi." : message || "Maaf, sesuatu tidak kena.");
      setState("idle");
    }
  };

  const transition = reducedMotion ? { duration: 0 } : { duration: 0.62, ease: [0.22, 1, 0.36, 1] as const };
  const pageTransition = reducedMotion ? { duration: 0 } : { duration: 0.82, ease: [0.16, 1, 0.3, 1] as const };
  const exitTransition = reducedMotion ? { duration: 0 } : { duration: 0.3, ease: [0.4, 0, 1, 1] as const };
  const stepVariants: Variants = {
    initial: {},
    animate: { transition: { delayChildren: reducedMotion ? 0 : 0.08, staggerChildren: reducedMotion ? 0 : 0.11 } },
    exit: { transition: { staggerChildren: reducedMotion ? 0 : 0.055, staggerDirection: -1 } },
  };
  const itemVariants: Variants = {
    initial: { opacity: 0, y: reducedMotion ? 0 : 18, scale: reducedMotion ? 1 : 0.985 },
    animate: { opacity: 1, y: 0, scale: 1, transition },
    exit: { opacity: 0, y: reducedMotion ? 0 : -10, scale: reducedMotion ? 1 : 0.99, transition: exitTransition },
  };

  return <motion.main className={styles.page} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={pageTransition}>
    <motion.img className={styles.topSprig} src="/images/invitation/cinematic-opening/botanical-mid-left.png" alt="" aria-hidden="true" initial={{ opacity: 0, x: -32, y: -18 }} animate={{ opacity: 0.44, x: 0, y: 0 }} transition={{ ...transition, delay: reducedMotion ? 0 : 0.12 }}/>
    <motion.img className={styles.bottomSprig} src="/images/invitation/cinematic-opening/botanical-front-right.png" alt="" aria-hidden="true" initial={{ opacity: 0, x: 36, y: 20 }} animate={{ opacity: 0.38, x: 0, y: 0 }} transition={{ ...transition, delay: reducedMotion ? 0 : 0.2 }}/>
    <div className={styles.frame} aria-hidden="true" />

    <motion.header className={styles.header} initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={transition}>
      <Link className={styles.backLink} href="/">Kembali ke jemputan</Link>
      <p>HAKIM &amp; FARHANA</p>
    </motion.header>

    <motion.section
      className={styles.card}
      aria-live="polite"
      initial={{ opacity: 0, y: reducedMotion ? 0 : 18, scale: reducedMotion ? 1 : 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ ...transition, delay: reducedMotion ? 0 : 0.14 }}
    >
      {state === "done" ? <motion.div className={styles.success} variants={stepVariants} initial="initial" animate="animate">
        <motion.p className={styles.kicker} variants={itemVariants}>TERIMA KASIH</motion.p>
        <motion.h1 variants={itemVariants}>RSVP anda diterima</motion.h1>
        <motion.p className={styles.successCopy} variants={itemVariants}>Kami tidak sabar menyambut kehadiran anda.</motion.p>
        <motion.div variants={itemVariants}><Link className={styles.primaryButton} href="/">Kembali ke jemputan</Link></motion.div>
      </motion.div> : <>
        <AnimatePresence mode="wait">
          <motion.div key={"progress-" + step} className={styles.progressHeader} variants={stepVariants} initial="initial" animate="animate" exit="exit">
          <motion.p className={styles.kicker} variants={itemVariants}>LANGKAH {step} DARIPADA 3</motion.p>
          <motion.ol className={styles.progress} aria-label={`Langkah ${step} daripada 3`} variants={itemVariants}>
            {[1, 2, 3].map((number) => <li key={number} className={number <= step ? styles.progressActive : ""}><span className={styles.srOnly}>Langkah {number}</span></li>)}
          </motion.ol>
          </motion.div>
        </AnimatePresence>

        <form className={styles.form} onSubmit={submit} noValidate>
          <AnimatePresence mode="wait">
            {step === 1 && <motion.section key="details" className={styles.step} variants={stepVariants} initial="initial" animate="animate" exit="exit">
              <motion.h1 variants={itemVariants}>Nama dan bilangan tetamu</motion.h1>
              <motion.label className={styles.field} htmlFor="rsvp-name" variants={itemVariants}>Nama penuh
                <input id="rsvp-name" value={form.name} onChange={(event) => update("name", event.target.value)} autoComplete="name" placeholder="Nama anda" aria-describedby={error ? "rsvp-error" : undefined} />
              </motion.label>
              <motion.label className={styles.field} htmlFor="rsvp-pax" variants={itemVariants}>Untuk berapa orang?
                <select id="rsvp-pax" value={form.pax} onChange={(event) => update("pax", Number(event.target.value))} aria-describedby={error ? "rsvp-error" : undefined}>
                  {Array.from({ length: 10 }, (_, index) => index + 1).map((pax) => <option key={pax} value={pax}>{pax} orang</option>)}
                </select>
              </motion.label>
            </motion.section>}

            {step === 2 && <motion.section key="contact" className={styles.step} variants={stepVariants} initial="initial" animate="animate" exit="exit">
              <motion.h1 variants={itemVariants}>Nombor untuk dihubungi</motion.h1>
              <motion.label className={styles.field} htmlFor="rsvp-phone" variants={itemVariants}>Nombor WhatsApp
                <input id="rsvp-phone" value={form.phone} onChange={(event) => update("phone", event.target.value)} inputMode="tel" autoComplete="tel" placeholder="Contoh: 012 345 6789" aria-describedby={error ? "rsvp-error" : undefined} />
              </motion.label>
              <motion.p className={styles.helper} variants={itemVariants}>Untuk makluman ringkas tentang majlis.</motion.p>
            </motion.section>}

            {step === 3 && <motion.section key="message" className={styles.step} variants={stepVariants} initial="initial" animate="animate" exit="exit">
              <motion.h1 variants={itemVariants}>Ucapan buat pengantin</motion.h1>
              <motion.p className={styles.helper} variants={itemVariants}>Pilihan sahaja.</motion.p>
              <motion.label className={styles.field} htmlFor="rsvp-message" variants={itemVariants}>Ucapan
                <textarea id="rsvp-message" value={form.message} onChange={(event) => update("message", event.target.value)} placeholder="Tulis ucapan anda di sini" rows={5} maxLength={500} />
              </motion.label>
              <motion.div className={styles.summary} variants={itemVariants}><span>{form.name || "Tetamu"}</span><span>{form.pax} orang</span></motion.div>
            </motion.section>}
          </AnimatePresence>

          <AnimatePresence>
            {error && <motion.p className={styles.error} id="rsvp-error" role="alert" variants={itemVariants} initial="initial" animate="animate" exit="exit">{error}</motion.p>}
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div key={"actions-" + step} className={styles.actions} variants={stepVariants} initial="initial" animate="animate" exit="exit">
              {step > 1 ? <motion.button className={styles.secondaryButton} type="button" onClick={() => { setError(""); setStep((current) => (current - 1) as Step); }} variants={itemVariants}>Kembali</motion.button> : <motion.span variants={itemVariants} />}
              <motion.button className={styles.primaryButton} type="submit" disabled={state === "sending"} variants={itemVariants}>{step === 3 ? (state === "sending" ? "Menghantar..." : "Hantar RSVP") : "Seterusnya"}</motion.button>
            </motion.div>
          </AnimatePresence>
        </form>
      </>}
    </motion.section>
  </motion.main>;
}
