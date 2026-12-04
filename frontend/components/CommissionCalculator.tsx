"use client";
import { useState } from "react";

const ROLES: [string, number][] = [
  ["Technical Closer", 35],
  ["Industry Insider", 20],
  ["C-Suite Translator", 20],
  ["Workflow Detection", 15],
  ["Dana Komuniti", 10],
];

const rm = (n: number) => "RM " + Math.round(n).toLocaleString("en-MY");

export default function CommissionCalculator() {
  const [deal, setDeal] = useState(50000);
  const [rate, setRate] = useState(15);
  const pool = (deal * rate) / 100;

  return (
    <div className="g">
      <div className="c">
        <label htmlFor="v">Nilai deal (RM): <b>{rm(deal)}</b></label>
        <input id="v" type="range" min={5000} max={500000} step={5000} value={deal} onChange={(e) => setDeal(+e.target.value)} />
        <label htmlFor="r">Kadar komisen pasukan: <b>{rate}%</b></label>
        <input id="r" type="range" min={5} max={30} step={1} value={rate} onChange={(e) => setRate(+e.target.value)} />
        <p style={{ marginTop: 12 }}>Jumlah kumpulan komisen</p>
        <div className="big">{rm(pool)}</div>
      </div>
      <div className="c">
        {ROLES.map(([name, pct]) => (
          <div className="row" key={name}>
            <span>{name} ({pct}%)</span>
            <b>{rm((pool * pct) / 100)}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
