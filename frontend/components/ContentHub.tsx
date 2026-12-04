"use client";
import { useState } from "react";
import { D, Q } from "@/lib/content";
import KnowledgeBoard from "./KnowledgeBoard";

const TABS = [...Object.keys(D), "Test", "Knowledge Sharing"];

function Quiz() {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  if (i >= Q.length) {
    return (
      <div className="item">
        <h4>Skor: {score}/{Q.length}</h4>
        <p>{score >= 5 ? "Anda sedia untuk gig pertama!" : "Ulang modul Training dan cuba lagi."}</p>
        <button className="btn" style={{ marginTop: 10 }} onClick={() => { setI(0); setScore(0); setPicked(null); }}>
          Cuba semula
        </button>
      </div>
    );
  }
  const [question, options, correct, why] = Q[i];
  return (
    <>
      <div className="item"><p>Soalan {i + 1}/{Q.length}</p><h4>{question}</h4></div>
      {options.map((o, j) => (
        <div className="item" key={j}>
          <button
            className="btn"
            style={{ width: "100%", textAlign: "left" }}
            disabled={picked !== null}
            onClick={() => { setPicked(j); if (j === correct) setScore((s) => s + 1); }}
          >
            {o}
          </button>
        </div>
      ))}
      {picked !== null && (
        <>
          <p>{picked === correct ? "Betul! " : "Kurang tepat. "}{why}</p>
          <button className="btn" onClick={() => { setI(i + 1); setPicked(null); }}>Seterusnya</button>
        </>
      )}
    </>
  );
}

export default function ContentHub() {
  const [tab, setTab] = useState(TABS[0]);
  return (
    <>
      <div className="tabs" role="tablist">
        {TABS.map((t) => (
          <button key={t} role="tab" aria-selected={t === tab} className={t === tab ? "on" : ""} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      <div>
        {tab === "Test" ? <Quiz /> : tab === "Knowledge Sharing" ? <KnowledgeBoard /> :
          D[tab].map(([t, d]) => (
            <div className="item" key={t}><h4>{t}</h4><p>{d}</p></div>
          ))}
      </div>
    </>
  );
}
