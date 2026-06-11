# 9Router Telegram Mini App

Mini app Telegram frontend seperti gambar referensi: dark UI, halaman Providers, dropdown provider, form API key, tab navigation, dan bottom navigation.

## Jalankan lokal

```bash
npm install
npm run dev
```

Buka URL lokal dari Vite. Untuk testing di Telegram, URL harus HTTPS. Saat development bisa pakai tunnel seperti ngrok/cloudflared.

## Deploy ke Vercel

1. Upload project ini ke GitHub.
2. Import repo ke Vercel.
3. Set:
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
4. Ambil URL HTTPS dari Vercel.
5. Masukkan URL itu ke BotFather / setting Mini App bot Telegram kamu.

## Catatan keamanan

Versi ini menyimpan data provider di `localStorage` untuk demo UI. Jangan simpan API key production di frontend. Untuk production, buat backend + database dan encrypt API key di server.
