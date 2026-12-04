# Sambungan Laporan Lawatan Papa

Sambungan Chromium Manifest V3 untuk Chrome dan Edge. Ia meminta kebenaran `history` supaya pengguna boleh melihat statistik 30 hari daripada sejarah pelayar.

## Pasang secara setempat

1. Jalankan backend Papa dan Ollama.
2. Buka `chrome://extensions` (Chrome) atau `edge://extensions` (Edge).
3. Hidupkan **Developer mode**.
4. Pilih **Load unpacked** dan pilih folder `browser-extension`.
5. Semak dan luluskan kebenaran sejarah yang diminta oleh pelayar.
6. Buka sambungan Papa dari ikon sambungan.

Sambungan mengira lawatan dan halaman unik dalam pelayar. Ia hanya menghantar jumlah lawatan, jumlah halaman unik, bilangan lawatan mengikut domain, dan jumlah harian ke API Papa pada `127.0.0.1:8000` apabila laporan diminta. URL penuh tidak dihantar. Tukar provider AI kepada Ollama untuk memastikan kandungan laporan kekal pada mesin ini.
