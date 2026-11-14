import type { Project } from '@/lib/types';

// Sumber: repo publik github.com/Fajarrr21/playwright-practicesoftware.
// Angka dari run lokal (70/70 lolos, 2 worker) dan run CI 14 Nov 2026
// (63 lolos, 1 flaky, 6 di-skip karena Cloudflare). Snippet disalin dari repo.
//
// REVIEW(fajar): string `id:` adalah terjemahan dari versi Inggris. Kode di
// dalam snippet sengaja tidak diterjemahkan.

export const playwrightToolshop: Project = {
  slug: 'playwright-toolshop',
  title: 'Playwright UI, API and Accessibility Suite',
  subtitle: {
    en: 'TypeScript tests across three browsers, with bugs found along the way',
    id: 'Test TypeScript di tiga browser, dengan bug yang ditemukan di jalan',
  },
  label: 'Personal project',
  tags: ['Automation', 'API'],
  featured: false,
  order: 4,
  techStack: [
    'Playwright',
    'TypeScript',
    'axe-core',
    'Page Object Model',
    'GitHub Actions',
    'GitHub Pages',
  ],
  metrics: [
    { value: '42', label: { en: 'Test cases', id: 'Test case' } },
    { value: '3', label: { en: 'Browsers', id: 'Browser' } },
    { value: '4', label: { en: 'Bugs reported', id: 'Bug dilaporkan' } },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/Fajarrr21/playwright-practicesoftware' },
    { label: 'Live Report', href: 'https://fajarrr21.github.io/playwright-practicesoftware/' },
  ],
  // REVIEW(fajar): overview disusun dari README dan BUGS.md di repo.
  overview: [
    {
      en: 'A Playwright suite for the Practice Software Testing Toolshop, a demo hardware store with an Angular frontend and a REST API. It tests the API directly, runs the UI flows on Chromium, Firefox and WebKit, and scans pages for accessibility problems with axe-core.',
      id: 'Suite Playwright untuk Practice Software Testing Toolshop, toko perkakas demo dengan frontend Angular dan REST API. Suite ini menguji API secara langsung, menjalankan alur UI di Chromium, Firefox, dan WebKit, lalu memindai halaman untuk masalah aksesibilitas dengan axe-core.',
    },
    {
      en: 'Writing the tests turned up one API bug and three accessibility defects. The API accepts email addresses like "a@b" at registration because only the frontend checks the format. Each finding is written up with steps and a suggested fix, and each one stays covered by a test.',
      id: 'Saat menulis test, saya menemukan satu bug API dan tiga cacat aksesibilitas. API menerima alamat email seperti "a@b" saat registrasi karena format email hanya dicek di frontend. Setiap temuan ditulis lengkap dengan langkah reproduksi dan saran perbaikan, dan masing-masing tetap dijaga oleh test.',
    },
    {
      en: 'The accessibility scan found a password toggle with no accessible name, so screen readers announce only "button". It also found a language button whose name does not match its visible text, and two lists with children that are not list items.',
      id: 'Scan aksesibilitas menemukan tombol tampilkan password yang tidak punya nama, sehingga screen reader hanya menyebut "button". Scan itu juga menemukan tombol bahasa yang namanya tidak sesuai dengan teks yang tampil, serta dua list yang isinya bukan item list.',
    },
  ],
  objective: {
    en: 'Build a suite that stays reliable on a public server other people use at the same time: no shared accounts, no fixed waits, and no false failures from things outside the app.',
    id: 'Membangun suite yang tetap andal di server publik yang dipakai orang lain pada saat yang sama: tanpa akun bersama, tanpa jeda waktu tetap, dan tanpa kegagalan palsu dari hal di luar aplikasi.',
  },
  scope: [
    {
      module: { en: 'Products API', id: 'API Produk' },
      scenarios: [
        {
          en: 'Pagination math, response contract and sort order',
          id: 'Perhitungan pagination, kontrak response, dan urutan sort',
        },
        {
          en: 'Search, unknown ids (404) and the category tree',
          id: 'Pencarian, id yang tidak dikenal (404), dan pohon kategori',
        },
      ],
    },
    {
      module: { en: 'Users and carts API', id: 'API User dan Keranjang' },
      scenarios: [
        {
          en: 'Register (201, 409, 422), login and /users/me with and without a token',
          id: 'Register (201, 409, 422), login, dan /users/me dengan dan tanpa token',
        },
        {
          en: 'Malformed emails are accepted (BUG-01, kept as test.fail)',
          id: 'Email yang formatnya salah diterima (BUG-01, dijaga dengan test.fail)',
        },
        {
          en: 'Create a cart, add the same product twice, remove an item',
          id: 'Membuat keranjang, menambah produk yang sama dua kali, menghapus item',
        },
      ],
    },
    {
      module: { en: 'UI on three browsers', id: 'UI di tiga browser' },
      scenarios: [
        {
          en: 'Login, wrong password, form validation, sign out',
          id: 'Login, password salah, validasi form, sign out',
        },
        {
          en: 'Search and sort by price and name, compared with the API',
          id: 'Pencarian dan sort berdasarkan harga dan nama, dibandingkan dengan API',
        },
        {
          en: 'Cart totals, and a full checkout checked against /invoices',
          id: 'Total keranjang, dan checkout penuh yang dicocokkan dengan /invoices',
        },
      ],
    },
    {
      module: { en: 'Accessibility', id: 'Aksesibilitas' },
      scenarios: [
        {
          en: 'axe-core WCAG 2.1 AA scan on home, login, register and contact',
          id: 'Scan axe-core WCAG 2.1 AA di halaman home, login, register, dan contact',
        },
      ],
    },
  ],
  strategy: [
    {
      en: 'Every test registers its own user through the API. The shared demo accounts kept getting locked by other people.',
      id: 'Setiap test mendaftarkan user-nya sendiri lewat API. Akun demo bersama sering terkunci oleh orang lain.',
    },
    {
      en: 'Most UI tests skip the login form: the API token goes into localStorage before the app loads.',
      id: 'Sebagian besar test UI melewati form login: token dari API dimasukkan ke localStorage sebelum aplikasi dimuat.',
    },
    {
      en: 'No waitForTimeout anywhere. Tests wait for the network response they need, including the HTTP QUERY requests the app uses for filters.',
      id: 'Tidak ada waitForTimeout sama sekali. Test menunggu response jaringan yang dibutuhkan, termasuk request HTTP QUERY yang dipakai aplikasi untuk filter.',
    },
    {
      en: 'Known bugs stay in the suite. A fix turns the test.fail red, and a new accessibility violation fails right away because known issues match on both rule and element.',
      id: 'Bug yang sudah diketahui tetap ada di suite. Kalau bug-nya diperbaiki, test.fail berubah merah, dan pelanggaran aksesibilitas baru langsung gagal karena masalah yang sudah diketahui dicocokkan berdasarkan rule dan elemen.',
    },
    {
      en: 'CI runs 3 shards in parallel, merges the reports and publishes them to GitHub Pages every night.',
      id: 'CI menjalankan 3 shard paralel, menggabungkan report-nya, lalu menerbitkannya ke GitHub Pages setiap malam.',
    },
  ],
  architecture: [
    {
      label: { en: 'Spec files', id: 'File spec' },
      note: { en: 'api, ui, a11y projects', id: 'project api, ui, a11y' },
    },
    {
      label: { en: 'Fixtures', id: 'Fixture' },
      note: { en: 'fresh user, token login', id: 'user baru, login via token' },
    },
    {
      label: 'Page Objects',
      note: { en: 'home, product, login, checkout', id: 'home, product, login, checkout' },
    },
    {
      label: 'Toolshop',
      note: { en: 'Angular UI and REST API', id: 'UI Angular dan REST API' },
    },
    {
      label: 'GitHub Actions',
      note: { en: '3 shards, merged report on Pages', id: '3 shard, report gabungan di Pages' },
    },
  ],
  snippets: [
    {
      caption: {
        en: 'The user fixture registers a new account through the API and logs it in, so tests never share state.',
        id: 'Fixture user mendaftarkan akun baru lewat API lalu login, jadi test tidak pernah berbagi state.',
      },
      lang: 'ts',
      code: `user: async ({ api }, use) => {
  const data = newUser();
  const reg = await api.post('/users/register', { data });
  expect(reg.status(), await reg.text()).toBe(201);
  const login = await api.post('/users/login', { data: { email: data.email, password: data.password } });
  expect(login.status(), await login.text()).toBe(200);
  await use({ ...data, id: (await reg.json()).id, token: (await login.json()).access_token });
},`,
    },
    {
      caption: {
        en: 'The checkout test compares what the browser showed with what the backend stored.',
        id: 'Test checkout membandingkan apa yang tampil di browser dengan apa yang disimpan backend.',
      },
      lang: 'ts',
      code: `const invoiceNumber = await checkout.placeOrder('cash-on-delivery');

const res = await api.get('/invoices', { headers: { Authorization: \`Bearer \${user.token}\` } });
const { data } = await res.json();
expect(data[0]).toMatchObject({ invoice_number: invoiceNumber, status: 'AWAITING_FULFILLMENT' });
expect(Number(data[0].total)).toBeCloseTo(uiTotal, 2);`,
    },
    {
      caption: {
        en: 'BUG-01 stays in the suite as an expected failure until the API starts validating emails.',
        id: 'BUG-01 tetap ada di suite sebagai kegagalan yang diharapkan sampai API mulai memvalidasi email.',
      },
      lang: 'ts',
      code: `for (const email of ['not-an-email', 'a@b', 'x@@example.com']) {
  test(\`register rejects invalid email "\${email}"\`, async ({ api }) => {
    test.fail(true, 'BUG-01: API accepts malformed emails (201). Only the UI validates the format.');
    const res = await api.post('/users/register', { data: { ...newUser(), email: \`\${Date.now()}\${email}\` } });
    expect(res.status()).toBe(422);
  });
}`,
    },
  ],
  measurementIntegrity: {
    en: 'The first CI runs failed on every test that opened /account. The screenshots showed Cloudflare\'s "Verify you are human" page, not the app: the site treats GitHub\'s runners as bots. Getting around that check would mean defeating someone else\'s bot protection, so I didn\'t. Instead, the page fixture watches for the challenge with addLocatorHandler, and a test that fails while it is on screen is marked as skipped. I checked this with a fake challenge page: that test was skipped, and a real failure on a normal page still failed. On my laptop, where Cloudflare doesn\'t step in, all 70 runs pass.',
    id: 'Run CI pertama gagal di semua test yang membuka /account. Screenshot-nya menunjukkan halaman "Verify you are human" dari Cloudflare, bukan aplikasinya: situs ini menganggap runner GitHub sebagai bot. Melewati pengecekan itu berarti membobol proteksi bot milik orang lain, jadi tidak saya lakukan. Sebagai gantinya, fixture page memantau halaman verifikasi itu dengan addLocatorHandler, dan test yang gagal saat halaman itu tampil ditandai skipped. Cara ini saya uji dengan halaman verifikasi palsu: test-nya ter-skip, sedangkan kegagalan sungguhan di halaman normal tetap gagal. Di laptop, tempat Cloudflare tidak ikut campur, ke-70 run lolos.',
  },
  results: [
    {
      value: '70/70',
      label: { en: 'Runs passing locally', id: 'Run lolos di lokal' },
      note: { en: '42 tests, UI on 3 browsers', id: '42 test, UI di 3 browser' },
    },
    {
      value: '0',
      label: { en: 'Failures on CI', id: 'Gagal di CI' },
      note: { en: '6 skipped by Cloudflare, 1 flaky', id: '6 di-skip karena Cloudflare, 1 flaky' },
    },
    { value: '1', label: { en: 'API bug', id: 'Bug API' } },
    { value: '3', label: { en: 'Accessibility defects', id: 'Cacat aksesibilitas' } },
  ],
  evidence: [
    {
      src: '/evidence/playwright-report.png',
      width: 2880,
      height: 1800,
      alt: {
        en: 'Playwright HTML report from CI: 63 passed, 0 failed, 1 flaky, 6 skipped',
        id: 'Report HTML Playwright dari CI: 63 lolos, 0 gagal, 1 flaky, 6 di-skip',
      },
      caption: {
        en: 'The merged CI report on GitHub Pages. The flaky entry is the full checkout on Chromium, which passed on retry. The trace is attached, so a retry can be inspected instead of ignored.',
        id: 'Report CI gabungan di GitHub Pages. Entri flaky adalah checkout penuh di Chromium yang lolos saat retry. Trace-nya ikut terlampir, jadi retry bisa diperiksa, bukan diabaikan.',
      },
    },
  ],
};
