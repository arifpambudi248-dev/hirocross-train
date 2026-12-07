# Penyegaran Beranda HIROCROSS

## Tujuan
Perbarui halaman depan publik dan beranda setelah masuk agar produk mencerminkan fitur latihan dan pengukuran terbaru, tanpa mengubah alur data.

## Yang dibangun
- Halaman depan: ganti klaim/metrik contoh yang sudah tidak relevan dengan pengenalan fitur nyata: program dan periodisasi, pemetaan otot, VBT melalui HP, pengukuran VJ/CMJ kamera atau sensor, tes fisik, readiness, serta pemantauan pelatih.
- Beranda pengguna: tampilkan pintasan yang jelas ke fitur terkini. Atlet mendapat akses cepat ke program, VBT dan lompatan, muscle map, tes, readiness, dan laporan; pelatih mendapat akses ke roster, detail atlet, dan dashboard VBT.
- Pertahankan metrik dan grafik beranda yang sudah memakai data nyata, gaya HIROCROSS merah-gelap, serta tata letak yang nyaman di ponsel.

## Teknis
Hanya perubahan presentasi pada `Landing.tsx` dan `Index.tsx`, memakai komponen/tokens yang sudah ada. Tidak ada perubahan backend atau aturan akses. Verifikasi build dan tampilan halaman pada ukuran desktop serta ponsel.
