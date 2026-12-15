// ===================================================================
// DAFTAR CABANG
// Satu cabang = satu Google Sheet + satu Apps Script sendiri.
// Data antar cabang terpisah total. Cara menambah cabang: lihat PANDUAN.md
// ===================================================================
window.POS_CABANG = {
  // Cabang yang dibuka kalau alamatnya tanpa nama cabang.
  utama: 'pusat',

  daftar: {
    pusat: {
      nama: '', // kosong = judulnya hanya "Kasir"
      url: 'https://script.google.com/macros/s/AKfycbxnknylCaGY-aCBFEGQDPClpGlIN5Y01gEYbdbVuEyZfS3nFfKlSy9Lsf854Np5OE6U/exec'
    },

    academia: {
      nama: 'Academia',
      logo: 'logo-academia.png',
      url: 'https://script.google.com/macros/s/AKfycbyLr9Hp3DS56dIKg0dka6UBO2PYSmyWPzY3LCBeqxVL0RwZC8hF9jXATLz8bhbfdJLq3w/exec'
    },

    // Contoh cabang baru. Hapus tanda // di depan 4 baris ini, lalu isi.
    // malang: {
    //   nama: 'Malang',
    //   url: 'TEMPEL_URL_WEB_APP_CABANG_DI_SINI'
    // },
  }
};
