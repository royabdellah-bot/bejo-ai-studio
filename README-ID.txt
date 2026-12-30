BEJO AI STUDIO v0.3 — fondasi login dan penyimpanan proyek

1. Buka app.js dengan editor teks.
2. Ganti PASTE_PROJECT_URL_HERE dengan Project URL Supabase.
3. Ganti PASTE_PUBLISHABLE_KEY_HERE dengan Publishable key (sb_publishable_...).
4. Jangan gunakan Secret key atau service_role di browser.
5. Upload index.html dan app.js ke hosting HTTPS pada folder yang sama.
6. Di Supabase Authentication > URL Configuration, isi Site URL dengan alamat hosting.
7. Untuk uji lokal, gunakan server lokal; jangan membuka file HTML langsung jika modul/browser membatasi koneksi.

Catatan:
- Tabel public.projects harus sudah ada dan RLS aktif seperti migration sebelumnya.
- Registrasi memakai email/password Supabase Auth.
- Jika Confirm email aktif, pengguna perlu mengonfirmasi email sebelum login.
- Versi ini menyimpan metadata proyek dan catatan teks, bukan file video.
- Belum terhubung ke mesin pembuat video, speech, atau clipping.
