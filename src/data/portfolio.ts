// Semua isi portofolio ada di file ini. Ubah teks/gambar di sini, seluruh halaman (termasuk halaman detail) ikut berubah.
// Gambar disimpan di public/img/.
export const p = {
  nama: 'Astuti Nur Aprilia',
  email: 'astutinurapriliaa@gmail.com',
  telepon: '+62 821-1397-8037',
  wa: '6282113978037',
  domisili: 'Subang, Jawa Barat',
  peran: ['Admin Control Material', 'Web Developer', 'Data & Pelaporan Stok', 'Lulusan Teknik Informatika'],
  ringkasan:
    'Lulusan Teknik Informatika dengan 4 tahun pengalaman di industri manufaktur, dari operator produksi hingga admin control material. Terbiasa memantau stok, menyusun laporan, dan mengolah data dengan Excel untuk mendukung kelancaran produksi.',
  tentang:
    'Saya lulusan S1 Teknik Informatika Universitas Teknologi Bandung dengan IPK 3,79. Selama 4 tahun di PT Piranti Teknik Indonesia, saya terbiasa memantau stok, mengelola keluar-masuk barang, dan menyusun laporan operasional dengan Microsoft Excel. Saya bekerja dengan teliti dan bertanggung jawab, serta terbuka untuk belajar dan berkembang bersama tim.',
  statistik: [['4 tahun', 'di industri manufaktur'], ['3,79', 'IPK S1 Teknik Informatika'], ['2', 'proyek sistem stok'], ['94', 'skor Kuliah Kerja']],
  keahlian: ['Inventory Management & Control', 'Microsoft Excel', 'Laravel', 'Web Developer', 'Stock Opname', 'BOM', 'FIFO'],

  kemampuan: [
    { judul: 'Pengendalian material & stok', isi: 'Mencatat dan memantau keluar-masuk material serta menjaga akurasi stok melalui Stock Opname (STO).', tag: ['Inventory Management & Control', 'Material Control', 'Monitoring stok', 'Stock Opname'], href: '/proyek/monitoring-in-out-material/', teks: 'Lihat proyek Excel' },
    { judul: 'Data & pelaporan', isi: 'Merekap data di Microsoft Excel dan menyusun laporan operasional serta stok secara rutin, akurat, dan mudah dipahami.', tag: ['Microsoft Excel', 'Rekapitulasi data', 'Pelaporan operasional', 'Laporan stok'], href: '/pengalaman/admin-control-material/', teks: 'Lihat pengalaman kerja' },
    { judul: 'Pengembangan web', isi: 'Membangun aplikasi web monitoring material, dari implementasi sampai pengujian Alpha dan Beta.', tag: ['PHP', 'Laravel', 'Eloquent ORM', 'MySQL', 'XAMPP', 'Visual Studio Code'], href: '/proyek/sistem-monitoring-fifo/', teks: 'Lihat proyek skripsi' },
    { judul: 'Alur produksi manufaktur', isi: 'Memahami proses produksi langsung dari lantai produksi: standar kualitas, target harian, serta keselamatan dan kesehatan kerja (K3).', tag: ['Produksi', 'Standar kualitas', 'Target harian', 'K3'], href: '/pengalaman/operator-produksi/', teks: 'Lihat pengalaman kerja' },
    { judul: 'Kepemimpinan & kerja sama tim', isi: 'Memimpin divisi dan berkoordinasi dengan anggota maupun divisi lain agar hasil selesai tepat waktu.', tag: ['Kepemimpinan', 'Koordinasi lintas tim', 'Media sosial', 'Konten visual'], href: '/organisasi/ketua-media-kreatif/', teks: 'Lihat pengalaman organisasi' },
  ],

  pengalaman: [
    {
      slug: 'admin-control-material', label: 'Pengalaman kerja', judul: 'Admin Control Material',
      meta: 'PT Piranti Teknik Indonesia · Juni 2025 – September 2026',
      isi: 'Mengelola keluar-masuk stok barang agar tetap terpantau, serta menyusun laporan operasional dan stok secara rutin dan akurat.',
      bagian: [
        { judul: 'Tanggung jawab', butir: ['Mencatat dan memantau keluar-masuk material', 'Menjaga akurasi stok melalui Stock Opname (STO)', 'Merekap data di Microsoft Excel dan menyusun laporan operasional serta stok secara rutin'] },
        { judul: 'Hasil kerja', butir: ['Sistem rekap in-out material berbasis Excel yang terintegrasi dengan BOM', 'Laporan stok yang akurat dan mudah dipahami'] },
      ],
      tag: ['Inventory Control', 'Stock Opname', 'Microsoft Excel', 'Pelaporan'],
      galeri: [{ src: '/img/admin.webp', ket: 'Tim di PT Piranti Teknik Indonesia' }],
      terkait: { href: '/proyek/monitoring-in-out-material/', teks: 'Lihat proyek: Monitoring in out material' },
    },
    {
      slug: 'operator-produksi', label: 'Pengalaman kerja', judul: 'Operator Produksi',
      meta: 'PT Piranti Teknik Indonesia · September 2022 – Juni 2025',
      isi: 'Memproduksi barang sesuai standar kualitas perusahaan dan mencapai target harian, dengan selalu mengutamakan keselamatan dan kesehatan kerja.',
      bagian: [
        { judul: 'Tanggung jawab', butir: ['Memproduksi barang sesuai standar kualitas perusahaan', 'Mencapai target produksi harian yang ditetapkan', 'Mengutamakan keselamatan dan kesehatan kerja (K3)'] },
        { judul: 'Yang saya pelajari', butir: ['Alur proses produksi dari dekat', 'Kebutuhan material di lini produksi, bekal penting saat beralih ke control material'] },
      ],
      tag: ['Produksi', 'Standar kualitas', 'K3'],
      galeri: [{ src: '/img/operator.webp', ket: 'Tim produksi PT Piranti Teknik Indonesia' }],
    },
  ],

  proyek: [
    {
      slug: 'sistem-monitoring-fifo', tipe: 'web', label: 'Proyek skripsi',
      judul: 'Sistem monitoring keluar masuk material (FIFO)',
      meta: 'Skripsi S1 Teknik Informatika UTB · Studi kasus PT Piranti Teknik Indonesia · Metode RAD',
      isi: 'Aplikasi web untuk memantau keluar masuk material di lini produksi, menggantikan formulir kertas (BPB), dengan E-Kanban, algoritma FIFO, dan rekonsiliasi Stock Opname.',
      tag: ['Aplikasi web', 'PHP', 'Laravel', 'MySQL', 'RAD', 'FIFO', 'E-Kanban', 'Rekonsiliasi STO'],
      bagian: [
        { judul: 'Latar belakang', butir: ['Permintaan material di lini produksi dicatat dengan formulir kertas BPB (Bukti Permintaan Barang)', 'Aplikasi ini mendigitalkannya agar kesalahan manusia dan penarikan material melebihi rencana (over-pulling) bisa dicegah sejak pengajuan'] },
        { judul: 'Metode & teknologi', butir: ['Metode Rapid Application Development (RAD): prototipe antarmuka diperlihatkan berkala kepada Admin dan Leader Produksi, dan masukan mereka langsung diterapkan', 'Dilanjutkan pengujian Alpha dan Beta untuk menilai kelayakan operasional dan menemukan bug', 'PHP dengan Eloquent ORM (Laravel), basis data MySQL lewat phpMyAdmin, XAMPP sebagai web server, Visual Studio Code, Windows 11'] },
        { judul: 'Perencanaan (PPC)', butir: ['Generate MPP menghitung kuota rencana produksi tiap Work Periode; angkanya menjadi batas (limit) penarikan material pada E-Kanban', 'Kalender Kerja menetapkan hari kerja, weekend, dan hari libur agar sistem tidak membuka penarikan Kanban saat pabrik tidak beroperasi'] },
        { judul: 'E-Kanban', butir: ['Digitalisasi formulir BPB dengan smart validation: sisa stok gudang (WHS) tampil langsung saat material dipilih', 'Jika stok gudang kosong atau permintaan melebihi target MPP, kolom menjadi merah dan tombol Submit dinonaktifkan', 'Konfirmasi oleh petugas gudang otomatis mengurangi stok gudang dengan metode FIFO'] },
        { judul: 'Produksi & gudang', butir: ['RFG: saat produk jadi disimpan, konsumsi material dihitung otomatis dari BOM dan stok WIP berkurang secara real-time', 'Waste: pencatatan material cacat (NG/Scrap) dengan vendor dan deskripsi kerusakan agar stok tidak menggantung', 'Kurang packing: selisih saat pengemasan dicatat, dikonfirmasi gudang, lalu menjadi pengurang dalam perhitungan Mass Balance', 'Stok material warehouse beserta riwayat penerimaan dari vendor, serta pengembalian (return) dengan konfirmasi admin gudang'] },
        { judul: 'Data master & audit', butir: ['Master Komponen sebagai sumber data tunggal, dengan Part Number sebagai primary key untuk menolak kode ganda', 'Bill of Material (BOM) sebagai dasar perhitungan konsumsi material', 'Data Stok real-time dan Matriks Sirkulasi Harian (IN/OUT) untuk menelusuri pergerakan material saat audit', 'Stock Opname dengan Data Reconciliation: stok fisik disandingkan dengan jejak digital FIFO, deviasi dihitung otomatis, dan hasilnya disimpan sebagai draft sebelum diajukan ke pimpinan'] },
        { judul: 'Keamanan', butir: ['Login dengan hak akses berdasarkan peran (PPC, Admin Gudang, Produksi)', 'Manajemen pengguna (CRUD) dan pemulihan kata sandi'] },
        { judul: 'Hasil', butir: ['Pengajuan material tervalidasi sejak awal sehingga human error dan over-pulling dicegah', 'Material keluar dari gudang sesuai urutan masuk, sehingga tidak menumpuk menjadi dead stock', 'Rekonsiliasi data mempercepat dan meningkatkan akurasi Stock Opname (STO)'] },
      ],
      kode: {
        judul: 'Implementasi FIFO',
        penjelasan: 'FIFO dijalankan otomatis saat Admin Gudang memverifikasi penyerahan material ke lini produksi. Sistem memilih material yang masih ada di gudang (lokasi WHS dengan sisa fisik lebih dari nol), mengurutkannya dari tanggal masuk paling lama, lalu memotong stok berjenjang. Fungsi lockForUpdate() mengunci baris data selama transaksi agar tidak terjadi tabrakan data (race condition) ketika ada penarikan bersamaan.',
        isi: `// Algoritma FIFO
$whsStocks = Material::where('key_no', $partNo)
    ->where('lokasi', 'WHS')
    ->where('qty_aktual', '>', 0)
    ->orderBy('tgl_masuk', 'asc')
    ->lockForUpdate()
    ->get();`,
      },
      galeri: [
        { src: '/img/web-1.webp', ket: 'Validasi Aktual STO (cut-off periode): jejak digital FIFO, waste, log kurang packing, stok aktual, dan deviasi.' },
        { src: '/img/web-2.webp', ket: 'Rekonsiliasi Pergerakan Material (daily matrix): stok awal, IN, OUT, dan stok harian per part.' },
        { src: '/img/app-mpp.webp', ket: 'Generate MPP: pusat perencanaan yang menentukan kuota produksi per Work Periode.' },
        { src: '/img/app-kalender.webp', ket: 'Kalender Kerja: pengaturan hari kerja, weekend, dan hari libur.' },
        { src: '/img/app-kanban.webp', ket: 'E-Kanban: formulir permintaan material dengan validasi stok gudang secara langsung.' },
        { src: '/img/app-konfirmasi-kanban.webp', ket: 'Konfirmasi Kanban oleh petugas gudang; stok dikurangi otomatis dengan FIFO.' },
        { src: '/img/app-rfg.webp', ket: 'Pencatatan produk jadi (RFG) yang otomatis mengurangi stok WIP berdasarkan BOM.' },
        { src: '/img/app-waste.webp', ket: 'Laporan Waste: pengurangan stok akibat material cacat (NG/Scrap).' },
        { src: '/img/app-kurang-packing.webp', ket: 'Laporan Kurang Packing beserta status verifikasi gudang.' },
        { src: '/img/app-konfirmasi-kurang-packing.webp', ket: 'Approval Laporan Kurang Packing oleh bagian gudang.' },
        { src: '/img/app-stok-warehouse.webp', ket: 'Data Stok Material Gudang (WHS): saldo stok dan histori kedatangan.' },
        { src: '/img/app-tambah-stok.webp', ket: 'Catat Kedatangan Material dari Vendor, dasar penerapan FIFO.' },
        { src: '/img/app-return.webp', ket: 'Form Pengajuan Retur material dari produksi ke gudang.' },
        { src: '/img/app-approval-return.webp', ket: 'Approval Return Material oleh admin gudang.' },
        { src: '/img/app-data-stok.webp', ket: 'Data Stok Material Aktual (Live Dashboard).' },
        { src: '/img/app-master-komponen.webp', ket: 'Master Kamus Komponen: katalog resmi material sebagai sumber data tunggal.' },
        { src: '/img/app-tambah-komponen.webp', ket: 'Form daftar komponen baru dengan Part Number sebagai primary key.' },
        { src: '/img/app-bom.webp', ket: 'Bill of Material (BOM): struktur kebutuhan material setiap produk.' },
        { src: '/img/app-tambah-bom.webp', ket: 'Tambah data BOM baru.' },
        { src: '/img/app-login.webp', ket: 'Halaman login dengan hak akses berdasarkan peran.' },
      ],
    },
    {
      slug: 'monitoring-in-out-material', tipe: 'excel', label: 'Proyek kerja',
      judul: 'Monitoring in out material',
      meta: 'PT Piranti Teknik Indonesia · Microsoft Excel',
      isi: 'Sistem rekap in-out material di Microsoft Excel yang terintegrasi dengan Bill of Material (BOM).',
      tag: ['Microsoft Excel', 'BOM', 'Stock Opname', 'Deviasi stok'],
      bagian: [
        { judul: 'Cara kerja', butir: ['Rekap in-out material terhubung dengan Bill of Material (BOM)', 'Saldo stok dipantau terstruktur untuk fresh part, WIP, dan RFG', 'Data aktual dibandingkan dengan hasil Stock Opname (STO) per area'] },
        { judul: 'Hasil', butir: ['Deviasi stok dapat diketahui dengan jelas', 'Selisih stok bisa ditelusuri dan ditindaklanjuti lebih cepat'] },
      ],
      galeri: [
        { src: '/img/excel-1.webp', ket: 'Rekap mingguan: QTY, waste, dan balance per part dengan total IN/OUT.' },
        { src: '/img/excel-2.webp', ket: 'Break down per assy menurut BOM: fresh part, WIP, dan RFG.' },
        { src: '/img/excel-3.webp', ket: 'Lembar STO: IN, OUT RFG, waste, balance, dan deviasi terhadap STO aktual per area.' },
      ],
    },
  ],

  pendidikan: [
    { judul: 'S1 Teknik Informatika', meta: 'Universitas Teknologi Bandung · 2022 – 2026', isi: 'IPK 3,79.' },
    { judul: 'SMA Negeri 1 Pabuaran', meta: '2018 – 2021', isi: '' },
  ],

  organisasi: [
    {
      slug: 'ketua-media-kreatif', label: 'Pengalaman organisasi', judul: 'Ketua Divisi Media Kreatif',
      meta: 'HIMATIF UTB · 2024 – 2025',
      isi: 'Memimpin anggota divisi dalam menyiapkan publikasi dan dokumentasi kegiatan, mengelola media sosial himpunan, serta memastikan hasil selesai tepat waktu.',
      bagian: [{ judul: 'Peran', butir: ['Memimpin anggota divisi menyiapkan publikasi dan dokumentasi kegiatan', 'Mengelola media sosial himpunan', 'Memastikan seluruh hasil selesai tepat waktu'] }],
      tag: ['Kepemimpinan', 'Media sosial', 'Dokumentasi'],
      galeri: [{ src: '/img/ketua.webp', ket: 'Pengurus HIMATIF UTB periode 2024 – 2025' }, { src: '/sertifikat/himatif-kepala-divisi.webp', ket: 'Sertifikat penghargaan sebagai Kepala Divisi Media dan Kreatif (KOMINFO), HIMATIF UTB periode 2024 – 2025.' }],
    },
    {
      slug: 'staf-media-kreatif', label: 'Pengalaman organisasi', judul: 'Staf Divisi Media Kreatif',
      meta: 'HIMATIF UTB · 2023 – 2024',
      isi: 'Membuat konten visual dan mengelola media sosial himpunan, serta bekerja sama dengan divisi lain agar publikasi acara selesai tepat waktu.',
      bagian: [{ judul: 'Peran', butir: ['Membuat konten visual untuk himpunan', 'Mengelola media sosial himpunan', 'Bekerja sama dengan divisi lain agar publikasi acara selesai tepat waktu'] }],
      tag: ['Konten visual', 'Media sosial', 'Kerja sama tim'],
      galeri: [{ src: '/img/staf.webp', ket: 'BPH HIMATIF UTB periode 2023 – 2024' }, { src: '/sertifikat/himatif-staf.webp', ket: 'Sertifikat penghargaan sebagai Staff Divisi MEDKRE Departemen KOMINFO, HIMATIF UTB periode 2023 – 2024.' }],
    },
  ],

  // bukti: jalur file sertifikat di public/sertifikat/ (gambar atau .pdf). Jika diisi, barisnya bisa diklik dan menampilkan bukti.
  sertifikasi: [
    { judul: 'Kuliah Kerja', ket: 'PT Piranti Teknik Indonesia · nilai rata-rata 94 (Excellent)', bukti: '/sertifikat/kuliah-kerja.webp' },
    { judul: 'PRIME – Project Integration Methodology of Excellence', ket: 'Logical Operations · 2 September 2026', bukti: '/sertifikat/prime.webp' },
    { judul: 'CNSA – Certificate in Networking Security Associate', ket: 'Logical Operations · 10 September 2026', bukti: '/sertifikat/cnsa.webp' },
    { judul: 'Kepala Divisi Media dan Kreatif (KOMINFO)', ket: 'Sertifikat HIMATIF UTB · periode 2024 – 2025', bukti: '/sertifikat/himatif-kepala-divisi.webp' },
    { judul: 'Staff Divisi MEDKRE Departemen KOMINFO', ket: 'Sertifikat HIMATIF UTB · periode 2023 – 2024', bukti: '/sertifikat/himatif-staf.webp' },
  ],

};
