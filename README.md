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
- Biarkan browser terbuka di halaman TV. Kalau TV dimatikan lalu dinyalakan lagi, buka halaman itu lagi
  dan tekan **Aktifkan** sekali lagi. Browser mewajibkan satu kali tekan tombol supaya halaman boleh membunyikan suara.
- Tekan **OK** di remote untuk menutup pengumuman yang sedang tampil.
- Fitur "bacakan" memakai suara bahasa Indonesia bawaan TV. Kalau TV tidak punya suara itu, yang terdengar hanya bunyi bel.

## Keamanan

Siapa pun yang tahu kode kelas bisa mengirim pesan ke TV itu. Jangan tunjukkan kode ke siswa.
Kalau kode sudah bocor, tekan **Buat kode baru** di layar awal TV, lalu masukkan kode baru di HP guru.
