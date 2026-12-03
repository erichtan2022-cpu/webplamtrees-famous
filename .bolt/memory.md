# Project memory

## Product intent & audience

- Situs web sekolah (berbahasa Indonesia, bilingual dengan versi Inggris) yang menyajikan halaman **Program** berisi jenjang pendidikan; audiens: orang tua calon siswa.
- Program mencakup jenjang usia 6–12 tahun (Sekolah Dasar / Elementary) dengan kurikulum Montessori (Cosmic Education: matematika lanjut, sains, geografi, sejarah, proyek riset mandiri).
- Deskripsi program dapat berasal dari data tersimpan (pengelola situs), bukan hanya hardcode di halaman — perubahan teks perlu diterapkan di sumber konten sekaligus.

## Brand personality & voice

- Nada informatif, edukatif, dan mengacu pada otoritas Montessori (mis. mengutip Dr. Maria Montessori untuk dasar pedagogis).
- Konten dwibahasa: perubahan teks Indonesia disertai padanan bahasa Inggris.

## Visual design & UX direction

- Halaman Program memakai struktur **tab per jenjang** (mis. tab "Sekolah Dasar Usia 6–12 tahun"), masing-masing dengan deskripsi teks.

## Decisions, constraints & rationale

- Deskripsi tab Sekolah Dasar diganti menjadi teks tentang **Mixed Age Group** (rentang usia 3 tahun belajar bersama, berdasarkan tahap perkembangan kedua Dr. Maria Montessori usia 6–12, dua jenjang) — diterapkan di sumber konten tersimpan agar konsisten saat halaman mengambil data dinamis.
- Saat mengedit konten, perhatikan **escaping apostrof** pada teks bahasa Inggris agar update tidak gagal.

## Open questions & assumptions

- Asumsi: "dua jenjang" dalam kalimat baru merujuk pembagian kelompok usia dalam Elementary (belum dikonfirmasi detailnya).
- Belum diketahui apakah tab jenjang lain perlu format/pembaruan serupa.