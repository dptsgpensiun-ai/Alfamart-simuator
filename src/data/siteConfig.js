// Semua isi yang harus dikonfirmasi pembuat game ada di file ini.
// Field kosong tidak ditampilkan sebagai fakta; website menampilkan keterangan "belum tersedia".

export const game = {
  name: 'ALFAMART SIMULATOR',
  // URL file ZIP game atau halaman unduhan publik (Google Drive, GitHub Releases, itch.io, dll).
  downloadUrl: 'https://github.com/rifqyalfarizy6-cmyk/cat-shop/releases/download/v1.0.0/AlfamartSimulator.exe',
  format: 'ZIP',
  version: '', // contoh: '1.0'
  fileSize: '', // contoh: '120 MB'
  platform: '', // contoh: 'Windows 10 atau lebih baru'
  price: '', // contoh: 'Gratis'
}

// Deskripsi singkat game. Edit agar sesuai game yang sebenarnya.
export const about = {
  summary:
    'ALFAMART SIMULATOR adalah game simulator bertema minimarket dengan tampilan pixel-art retro.',
  goal: 'Website ini memperkenalkan game, menyediakan tautan unduhan, dan menemani kamu berlatih numerasi lewat kuis singkat.',
}

export const features = [
  {
    icon: 'receipt',
    title: 'SISTEM TRANSAKSI KASIR',
    text: 'Layani pelanggan yang datang, proses barang belanjaan di meja kasir, dan selesaikan setiap pembayaran layaknya kasir minimarket sungguhan!',
    label: 'TRANSAKSI KASIR',
    category: 'Gameplay',
  },
  {
    icon: 'abacus',
    title: 'SOAL PERKALIAN BELANJA',
    text: 'Hitung cepat total harga saat pelanggan membeli satu jenis barang dalam jumlah banyak!',
    label: 'PERKALIAN',
    category: 'Numerasi',
  },
  {
    icon: 'cart',
    title: 'SOAL PENJUMLAHAN TOTAL',
    text: 'Jumlahkan harga berbagai item dalam satu keranjang belanja secara akurat agar total tagihan tidak meleset!',
    label: 'PENJUMLAHAN',
    category: 'Numerasi',
  },
  {
    icon: 'banknote',
    title: 'SOAL MENGHITUNG KEMBALIAN',
    text: 'Hitung selisih antara uang tunai yang dibayarkan pelanggan dan total belanja dengan tepat sebelum antrean menumpuk!',
    label: 'HITUNG KEMBALIAN',
    category: 'Numerasi',
  },
  {
    icon: 'customers',
    title: 'SISTEM PELANGGAN DATANG DAN PERGI',
    text: 'Hadapi gelombang pembeli yang datang silih berganti dengan berbagai kebutuhan belanja, layani dengan cepat, dan saksikan mereka pergi setelah transaksi selesai!',
    label: 'PELANGGAN DATANG & PERGI',
    category: 'Simulasi',
  },
  {
    icon: 'coin',
    title: 'SISTEM REWARD KOIN',
    text: 'Kumpulkan koin hadiah dari setiap transaksi yang cepat dan benar sebagai skor progres maupun untuk membuka peningkatan di dalam game!',
    label: 'REWARD KOIN',
    category: 'Progress Game',
  },
]

// Screenshot gameplay yang ditampilkan pada galeri.
export const screenshots = [
  { src: '/gameplay-level-1.png', alt: 'Gameplay minimarket dengan penghitung koin, nyawa, combo, dan pelanggan level 1.' },
  { src: '/gameplay-level-2.png', alt: 'Gameplay minimarket level 1 dengan rak belanja dan beberapa pelanggan.' },
  {
    src: '/gameplay-order-dialog.png',
    alt: 'Dialog pesanan pelanggan untuk tiga botol susu dengan total 9 koin dan pilihan jawaban.',
  },
]

export const runSteps = [
  'Klik tombol Download dan tunggu file selesai diunduh.',
  'Buka folder Downloads, lalu ekstrak (unzip) file ZIP.',
  'Buka folder hasil ekstrak dan jalankan file game di dalamnya.',
]

const unknown = 'Informasi ini akan ditambahkan setelah dikonfirmasi pembuat game.'

export const faqs = [
  {
    q: 'Apa itu Alfamart Simulator?',
    a: 'Game simulasi kasir minimarket interaktif untuk edukasi dan pembelajaran kasir serta numerasi (proyek pembelajaran tidak resmi).',
  },
  {
    q: 'Siapa penciptanya?',
    a: 'Dikembangkan oleh tim proyek: Rifqy (Game Developer), Faiq (Game Asset Researcher), Taufik (Web Developer), dan Rafa (Frontend Developer).',
  },
  {
    q: 'Siapa yang menerbitkannya?',
    a: 'Dirilis secara mandiri sebagai proyek pembelajaran oleh tim pengembang Alfamart Simulator, bukan penerbit komersial maupun pihak resmi Alfamart.',
  },
  {
    q: 'Bahasa apa yang didukung oleh gim ini?',
    a: 'Mendukung Bahasa Indonesia sebagai bahasa utama antarmuka, teks, dan alur permainan.',
  },
  {
    q: 'Bahasa pemrograman apa yang dipakai untuk membuat game ini?',
    a: 'Dibuat menggunakan Godot Engine dengan bahasa pemrograman GDScript (dan/atau skrip pendukung sesuai proyek).',
  },
  {
    q: 'Bagaimana cara mendownloadnya?',
    a: 'Buka menu unduhan/simulasi di website Alfamart Simulator, klik tombol Download yang tersedia, lalu ekstrak file jika berformat .zip sebelum dijalankan.',
  },
]
