"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { collection, deleteDoc, doc, onSnapshot, orderBy, query } from "firebase/firestore";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { ADMIN_EMAIL, auth, db } from "@/lib/firebase";

type Rsvp = { id: string; guest_name: string; phone: string; attendance: "hadir"; pax: number; message: string; created_at?: { toDate: () => Date } };
const cleanPhone = (phone: string) => phone.replace(/\D/g, "").replace(/^0/, "60");

export function AdminDashboard() {
  const [ready, setReady] = useState(false); const [signedIn, setSignedIn] = useState(false);
  const [username, setUsername] = useState(""); const [password, setPassword] = useState(""); const [notice, setNotice] = useState("");
  const [rsvps, setRsvps] = useState<Rsvp[]>([]); const [queryText, setQueryText] = useState(""); const [filter, setFilter] = useState("semua");
  const [live, setLive] = useState(false);

  useEffect(() => onAuthStateChanged(auth, (user) => { setSignedIn(user?.email === ADMIN_EMAIL); setReady(true); }), []);
  useEffect(() => {
    if (!signedIn) { setLive(false); return; }
    const unsubscribe = onSnapshot(query(collection(db, "rsvps"), orderBy("created_at", "desc")), (snapshot) => {
      setRsvps(snapshot.docs.map((entry) => ({ id: entry.id, ...entry.data() }) as Rsvp));
      setLive(true); setNotice("");
    }, (error) => { setLive(false); setNotice(error.message); });
    return unsubscribe;
  }, [signedIn]);

  const login = async (event: FormEvent) => {
    event.preventDefault();
    if (username.trim().toLowerCase() !== "hakim") { setNotice("Nama pengguna tidak sah."); return; }
    setNotice("Memasuki akaun...");
    try { await signInWithEmailAndPassword(auth, ADMIN_EMAIL, password); setNotice(""); }
    catch { setNotice("Nama pengguna atau kata laluan tidak sah."); }
  };
  const logout = async () => { await signOut(auth); setLive(false); setRsvps([]); };
  const remove = async (item: Rsvp) => {
    if (!window.confirm(`Padam RSVP ${item.guest_name}?`)) return;
    try { await deleteDoc(doc(db, "rsvps", item.id)); }
    catch { setNotice("RSVP tidak dapat dipadam."); }
  };
  const filtered = useMemo(() => rsvps.filter((item) => (filter === "semua" || item.attendance === filter) && `${item.guest_name} ${item.phone}`.toLowerCase().includes(queryText.toLowerCase())), [filter, queryText, rsvps]);
  const hadir = rsvps.filter((item) => item.attendance === "hadir"); const totalPax = hadir.reduce((sum, item) => sum + item.pax, 0);
  const download = () => {
    const lines = [["Nama", "Telefon", "Status", "Pax", "Ucapan", "Masa"], ...rsvps.map((item) => [item.guest_name, item.phone, "Hadir", String(item.pax), item.message || "", item.created_at ? item.created_at.toDate().toLocaleString("ms-MY") : "—"])]
      .map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + lines], { type: "text/csv;charset=utf-8" })); const anchor = document.createElement("a"); anchor.href = url; anchor.download = "rsvp-hakim-hana.csv"; anchor.click(); URL.revokeObjectURL(url);
  };

  if (!ready) return <main className="admin-shell"><p>Memuatkan...</p></main>;
  if (!signedIn) return <main className="admin-shell"><form className="admin-card login" onSubmit={login}><p className="admin-kicker">PENGURUS MAJLIS</p><h1>RSVP Admin</h1><p>Log masuk untuk melihat kehadiran tetamu.</p><label>Nama pengguna<input required value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" /></label><label>Kata laluan<input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></label>{notice && <p className="admin-notice">{notice}</p>}<button type="submit">Log masuk</button></form></main>;
  return <main className="admin-shell dashboard"><header className="admin-header"><div><p className="admin-kicker">PENGURUS MAJLIS</p><h1>Hakim <span>&amp;</span> Hana</h1><p className={`admin-live ${live ? "is-live" : ""}`} aria-live="polite"><i aria-hidden="true" />{live ? "Kemas kini langsung aktif" : "Menyambung kemas kini langsung..."}</p></div><button className="logout" onClick={logout}>Log keluar</button></header><section className="stats"><article><span>JUMLAH RSVP</span><strong>{rsvps.length}</strong></article><article><span>AKAN HADIR</span><strong>{hadir.length}</strong></article><article><span>ANGGARAN PAX</span><strong>{totalPax}</strong></article></section><section className="guest-list"><div className="list-head"><div><h2>Senarai tetamu</h2><p>Kemas kini secara langsung daripada borang RSVP.</p></div><button onClick={download}>Muat turun CSV</button></div><div className="tools"><input placeholder="Cari nama atau telefon..." value={queryText} onChange={(e) => setQueryText(e.target.value)} /><select value={filter} onChange={(e) => setFilter(e.target.value)}><option value="semua">Semua status</option><option value="hadir">Hadir</option></select></div>{notice && <p className="admin-notice">{notice}</p>}<div className="table-wrap"><table><thead><tr><th>Tetamu</th><th>Status</th><th>Pax</th><th>Ucapan</th><th>WhatsApp</th><th></th></tr></thead><tbody>{filtered.map((item) => <tr key={item.id}><td><strong>{item.guest_name}</strong><small>{item.phone}</small></td><td><span className="status hadir">Hadir</span></td><td>{item.pax}</td><td>{item.message || "—"}</td><td><a className="wa" target="_blank" rel="noreferrer" href={`https://wa.me/${cleanPhone(item.phone)}?text=${encodeURIComponent(`Assalamualaikum ${item.guest_name}, terima kasih atas RSVP anda untuk majlis Walimatulurus Hakim dan Hana.`)}`}>WhatsApp ↗</a></td><td><button className="logout" onClick={() => void remove(item)}>Padam</button></td></tr>)}{filtered.length === 0 && <tr><td colSpan={6} className="empty">Tiada RSVP ditemui.</td></tr>}</tbody></table></div></section></main>;
}
