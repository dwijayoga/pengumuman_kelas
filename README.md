# 📢 Pengumuman Kelas

Kirim pengumuman/instruksi dari HP guru ke TV kelas (Android TV / Google TV).
TV berbunyi, menampilkan pesan besar-besar, dan bisa membacakannya dengan suara.

- **tv.html**: dibuka di browser TV kelas
- **guru.html**: dibuka di HP guru
- Tanpa server sendiri dan tanpa akun. Pesan dikirim lewat layanan gratis [ntfy.sh](https://ntfy.sh).

## Cara pakai

1. **Online-kan halamannya** (sekali saja). Pilih salah satu:
   - GitHub Pages: Settings → Pages → Source: *Deploy from a branch* → pilih branch → Save.
     (Untuk akun GitHub gratis, repo harus **Public**. Kode di repo ini tidak berisi data rahasia.)
   - Atau [Netlify Drop](https://app.netlify.com/drop): seret folder ini ke halaman tersebut.
2. **Di TV**: pasang browser dari Play Store (mis. *TV Bro*), buka alamat `.../tv.html`,
   lalu tekan **Aktifkan Layar & Suara** dengan tombol OK di remote. Catat kode yang tampil.
3. **Di HP guru**: buka `.../guru.html`, masukkan kode dari TV. Simpan ke layar utama
   (menu browser → *Tambahkan ke layar utama*) supaya mudah dibuka.
4. Tulis pesan atau pilih templat, lalu tekan **Kirim ke TV**.

## Tips TV

- Matikan screensaver/Ambient Mode: Settings → System → Ambient mode / Screen saver → *Never*
  (nama menu bisa berbeda tiap merek). Kalau tidak dimatikan, browser bisa tertutup oleh screensaver.
- Biarkan browser terbuka di halaman TV. Kalau TV dimatikan lalu dinyalakan lagi, buka halaman itu lagi.
  Kalau muncul pita kuning "Suara belum aktif", tekan OK sekali di remote. Browser biasa mewajibkan
  satu kali tekan tombol supaya halaman boleh membunyikan suara.
- Tekan **OK** di remote untuk menutup pengumuman yang sedang tampil.
- Fitur "bacakan" memakai suara bahasa Indonesia bawaan TV. Kalau browser TV tidak punya suara itu,
  TV memakai suara Google Translate (isi pesan dikirim ke Google untuk diubah jadi suara, dan TV perlu internet).
  HP guru menampilkan apakah pesan berhasil dibacakan.

## Status TV di HP guru

- Di bagian atas `guru.html` ada **Status TV**: 🟢 berarti halaman TV terbuka, 🔴 berarti tidak menjawab
  (tab ditutup, TV mati, atau internet putus).
- Setelah mengirim, HP menampilkan **✓ Sudah tampil di TV**. Kalau tidak ada konfirmasi dalam 10 detik,
  muncul peringatan. Pesan tetap tersimpan dan akan muncul saat halaman TV dibuka lagi.

## Supaya siswa tidak bisa menutup halaman TV

Halaman web tidak bisa mencegah tab ditutup. Pilihan dari yang paling mudah:

1. **Simpan remote TV di meja guru.**
2. **Pakai browser kiosk** seperti *Fully Kiosk Browser* (cari "Fully Kiosk" di situs resminya; untuk TV
   biasanya dipasang lewat aplikasi *Downloader*). Atur:
   - Start URL: alamat `tv.html`
   - Launch on Boot: aktif (langsung terbuka saat TV dinyalakan)
   - Keep Screen On: aktif
   - Autoplay audio/video: aktif (suara langsung jalan tanpa menekan OK)
   - Kiosk Mode + PIN: mengunci TV di halaman ini (fitur berbayar, lisensi per perangkat)
3. Setelah sekali diaktifkan, halaman TV yang dimuat ulang langsung masuk ke layar utama tanpa
   layar "Aktifkan". Untuk melihat kode atau membuat kode baru, buka `tv.html?setup=1`.

## Keamanan

Siapa pun yang tahu kode kelas bisa mengirim pesan ke TV itu. Jangan tunjukkan kode ke siswa.
Kalau kode sudah bocor, tekan **Buat kode baru** di layar awal TV, lalu masukkan kode baru di HP guru.
