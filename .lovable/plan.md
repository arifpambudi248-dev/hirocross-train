# Tampilan Mobile HIROCROSS

## Tujuan
Membuat seluruh halaman utama HIROCROSS nyaman digunakan di layar iPhone dan Android kecil maupun besar, tanpa menghilangkan fungsi yang tersedia.

## Yang akan diperbaiki
- Navigasi dan area aman perangkat: menu bawah, notch/home indicator, header, serta ruang gulir halaman.
- Tata letak tiap halaman: kolom, kartu, grafik, kalender, tabel, formulir, dialog, dan tombol agar tidak terpotong atau memaksa layar melebar.
- Tabel lebar disajikan sebagai kartu pada layar kecil bila sesuai, atau memiliki area gulir yang jelas.
- Uji ukuran layar umum dari 320 px hingga ponsel lebar, mencakup halaman beranda, program, VBT/lompatan, tes fisik, dan dashboard pelatih.

## Pendekatan teknis
Audit komponen bersama dan semua halaman yang dapat diakses melalui menu; perbaiki pola global terlebih dahulu, lalu titik halaman yang tidak responsif. Pertahankan navigasi bawah untuk layar di bawah 640 px, tema HIROCROSS, serta perilaku desktop. Verifikasi tata letak dengan pratinjau browser pada beberapa lebar ponsel dan periksa log build/runtime.
