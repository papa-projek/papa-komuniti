import AgentDemo from "@/components/AgentDemo";
import CommissionCalculator from "@/components/CommissionCalculator";
import ContentHub from "@/components/ContentHub";
import JoinForm from "@/components/JoinForm";

const ROLES = [
  ["🎯 Technical Closer", "Pegang demo teknikal, jawab soalan sukar dan tutup deal.", "Sesuai: jurutera, solution architect"],
  ["🏭 Industry Insider", "Faham selok-belok industri, pembeli dan isu sebenar di lapangan.", "Sesuai: veteran kilang, logistik, kewangan"],
  ["🧭 C-Suite Translator", "Terjemah teknikal kepada bahasa ROI, risiko dan strategi untuk CEO/CFO.", "Sesuai: pengurus, perunding, PM"],
  ["🔍 Workflow Detection", "Kesan proses manual, bottleneck dan peluang automasi dalam syarikat klien.", "Sesuai: analyst, process engineer"],
];

const FLOW = ["🛰️ Scout Agent", "🧪 Qualifier Agent", "🧩 Role-Matcher Agent", "📝 Proposal Agent", "💰 Commission Agent"];

const AGENTS = [
  ["Scout", "Pantau isyarat peluang: tender, hiring automasi, aduan proses."],
  ["Qualifier", "Skor bajet, kuasa membuat keputusan dan kesesuaian."],
  ["Role-Matcher", "Padankan ahli komuniti kepada 4 peranan mengikut kepakaran."],
  ["Proposal", "Draf cadangan, ringkasan eksekutif dan peta aliran kerja."],
  ["Commission", "Rekod sumbangan dan kira pecahan komisen telus."],
];

export default function Home() {
  return (
    <div className="w">
      <header>
        <span className="tag">Komuniti Papa-Project</span>
        <h1>Dapatkan gig bernilai tinggi. Menang sebagai satu pasukan.</h1>
        <p>
          Komuniti untuk profesional yang mahu ambil job gig B2B dan kongsi komisen secara adil. Ejen AI berbilang
          (multi-agent) mengesan peluang, memadankan peranan dan menjejak komisen pasukan.
        </p>
        <a className="btn" href="#sertai">Sertai Komuniti</a>
      </header>

      <section id="peranan">
        <h2>4 Peranan Gig</h2>
        <p>Setiap deal digerakkan oleh pasukan kecil. Pilih peranan anda.</p>
        <div className="g">
          {ROLES.map(([t, d, s]) => (
            <div className="c" key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
              <b>{s}</b>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Enjin Multi-Agent AI</h2>
        <p>Aliran kerja ejen yang menyokong pasukan anda dari peluang hingga bayaran.</p>
        <div className="flow">
          {FLOW.map((f, i) => (
            <span key={f} style={{ display: "contents" }}>
              <span>{f}</span>
              {i < FLOW.length - 1 && <i>→</i>}
            </span>
          ))}
        </div>
        <div className="g" style={{ marginTop: 14 }}>
          {AGENTS.map(([t, d]) => (
            <div className="c" key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="komisen">
        <h2>Kalkulator Komisen Pasukan</h2>
        <p>Contoh pecahan lalai. Boleh dilaras mengikut persetujuan pasukan.</p>
        <CommissionCalculator />
      </section>

      <section id="kandungan">
        <h2>Story, Reel, Post, Training &amp; Perkongsian Ilmu</h2>
        <p>Pusat kandungan komuniti: bina kehadiran, latih pasukan dan kongsi pengalaman multi-agent.</p>
        <ContentHub />
      </section>

      <section id="ai">
        <h2>Ejen AI (Cloud)</h2>
        <p>Cuba ejen terus di laman ini. Pilih ejen, masukkan situasi dan dapatkan hasil segera.</p>
        <AgentDemo />
      </section>

      <section id="sertai">
        <h2>Sertai Komuniti</h2>
        <JoinForm />
      </section>

      <footer>
        © Papa-Project Komuniti. Kadar dan pecahan komisen adalah contoh dan tertakluk kepada perjanjian bertulis antara
        ahli pasukan.
      </footer>
    </div>
  );
}
