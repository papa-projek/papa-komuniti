"use client";
import { useState } from "react";
import { api } from "@/lib/api";

const AGENTS: [string, string][] = [
  ["scout", "Scout: cari isyarat peluang"],
  ["qualifier", "Qualifier: skor peluang"],
  ["proposal", "Proposal: draf cadangan"],
  ["translator", "C-Suite Translator: terjemah untuk CEO"],
  ["workflow", "Workflow Detection: kesan bottleneck"],
];

export default function AgentDemo() {
  const [agent, setAgent] = useState("scout");
  const [input, setInput] = useState("");
  const [out, setOut] = useState("");
  const [busy, setBusy] = useState(false);

  async function run() {
    if (input.trim().length < 10) {
      setOut("Sila huraikan situasi dengan sekurang-kurangnya 10 aksara.");
      return;
    }
    setBusy(true);
    setOut("Ejen sedang berfikir...");
    try {
      const r = await api<{ output: string }>("/api/agents/run", {
        method: "POST",
        body: JSON.stringify({ agent, input }),
      });
      setOut(r.output);
    } catch (e) {
      setOut((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="c" style={{ maxWidth: 620 }}>
      <label htmlFor="aia">Ejen</label>
      <select id="aia" value={agent} onChange={(e) => setAgent(e.target.value)}>
        {AGENTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      <label htmlFor="aiq">Situasi atau input</label>
      <textarea
        id="aiq"
        className="ta"
        value={input}
        maxLength={2000}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Contoh: Kilang pembungkusan, 120 pekerja, laporan stok masih disalin manual ke Excel."
      />
      <button className="btn" style={{ marginTop: 12 }} onClick={run} disabled={busy}>Jalankan Ejen</button>
      <div style={{ whiteSpace: "pre-wrap", marginTop: 14, fontSize: 15 }} aria-live="polite">{out}</div>
    </div>
  );
}
