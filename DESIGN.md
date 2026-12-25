# DESIGN.md

Arah visual portfolio ini. Dibaca sebelum mengubah tampilan apa pun. Disetujui Fajar 25 Des 2026 (lihat anti-slop/design-plan-001-2026-12-25.md).

## Design Read

Portfolio QA Engineer untuk recruiter dan hiring manager teknis, gaya bahasa visual laporan pengujian (test report).

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

- ENERGY 2: punya karakter, tapi pembacanya memindai cepat.
- RHYTHM 2: bentuk section mengikuti isinya (log, daftar, tabel), bukan grid kartu yang sama.
- MOTION 1: hover dan transisi warna saja.

## Motif identitas

Bahasa laporan test: ID dan status (`BUG-0002`, `Critical`, `TC-TRF003`), metrik, dan label field ditulis dalam font mono. Bukti kerja asli tampil di depan (log temuan di hero). Bagian naratif case study ditata seperti formulir laporan: label field di kiri, isi di kanan.

## Keputusan dan alasannya

| Keputusan | Alasan |
|---|---|
| Accent navy #1f3864 (gelap: #93b4f0) | Sama dengan CV, jadi situs dan CV terasa satu identitas. |
| Warna severity sebagai satu-satunya warna tambahan | Sudah punya arti (tingkat bug), jadi warna tidak dipakai sebagai hiasan. |
| Netral stone | Hangat sedikit, tidak sedingin abu-abu biru default. |
| IBM Plex Sans untuk teks | Dirancang untuk dokumentasi teknis, lebih berkarakter dari Inter, tetap mudah dibaca. |
| IBM Plex Mono untuk ID, metrik, label field | Angka sejajar dan nuansa log. Tidak dipakai untuk judul besar. |
| Radius 6px (tombol), 2px (panel data), 10px (blok kode) | Radius berbeda menandai jenis elemen: aksi, data, kode. |
| Label section mono huruf biasa, bukan UPPERCASE berjarak | Mengikuti motif label field laporan, bukan gaya eyebrow template. |
| Panah hanya untuk link keluar situs (↗) | Panah memberi tahu tab baru. Link internal tidak butuh panah. |
| Ikon hanya bila fungsional (GitHub, LinkedIn, Mail, Download, menu, tema, gembok) | Ikon dekoratif tidak menambah informasi. |
| Satu kartu project besar, sisanya grid | Urutan `order` menentukan prioritas, ukuran mencerminkannya. |
| Light default + toggle gelap | Tidak ada alasan brand untuk gelap paksa. Pilihan pengunjung. |
| Blur hanya di navbar | Supaya teks di bawahnya tidak bertabrakan saat scroll. Satu elemen saja. |
