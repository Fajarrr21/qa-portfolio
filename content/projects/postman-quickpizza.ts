import type { Project } from '@/lib/types';

// Sumber: repo publik github.com/Fajarrr21/postman-quickpizza-api (commit
// 15 Nov 2026). Angka dari README, BUGS.md dan collection-nya (50 request,
// sekitar 150 assertion, 8 baris data register, 9 issue). Snippet disalin dari
// collection.
//
// REVIEW(fajar): string `id:` adalah terjemahan dari versi Inggris. Tidak ada
// angka yang diubah. Nama endpoint, nama tes, dan nama tool dibiarkan apa adanya.

export const postmanQuickpizza: Project = {
  slug: 'postman-quickpizza',
  title: 'API Testing with Postman: QuickPizza',
  subtitle: {
    en: 'Two Postman collections, run by Newman in CI, that turned up 9 API issues',
    id: 'Dua collection Postman, dijalankan Newman di CI, yang menemukan 9 masalah di API',
  },
  label: 'Personal project',
  tags: ['API'],
  featured: false,
  order: 6,
  techStack: ['Postman', 'Newman', 'newman-reporter-htmlextra', 'GitHub Actions', 'Docker', 'QuickPizza (Go)'],
  metrics: [
    { value: '50', label: { en: 'Requests', id: 'Request' } },
    { value: '~150', label: { en: 'Assertions', id: 'Assertion' } },
    { value: '9', label: { en: 'Issues found', id: 'Issue ditemukan' } },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/Fajarrr21/postman-quickpizza-api' },
    { label: 'Newman report', href: 'https://fajarrr21.github.io/postman-quickpizza-api/' },
  ],
  // REVIEW(fajar): overview disusun dari README dan BUGS.md di repo.
  overview: [
    {
      en: 'API tests for QuickPizza, the open-source demo app from Grafana that I also load tested with JMeter. It has users, token auth, a pizza recommendation endpoint and ratings CRUD. I wrote the tests as Postman collections and run them with Newman, locally and in GitHub Actions.',
      id: 'API test untuk QuickPizza, aplikasi demo open-source dari Grafana yang juga saya uji bebannya dengan JMeter. Aplikasinya punya user, auth berbasis token, endpoint rekomendasi pizza, dan CRUD rating. Test-nya saya tulis sebagai collection Postman dan saya jalankan dengan Newman, di lokal dan di GitHub Actions.',
    },
    {
      en: 'While writing them I read the Go source next to every failing check. That turned up 9 issues, from an auth fallback that accepts made-up tokens to a calorie limit that is never enforced. Each one is written up with steps and the line of code responsible.',
      id: 'Sambil menulisnya, saya membaca source code Go di sebelah setiap pengecekan yang gagal. Hasilnya 9 issue, dari fallback auth yang menerima token karangan sampai batas kalori yang tidak pernah ditegakkan. Setiap issue ditulis lengkap dengan langkah reproduksi dan baris kode penyebabnya.',
    },
    {
      en: 'The most serious one: any made-up token of 16 characters gets a 200 and is mapped to a shared "default" user, because Catalog.Authenticate falls back to user id 1. A client with a typo or an expired token gets no error and silently reads and writes an account anyone can read. Excluding every tool also crashes the recommendation handler with a 500, since it picks a random item from an empty list.',
      id: 'Yang paling serius: token karangan apa pun sepanjang 16 karakter mendapat 200 dan dipetakan ke user bersama bernama "default", karena Catalog.Authenticate jatuh ke user id 1. Client dengan token salah ketik atau kedaluwarsa tidak mendapat error, dan diam-diam membaca serta menulis ke akun yang bisa dibaca siapa pun. Mengecualikan semua tool juga membuat handler rekomendasi crash dengan 500, karena handler-nya mengambil item acak dari list kosong.',
    },
  ],
  objective: {
    en: 'Check that the QuickPizza API does what its contract says, including who is allowed to touch whose data, and document every place where it does not.',
    id: 'Memastikan API QuickPizza berperilaku sesuai kontraknya, termasuk siapa yang boleh mengakses data siapa, dan mendokumentasikan setiap tempat di mana API-nya tidak sesuai.',
  },
  scope: [
    {
      module: { en: 'Auth', id: 'Auth' },
      scenarios: [
        { en: 'Wrong password, unknown user, duplicate username', id: 'Password salah, user tidak dikenal, username duplikat' },
        { en: 'Missing, short and unknown tokens', id: 'Token kosong, terlalu pendek, dan tidak dikenal' },
      ],
    },
    {
      module: { en: 'Catalog', id: 'Katalog' },
      scenarios: [
        { en: 'JSON schema of doughs and toppings', id: 'JSON schema untuk dough dan topping' },
        { en: 'Tools are unique, unknown ingredient type', id: 'Daftar tool tidak duplikat, tipe bahan yang tidak dikenal' },
      ],
    },
    {
      module: { en: 'Recommendations', id: 'Rekomendasi' },
      scenarios: [
        {
          en: 'Vegetarian, excluded tool and custom name restrictions are respected',
          id: 'Restriksi vegetarian, tool yang dikecualikan, dan nama custom dipatuhi',
        },
        { en: 'Calorie math and impossible restrictions', id: 'Hitungan kalori dan restriksi yang mustahil dipenuhi' },
      ],
    },
    {
      module: { en: 'Ratings', id: 'Rating' },
      scenarios: [
        { en: 'Create, read, update (PUT and PATCH), delete', id: 'Create, read, update (PUT dan PATCH), delete' },
        { en: 'Star boundaries 0, 1, 5, 6 and 4.5', id: 'Batas bintang 0, 1, 5, 6, dan 4,5' },
        { en: "User B cannot read, change or delete A's rating", id: 'User B tidak bisa membaca, mengubah, atau menghapus rating milik A' },
      ],
    },
    {
      module: { en: 'Register (data-driven)', id: 'Register (data-driven)' },
      scenarios: [
        { en: '8 cases from a JSON file, one row per case', id: '8 kasus dari file JSON, satu baris satu kasus' },
        { en: 'Username at 32 characters and one over the limit', id: 'Username tepat 32 karakter dan satu karakter lewat batas' },
      ],
    },
  ],
  strategy: [
    {
      en: 'Setup registers two users with a timestamp in their names and stores their tokens as collection variables, so the collection can run any number of times against the same server.',
      id: 'Setup mendaftarkan dua user dengan timestamp di namanya dan menyimpan token-nya sebagai collection variable, jadi collection-nya bisa dijalankan berkali-kali ke server yang sama.',
    },
    {
      en: "Auth is set once at the collection level as user A. Requests that need no token, user B's token or an unknown token override it, so it is always clear who a request runs as.",
      id: 'Auth diatur sekali di level collection sebagai user A. Request yang tidak butuh token, butuh token user B, atau token yang tidak dikenal menimpanya, jadi selalu jelas sebuah request berjalan sebagai siapa.',
    },
    {
      en: "For access control, a refused request is not enough. After user B tries to read, change and delete A's rating, a final request checks that A's rating still has the same stars.",
      id: 'Untuk access control, request yang ditolak saja belum cukup. Setelah user B mencoba membaca, mengubah, dan menghapus rating milik A, satu request terakhir memastikan rating A masih punya jumlah bintang yang sama.',
    },
    {
      en: 'Known issues are pinned by tests tagged [QP-xx] that assert the current buggy behaviour. They pass today and fail once the bug is fixed, so the fix gets noticed instead of the issue being forgotten.',
      id: 'Issue yang sudah diketahui dikunci dengan test bertag [QP-xx] yang memeriksa perilaku bug saat ini. Test-nya lolos sekarang dan gagal begitu bug-nya diperbaiki, jadi perbaikannya ketahuan, bukan issue-nya terlupakan.',
    },
    {
      en: 'Every request also checks its response time against a budget from the environment (2000 ms by default).',
      id: 'Setiap request juga memeriksa response time terhadap batas dari environment (default 2000 ms).',
    },
  ],
  architecture: [
    {
      label: 'Postman collections',
      note: { en: 'main + data-driven register', id: 'utama + register data-driven' },
    },
    {
      label: 'Newman',
      note: { en: 'CLI runner', id: 'runner CLI' },
    },
    {
      label: 'QuickPizza',
      note: { en: 'Docker 0.15.30, pinned', id: 'Docker 0.15.30, versi dikunci' },
    },
    {
      label: 'htmlextra report',
      note: { en: 'one per collection', id: 'satu per collection' },
    },
    {
      label: 'GitHub Pages',
      note: { en: 'published by CI', id: 'dipublikasikan oleh CI' },
    },
  ],
  snippets: [
    {
      caption: {
        en: "After user B's attempts, A's rating is read again. A 403 on each attempt is not proof that nothing changed.",
        id: 'Setelah percobaan user B, rating A dibaca ulang. Status 403 di setiap percobaan belum membuktikan tidak ada yang berubah.',
      },
      lang: 'javascript',
      code: `// A's rating is unchanged after B's attempts
pm.test("status is 200", () => pm.response.to.have.status(200));
pm.test("still 4 stars", () => pm.expect(pm.response.json().stars).to.eql(4));`,
    },
    {
      caption: {
        en: 'A pinned issue: the test asserts the bug, so it fails the day the bug is fixed.',
        id: 'Issue yang dikunci: test-nya memeriksa bug-nya, jadi test ini gagal di hari bug-nya diperbaiki.',
      },
      lang: 'javascript',
      code: `// Check an unknown token that has the right length
pm.test("[QP-01] unknown token is accepted (expected 401)", () =>
  pm.response.to.have.status(200));
pm.test("[QP-01] and is mapped to the shared default user", () =>
  pm.expect(pm.response.json().username).to.eql("default"));`,
    },
    {
      caption: {
        en: 'Register cases live in a JSON file. <unique:32> becomes a fresh 32-character username on every run.',
        id: 'Kasus register disimpan di file JSON. <unique:32> menjadi username baru sepanjang 32 karakter di setiap run.',
      },
      lang: 'json',
      code: `{ "case": "username at the 32-character limit", "username": "<unique:32>",
  "password": "Pizza#Lover2026", "status": 201 },
{ "case": "username one over the limit (33)", "username": "<unique:33>",
  "password": "Pizza#Lover2026", "status": 400, "error": "username field is too long" },
{ "case": "one-character password", "username": "<unique:12>",
  "password": "a", "status": 201, "issue": "QP-06" }`,
    },
  ],
  results: [
    { value: '50', label: { en: 'Requests in the main collection', id: 'Request di collection utama' } },
    { value: '~150', label: { en: 'Assertions', id: 'Assertion' } },
    {
      value: '9',
      label: { en: 'Issues documented', id: 'Issue terdokumentasi' },
      note: { en: '1 high, 4 medium, 4 low', id: '1 high, 4 medium, 4 low' },
    },
    { value: '8', label: { en: 'Data-driven register cases', id: 'Kasus register data-driven' } },
  ],
};
