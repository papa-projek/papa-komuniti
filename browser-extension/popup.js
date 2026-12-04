const API = "http://127.0.0.1:8000";
const DAY = 24 * 60 * 60 * 1000;

const $ = (id) => document.getElementById(id);
const state = { visits: [], summary: null, connected: false };

function localDateKey(timestamp) {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

async function loadVisits() {
  const since = Date.now() - 30 * DAY;
  const historyItems = await chrome.history.search({ text: "", startTime: since, maxResults: 10000 });
  const allVisits = [];
  const batchSize = 8;
  for (let i = 0; i < historyItems.length; i += batchSize) {
    const batch = await Promise.all(historyItems.slice(i, i + batchSize).map(async (item) => {
      if (!item.url || !/^https?:/i.test(item.url)) return [];
      try {
        const visits = await chrome.history.getVisits({ url: item.url });
        return visits
          .filter((visit) => visit.visitTime >= since)
          .map((visit) => ({ url: item.url, time: visit.visitTime }));
      } catch {
        return [];
      }
    }));
    allVisits.push(...batch.flat());
  }
  state.visits = allVisits;

  const uniquePages = new Set();
  const domains = new Map();
  const daily = new Map();
  for (const visit of allVisits) {
    uniquePages.add(visit.url);
    const host = new URL(visit.url).hostname.replace(/^www\./, "");
    domains.set(host, (domains.get(host) || 0) + 1);
    const date = localDateKey(visit.time);
    daily.set(date, (daily.get(date) || 0) + 1);
  }
  state.summary = {
    totalVisits: allVisits.length,
    uniquePages: uniquePages.size,
    domains: [...domains.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12),
    daily: [...daily.entries()].sort((a, b) => a[0].localeCompare(b[0])),
  };
  renderStats();
}

function renderStats() {
  const summary = state.summary;
  $("totals").textContent = `${summary.totalVisits} lawatan · ${summary.uniquePages} halaman unik`;
  $("empty").hidden = summary.uniquePages !== 0;
  $("domains").replaceChildren(...summary.domains.map(([domain, count]) => {
    const li = document.createElement("li");
    li.textContent = `${domain} · ${count} lawatan`;
    return li;
  }));
  $("generate").disabled = !summary.totalVisits || !state.connected;
}

async function checkConnection() {
  $("connection").classList.remove("error");
  try {
    const response = await fetch(`${API}/api/health`);
    if (!response.ok) throw new Error();
    const health = await response.json();
    if (!health.ai_enabled) throw new Error("AI belum diaktifkan pada backend.");
    state.connected = true;
    $("connection").textContent = `Sambungan aktif · Model Papa (${health.ai_provider})`;
    $("connect").hidden = true;
    $("generate").disabled = !state.summary || !state.summary.totalVisits;
  } catch (error) {
    state.connected = false;
    $("connection").textContent = error.message || "Backend Papa tidak dapat dicapai. Hidupkan backend dan model AI.";
    $("connection").classList.add("error");
    $("connect").hidden = false;
    $("generate").disabled = true;
  }
}

async function generateReport() {
  if (!state.summary || !state.summary.totalVisits) return;
  const button = $("generate");
  button.disabled = true;
  button.textContent = "Menjana laporan…";
  $("report").hidden = false;
  $("report-text").textContent = "Model Papa sedang menganalisis statistik setempat…";

  const reportData = {
    tempoh: "30 hari terakhir",
    jumlah_lawatan: state.summary.totalVisits,
    halaman_unik: state.summary.uniquePages,
    lawatan_mengikut_domain: state.summary.domains.map(([domain, count]) => ({ domain, lawatan: count })),
    lawatan_harian: state.summary.daily,
  };
  try {
    const response = await fetch(`${API}/api/agents/run`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ agent: "visits", input: JSON.stringify(reportData) }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.detail || "Laporan tidak dapat dijana.");
    $("report-text").textContent = result.output;
  } catch (error) {
    $("report-text").textContent = error.message || "Laporan tidak dapat dijana. Cuba lagi sebentar.";
  } finally {
    button.textContent = "Jana laporan";
    button.disabled = !state.summary.totalVisits || !state.connected;
  }
}

$("close").addEventListener("click", () => window.close());
$("connect").addEventListener("click", checkConnection);
$("generate").addEventListener("click", generateReport);
loadVisits().catch(() => {
  $("totals").textContent = "Sejarah pelayaran tidak dapat dibaca.";
  $("empty").hidden = false;
  $("empty").textContent = "Semak kebenaran History untuk sambungan Papa.";
});
checkConnection();
