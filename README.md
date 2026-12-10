# Portofolio Astro + Tailwind – Astuti Nur Aprilia

## Menjalankan (Node.js 20+)
    npm install
    npm run dev        # http://localhost:4321
    npm run build      # hasil di dist/, siap diunggah ke Netlify/Vercel/Cloudflare Pages/GitHub Pages

## Mengubah isi
Semua teks dan daftar gambar ada di src/data/portfolio.ts. Gambar ada di public/img/.
Setiap item di `proyek`, `pengalaman`, dan `organisasi` otomatis punya halaman detail
(/proyek/<slug>/, /pengalaman/<slug>/, /organisasi/<slug>/). Untuk menambah proyek:
salin satu blok di `proyek`, ganti `slug`, teks, dan `galeri` (tambahkan file gambar di public/img/).

## Peta file
- src/data/portfolio.ts – seluruh isi
- src/pages/index.astro – halaman utama
- src/pages/[type]/[slug].astro – halaman detail (galeri dengan zoom, hasil, item berikutnya)
- src/layouts/Layout.astro – navigasi, footer, tema gelap, skrip umum
- src/components – Section, Row, ProjectCard
- src/styles/global.css – warna dan font tema (ubah variabel :root dan .dark)

## Bukti sertifikat
Taruh file (jpg/png/webp/pdf) di public/sertifikat/, lalu isi `bukti: '/sertifikat/nama-file.jpg'` pada item
`sertifikasi` di src/data/portfolio.ts. Baris sertifikat itu otomatis bisa diklik dan membuka bukti di jendela
pop-up (gambar atau PDF), lengkap dengan tombol Unduh.

## CV
File CV ada di public/cv/CV_Astuti_Nur_Aprilia.pdf. Untuk memperbarui CV, ganti file itu dengan nama yang sama.

## Upload ke GitHub dan online lewat GitHub Pages
1. Buat repository baru di GitHub bernama `USERNAME.github.io` (ganti USERNAME dengan nama akun GitHub kamu).
   Nama ini penting agar alamat situs menjadi https://USERNAME.github.io tanpa tambahan folder.
2. Jalankan sekali `npm install` di folder ini (membuat package-lock.json), lalu:
       git init
       git add .
       git commit -m "Portofolio pertama"
       git branch -M main
       git remote add origin https://github.com/USERNAME/USERNAME.github.io.git
       git push -u origin main
3. Di GitHub: Settings > Pages > Build and deployment > Source: pilih "GitHub Actions".
4. Setiap kali kamu push ke branch main, situs otomatis dibangun dan diperbarui.
