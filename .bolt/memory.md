# Project memory

## Product intent & audience

- Situs web sekolah berbahasa Indonesia (bilingual ID/EN dengan toggle per halaman); audiens: orang tua calon siswa.
- Menyajikan halaman **Program** (jenjang pendidikan, termasuk Sekolah Dasar usia 6–12 dengan kurikulum Montessori / Cosmic Education) — deskripsi program berasal dari data tersimpan (pengelola situs), bukan hardcode; perubahan teks diterapkan di sumber konten.
- Memiliki **landing page SEO** terpisah untuk menangkap pencarian lokal: `/montessori-bsd`, `/tk-montessori-serpong`, `/preschool-jelupang`.
- Landing page memakai form **Free Experience Day** yang mengarah ke WhatsApp sebagai kanal konversi.

## Brand personality & voice

- Nada informatif, edukatif, mengacu pada otoritas Montessori (mis. mengutip Dr. Maria Montessori untuk dasar pedagogis).
- Konten dwibahasa: perubahan teks Indonesia disertai padanan bahasa Inggris.

## Visual design & UX direction

- Halaman Program memakai struktur **tab per jenjang** (mis. tab "Sekolah Dasar Usia 6–12 tahun").
- Landing page SEO punya pola komponen bersama: toggle bahasa ID/EN, FAQ accordion, form Free Experience Day (→ WhatsApp), CTA mobile sticky, testimoni, footer.
- Landing page ditautkan dari menu "Program Kami" dan footer utama.

## Decisions, constraints & rationale

- Deskripsi tab Sekolah Dasar diganti menjadi teks **Mixed Age Group** (rentang usia 3 tahun belajar bersama, berdasarkan tahap perkembangan usia 6–12 menurut Dr. Maria Montessori) — diterapkan di sumber konten tersimpan agar konsisten dengan pengambilan data dinamis.
- Saat mengedit konten, perhatikan **escaping apostrof** pada teks bahasa Inggris agar update tidak gagal.
- Sitemap diperbarui setiap kali menambah halaman SEO baru; build ulang dilakukan untuk memvalidasi.
- Lint masih memiliki dua error lama pada halaman Admission dan BlogPost (pre-existing, bukan dari fitur landing page).

## Open questions & assumptions

- Asumsi: "dua jenjang" dalam kalimat Mixed Age Group merujuk pembagian kelompok usia dalam Elementary (belum dikonfirmasi).
- Belum diketahui apakah tab jenjang lain perlu format/pembaruan serupa.
- Error lint lama pada Admission & BlogPost belum diperbaiki — perlu klarifikasi apakah masuk scope.