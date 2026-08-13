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
         { name: "Nama App", url: "https://...", desc: "deskripsi singkat" },
         ...
       ]
     }

   Urutan kategori di sini = urutan tampil di halaman.
   Tinggal copy-paste satu blok { ... } untuk menambah item baru.
   ===================================================================== */

const APP_CATEGORIES = [
  {
    id: "browsing",
    title: "Pencarian & Browsing",
    accent: "blue",
    apps: [
      { name: "Google", url: "https://google.com", desc: "Mesin pencari" },
      { name: "Bing", url: "https://bing.com", desc: "Mesin pencari" },
      { name: "Wikipedia", url: "https://wikipedia.org", desc: "Ensiklopedia" },
      { name: "DuckDuckGo", url: "https://duckduckgo.com", desc: "Pencarian privat" },
    ],
  },
  {
    id: "hiburan",
    title: "Hiburan",
    accent: "magenta",
    apps: [
      { name: "YouTube", url: "https://youtube.com", desc: "Video & streaming" },
      { name: "Netflix", url: "https://netflix.com", desc: "Film & serial" },
      { name: "Spotify", url: "https://spotify.com", desc: "Musik" },
      { name: "Disney+", url: "https://disneyplus.com", desc: "Film & serial" },
    ],
  },
  {
    id: "sosial",
    title: "Media Sosial",
    accent: "burgundy",
    apps: [
      { name: "Instagram", url: "https://instagram.com", desc: "Foto & cerita" },
      { name: "X", url: "https://x.com", desc: "Berita & obrolan" },
      { name: "TikTok", url: "https://tiktok.com", desc: "Video pendek" },
      { name: "Facebook", url: "https://facebook.com", desc: "Jejaring sosial" },
    ],
  },
  {
    id: "produktivitas",
    title: "Produktivitas",
    accent: "violet",
    apps: [
      { name: "Gmail", url: "https://mail.google.com", desc: "Surel" },
      { name: "Google Drive", url: "https://drive.google.com", desc: "Penyimpanan" },
      { name: "Google Calendar", url: "https://calendar.google.com", desc: "Jadwal" },
      { name: "Notion", url: "https://notion.so", desc: "Catatan & tugas" },
    ],
  },
  {
    id: "kerja",
    title: "Kerja & Komunikasi",
    accent: "lifender",
    apps: [
      { name: "Google Docs", url: "https://docs.google.com", desc: "Dokumen" },
      { name: "Google Sheets", url: "https://sheets.google.com", desc: "Spreadsheet" },
      { name: "WhatsApp Web", url: "https://web.whatsapp.com", desc: "Pesan" },
      { name: "Zoom", url: "https://zoom.us", desc: "Rapat video" },
    ],
  },
];
