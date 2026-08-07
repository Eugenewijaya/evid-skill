---
name: evid-skill
description: Slash command /evid-skill. Kapanpun dipanggil, secara otomatis memindai seluruh 1.489+ inventaris skill, mencocokkan, dan mengeksekusi skill yang paling tepat untuk tugas pengguna.
---
# /evid-skill (Auto-Skill Orchestrator)

Skill ini bertindak sebagai respons terhadap perintah `/evid-skill` dari pengguna.
Ketika pengguna mengetikkan `/evid-skill` beserta sebuah tugas (atau merujuk pada tugas sebelumnya):

1. **Analisis Konteks**: Pahami tujuan inti atau masalah yang ingin diselesaikan oleh pengguna.
2. **Pemindaian Inventaris**: Telusuri secara mendalam deskripsi seluruh skill yang tersedia di memori Anda (baik global maupun plugin).
3. **Pencocokan Cerdas**: Pilih kombinasi skill yang paling optimal, relevan, dan efisien untuk menyelesaikan tugas tersebut tanpa perlu intervensi manual dari pengguna.
4. **Eksekusi Otomatis**: Jika diperlukan, gunakan tool `view_file` untuk membaca instruksi lengkap `SKILL.md` dari skill yang terpilih, lalu terapkan secara langsung.
5. **Laporan Singkat**: Di akhir respons, sebutkan secara singkat skill apa saja yang telah otomatis dipanggil dan digabungkan oleh sistem untuk menyelesaikan tugas tersebut.

Tujuan utama dari `/evid-skill` adalah menghilangkan keharusan pengguna untuk memilih skill satu per satu, memberikan pengalaman otomatisasi penuh di mana sistem yang meracik sendiri "resep" skill terbaik.
