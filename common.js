// Fungsi bersama untuk halaman TV dan halaman Guru.
// Pesan dikirim lewat layanan gratis ntfy.sh (tanpa akun).
// "Kode kelas" menjadi nama saluran; siapa pun yang tahu kodenya bisa mengirim,
// jadi kode dibuat acak dan jangan disebarkan ke siswa.

var PK = {
  SERVER: 'https://ntfy.sh',
  PREFIX: 'pengumumankelas-',
  ALFABET: 'abcdefghjkmnpqrstuvwxyz23456789', // tanpa huruf/angka yang mirip (i, l, o, 0, 1)

  buatKode: function () {
    var kode = '';
    var acak = new Uint32Array(8);
    (window.crypto || window.msCrypto).getRandomValues(acak);
    for (var i = 0; i < 8; i++) kode += PK.ALFABET[acak[i] % PK.ALFABET.length];
    return kode;
  },

  rapikanKode: function (k) {
    return String(k || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  },

  kodeValid: function (k) {
    return /^[a-z0-9]{6,32}$/.test(k);
  },

  // Ambil kode dari ?k=... di alamat, atau dari penyimpanan perangkat.
  ambilKode: function (kunciSimpan) {
    var dariUrl = PK.rapikanKode(new URLSearchParams(location.search).get('k'));
    if (PK.kodeValid(dariUrl)) {
      localStorage.setItem(kunciSimpan, dariUrl);
      return dariUrl;
    }
    var tersimpan = PK.rapikanKode(localStorage.getItem(kunciSimpan));
    return PK.kodeValid(tersimpan) ? tersimpan : '';
  },

  topik: function (kode) {
    return PK.PREFIX + kode;
  },

  tampilKode: function (kode) {
    return kode.toUpperCase().replace(/(.{4})(?=.)/g, '$1-');
  }
};
