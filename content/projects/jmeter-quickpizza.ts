import type { Project } from '@/lib/types';

// Sumber: repo publik github.com/Fajarrr21/jmeter-quickpizza-performance.
// Semua angka dari RESULTS.md (run final 12 Nov 2026, server baru, browser
// dan IDE ditutup). Snippet disalin dari repo.
//
// REVIEW(fajar): string `id:` adalah terjemahan dari versi Inggris. Tidak ada
// angka yang diubah. Nama request dan nama tool dibiarkan apa adanya.

export const jmeterQuickpizza: Project = {
  slug: 'jmeter-quickpizza',
  title: 'JMeter Performance Testing: QuickPizza',
  subtitle: {
    en: 'Finding the breaking point, then tracing it to the code',
    id: 'Mencari titik patah, lalu menelusurinya sampai ke kode',
  },
  label: 'Personal project',
  tags: ['Performance'],
  featured: false,
  order: 5,
  techStack: ['Apache JMeter 5.6', 'Python', 'Bash', 'GitHub Actions', 'QuickPizza (Go)'],
  metrics: [
    { value: '75', label: { en: 'Users before the SLA breaks', id: 'User sebelum SLA jebol' } },
    { value: '9', label: { en: 'Internal calls per request', id: 'Panggilan internal per request' } },
    { value: '5', label: { en: 'Load profiles', id: 'Profil beban' } },
  ],
  links: [{ label: 'GitHub', href: 'https://github.com/Fajarrr21/jmeter-quickpizza-performance' }],
  // REVIEW(fajar): overview disusun dari README dan RESULTS.md di repo.
  overview: [
    {
      en: 'Performance tests for QuickPizza, an open-source demo app from Grafana built for practicing load testing. I ran it locally from source and wrote one JMeter test plan that follows a realistic customer: log in, get a pizza recommendation, rate it, look at past ratings and browse the menu.',
      id: 'Performance test untuk QuickPizza, aplikasi demo open-source dari Grafana yang dibuat untuk latihan load testing. Aplikasinya saya jalankan lokal dari source, lalu saya tulis satu test plan JMeter yang mengikuti pelanggan yang realistis: login, minta rekomendasi pizza, memberi rating, melihat rating sebelumnya, dan melihat menu.',
    },
    {
      en: 'The same plan runs five profiles (smoke, load, stress, spike and soak) through properties, and a small Python script turns the results into a pass or fail against an SLA. The stress run found where the app breaks, and reading the source showed why.',
      id: 'Test plan yang sama menjalankan lima profil (smoke, load, stress, spike, dan soak) lewat property, dan script Python kecil mengubah hasilnya menjadi lolos atau gagal terhadap SLA. Stress test menemukan titik di mana aplikasinya patah, dan membaca source code-nya menjelaskan kenapa.',
    },
  ],
  objective: {
    en: 'Find how many concurrent users one QuickPizza instance can serve within the SLA, and explain what limits it.',
    id: 'Mencari berapa banyak user bersamaan yang bisa dilayani satu instance QuickPizza tanpa melanggar SLA, dan menjelaskan apa yang membatasinya.',
  },
  scope: [
    {
      module: { en: 'User journey', id: 'Alur pengguna' },
      scenarios: [
        { en: 'Log in once and reuse the token', id: 'Login sekali lalu pakai ulang token-nya' },
        {
          en: 'Get a recommendation and extract the pizza id',
          id: 'Minta rekomendasi lalu ambil pizza id dari response',
        },
        {
          en: 'Rate that pizza, only when a pizza id came back',
          id: 'Memberi rating pizza itu, hanya kalau pizza id-nya ada',
        },
        {
          en: 'View past ratings (30% of iterations), browse doughs',
          id: 'Melihat rating sebelumnya (30% iterasi), melihat daftar dough',
        },
      ],
    },
    {
      module: { en: 'Load profiles', id: 'Profil beban' },
      scenarios: [
        { en: 'Smoke: 5 users for 30 s, runs in CI on every push', id: 'Smoke: 5 user selama 30 detik, jalan di CI setiap push' },
        { en: 'Load: 20 users for 3 minutes', id: 'Load: 20 user selama 3 menit' },
        {
          en: 'Stress: 10 up to 100 users in 60 s steps, stops at the first SLA breach',
          id: 'Stress: 10 sampai 100 user dalam tahap 60 detik, berhenti di pelanggaran SLA pertama',
        },
        { en: 'Spike: 300 users in 5 s. Soak: 30 users for 15 minutes', id: 'Spike: 300 user dalam 5 detik. Soak: 30 user selama 15 menit' },
      ],
    },
  ],
  strategy: [
    {
      en: 'SLA per request: p95 under 800 ms for login, 500 ms for a recommendation, 300 ms for everything else, and under 1% errors.',
      id: 'SLA per request: p95 di bawah 800 ms untuk login, 500 ms untuk rekomendasi, 300 ms untuk sisanya, dan error di bawah 1%.',
    },
    {
      en: 'Users come from a CSV and are registered in a setUp thread group, so the measured load never includes sign-up.',
      id: 'User diambil dari CSV dan didaftarkan di setUp thread group, jadi beban yang diukur tidak pernah termasuk proses daftar.',
    },
    {
      en: 'Token and pizza id are correlated with JSON extractors. An If Controller skips the rating when there is no pizza id, so one failure is not counted twice.',
      id: 'Token dan pizza id dikorelasikan dengan JSON extractor. If Controller melewati rating kalau pizza id tidak ada, supaya satu kegagalan tidak terhitung dua kali.',
    },
    {
      en: 'Gaussian think time of about 500 ms between requests, so the load looks like people rather than a loop.',
      id: 'Think time Gaussian sekitar 500 ms di antara request, supaya bebannya menyerupai manusia, bukan loop.',
    },
    {
      en: 'The SLA script has its own small test, and CI puts the SLA table in the job summary.',
      id: 'Script SLA punya test kecilnya sendiri, dan CI menaruh tabel SLA di ringkasan job.',
    },
  ],
  measurementIntegrity: {
    en: 'My first stress runs failed at only 10 users, and the numbers would not repeat: 556 ms on one run, 1450 ms on the next. The CPU turned out to be at 100% before the test even started, because a browser and an IDE were open. With nothing else running, I timed a single client: a recommendation took 270 ms at the median and up to 4.4 s, while a plain menu read took 3 ms. Those early numbers were measuring my laptop, not the app, so I threw them away, closed everything and ran the tests again on a fresh server.',
    id: 'Stress test pertama saya gagal di 10 user saja, dan angkanya tidak konsisten: 556 ms di satu run, 1450 ms di run berikutnya. Ternyata CPU sudah 100% sebelum test dimulai, karena browser dan IDE sedang terbuka. Tanpa aplikasi lain, saya ukur satu client saja: rekomendasi butuh 270 ms di median dan sampai 4,4 detik, sementara membaca menu cuma 3 ms. Angka awal itu mengukur laptop saya, bukan aplikasinya, jadi saya buang, saya tutup semuanya, lalu test saya ulang di server yang baru dinyalakan.',
  },
  architecture: [
    {
      label: 'JMeter',
      note: { en: 'non-GUI, property driven', id: 'non-GUI, diatur lewat property' },
    },
    {
      label: 'QuickPizza',
      note: { en: 'Go, localhost:3333', id: 'Go, localhost:3333' },
    },
    {
      label: 'results.jtl',
      note: { en: 'raw samples', id: 'sampel mentah' },
    },
    {
      label: 'sla_check.py',
      note: { en: 'p95 and error budget, exit 1 on breach', id: 'budget p95 dan error, exit 1 kalau dilanggar' },
    },
    {
      label: 'GitHub Actions',
      note: { en: 'smoke run, dashboard artifact', id: 'run smoke, artifact dashboard' },
    },
  ],
  snippets: [
    {
      caption: {
        en: 'The stress profile steps the load up and stops at the first step that breaks the SLA.',
        id: 'Profil stress menaikkan beban bertahap dan berhenti di tahap pertama yang melanggar SLA.',
      },
      lang: 'bash',
      code: `for users in 10 20 30 40 50 75 100; do
  if ! run "stress-$users" -Jthreads="$users" -Jrampup=20 -Jduration=60 "$@"; then
    echo ">>> SLA first broken at $users concurrent users"
    exit 1
  fi
done`,
    },
    {
      caption: {
        en: 'The SLA check compares each request with its own p95 budget and the error limit.',
        id: 'Pengecekan SLA membandingkan setiap request dengan budget p95-nya sendiri dan batas error.',
      },
      lang: 'python',
      code: `P95_MS = {
    "01 Login": 800,  # password hashing makes login intentionally slower
    "02 Get recommendation": 500,
}
DEFAULT_P95_MS = 300
MAX_ERROR_RATE = 1.0  # percent, per request and overall

def breaches(stats):
    out = []
    for s in stats:
        if s["p95"] > s["p95_budget"]:
            out.append(f'{s["label"]}: p95 {s["p95"]} ms > {s["p95_budget"]} ms')
        if s["error_pct"] > MAX_ERROR_RATE:
            out.append(f'{s["label"]}: errors {s["error_pct"]:.2f}% > {MAX_ERROR_RATE}%')
    return out`,
    },
  ],
  results: [
    {
      value: '75',
      label: { en: 'Users within the SLA', id: 'User dalam batas SLA' },
      note: { en: 'recommendation p95 159 ms', id: 'p95 rekomendasi 159 ms' },
    },
    {
      value: '124 → 56',
      label: { en: 'req/s at 100 users', id: 'req/s di 100 user' },
      note: { en: 'throughput halved', id: 'throughput turun setengah' },
    },
    {
      value: '26%',
      label: { en: 'Recommendation errors at 100 users', id: 'Error rekomendasi di 100 user' },
    },
    {
      value: { en: '5,800+', id: '5.800+' },
      label: { en: 'Requests in the load test', id: 'Request di load test' },
      note: { en: '20 users, 0 errors', id: '20 user, 0 error' },
    },
  ],
  evidence: [
    {
      src: '/evidence/jmeter-dashboard.png',
      width: 2880,
      height: 1800,
      alt: {
        en: 'JMeter HTML dashboard for the 100-user stress step: 10.13% of requests failed, recommendation has the lowest Apdex at 0.495',
        id: 'Dashboard HTML JMeter untuk tahap stress 100 user: 10,13% request gagal, rekomendasi punya Apdex terendah yaitu 0,495',
      },
      caption: {
        en: 'The 100-user step, where the SLA broke. Get recommendation has the worst Apdex by far. Its cause is in AddRecommendations: every request makes 9 sequential HTTP calls back into the same server for data that never changes, with no cache. Caching that data and running the remaining calls in parallel are the first two fixes I suggested.',
        id: 'Tahap 100 user, tempat SLA jebol. Get recommendation punya Apdex paling buruk. Penyebabnya ada di AddRecommendations: setiap request membuat 9 panggilan HTTP berurutan ke server yang sama untuk data yang tidak pernah berubah, tanpa cache. Meng-cache data itu dan menjalankan sisa panggilannya secara paralel adalah dua perbaikan pertama yang saya sarankan.',
      },
    },
  ],
};
