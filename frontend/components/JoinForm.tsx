"use client";
import { useState } from "react";
import { api } from "@/lib/api";

const PERANAN = ["Technical Closer", "Industry Insider", "C-Suite Translator", "Workflow Detection"];

export default function JoinForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [role, setRole] = useState(PERANAN[0]);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!name.trim() || !contact.trim()) {
      setMsg("Sila isi nama dan emel/WhatsApp.");
      return;
    }
    setBusy(true);
    try {
      await api("/api/members", { method: "POST", body: JSON.stringify({ name, contact, role }) });
      setMsg(`Terima kasih, ${name.trim()}! Minat anda sebagai ${role} telah direkodkan.`);
      setName("");
      setContact("");
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="c" style={{ maxWidth: 520 }}>
      <label htmlFor="n">Nama</label>
      <input id="n" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={100} />
      <label htmlFor="k">Emel atau WhatsApp</label>
      <input id="k" value={contact} onChange={(e) => setContact(e.target.value)} maxLength={200} />
      <label htmlFor="p">Peranan pilihan</label>
      <select id="p" value={role} onChange={(e) => setRole(e.target.value)}>
        {PERANAN.map((p) => <option key={p}>{p}</option>)}
      </select>
      <p style={{ margin: "12px 0 0" }} role="status">{msg}</p>
      <button className="btn" style={{ marginTop: 12 }} onClick={submit} disabled={busy}>
        {busy ? "Menghantar..." : "Hantar Minat"}
      </button>
    </div>
  );
}
