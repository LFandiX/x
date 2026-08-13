/* =====================================================================
   DAFTAR APLIKASI / SITUS
   =====================================================================
   Ini satu-satunya file yang perlu kamu sunting untuk menambah,
   menghapus, atau mengelompokkan ulang aplikasi.

   Struktur tiap kategori:
     {
       id:     "kode-unik-tanpa-spasi",
       title:  "Nama kategori yang tampil",
       accent: salah satu dari "magenta" | "violet" | "lifender" | "burgundy" | "blue"
       apps: [
         { name: "Nama App", url: "https://...", desc: "deskripsi singkat", icon: "logos/app.png" },
         ...
       ]
     }

   Soal "icon":
   - Opsional. Kalau diisi dengan path/URL gambar (mis. "logos/youtube.png"),
     logo asli itu yang akan tampil di kartu.
   - Kalau dikosongkan / dihapus, otomatis jatuh ke huruf pertama nama app
     sebagai monogram (seperti sekarang) — jadi aman ditinggal kosong dulu.
   - Taruh file logo di folder "logos/" di sebelah index.html supaya path
     relatifnya konsisten.

   Urutan kategori di sini = urutan tampil di halaman.
   Tinggal copy-paste satu blok { ... } untuk menambah item baru.
   ===================================================================== */

const APP_CATEGORIES = [
  {
    id: "browsing",
    title: "Pencarian & Browsing",
    accent: "blue",
    apps: [
      { name: "Google", url: "https://google.com", desc: "Mesin pencari", icon: "" },
      { name: "Bing", url: "https://bing.com", desc: "Mesin pencari", icon: "" },
      { name: "Wikipedia", url: "https://wikipedia.org", desc: "Ensiklopedia", icon: "" },
      { name: "DuckDuckGo", url: "https://duckduckgo.com", desc: "Pencarian privat", icon: "" },
    ],
  },
  {
    id: "hiburan",
    title: "Hiburan",
    accent: "magenta",
    apps: [
      { name: "YouTube", url: "https://youtube.com", desc: "Video & streaming", icon: "" },
      { name: "Netflix", url: "https://netflix.com", desc: "Film & serial", icon: "" },
      { name: "Spotify", url: "https://spotify.com", desc: "Musik", icon: "" },
      { name: "Disney+", url: "https://disneyplus.com", desc: "Film & serial", icon: "" },
    ],
  },
  {
    id: "sosial",
    title: "Media Sosial",
    accent: "burgundy",
    apps: [
      { name: "Instagram", url: "https://instagram.com", desc: "Foto & cerita", icon: "" },
      { name: "X", url: "https://x.com", desc: "Berita & obrolan", icon: "" },
      { name: "TikTok", url: "https://tiktok.com", desc: "Video pendek", icon: "" },
      { name: "Facebook", url: "https://facebook.com", desc: "Jejaring sosial", icon: "" },
    ],
  },
  {
    id: "produktivitas",
    title: "Produktivitas",
    accent: "violet",
    apps: [
      { name: "Gmail", url: "https://mail.google.com", desc: "Surel", icon: "" },
      { name: "Google Drive", url: "https://drive.google.com", desc: "Penyimpanan", icon: "" },
      { name: "Google Calendar", url: "https://calendar.google.com", desc: "Jadwal", icon: "" },
      { name: "Notion", url: "https://notion.so", desc: "Catatan & tugas", icon: "" },
    ],
  },
  {
    id: "kerja",
    title: "Kerja & Komunikasi",
    accent: "lifender",
    apps: [
      { name: "Google Docs", url: "https://docs.google.com", desc: "Dokumen", icon: "" },
      { name: "Google Sheets", url: "https://sheets.google.com", desc: "Spreadsheet", icon: "" },
      { name: "WhatsApp Web", url: "https://web.whatsapp.com", desc: "Pesan", icon: "" },
      { name: "Zoom", url: "https://zoom.us", desc: "Rapat video", icon: "" },
    ],
  },
];
