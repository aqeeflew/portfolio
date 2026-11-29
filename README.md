# Aqeef — Portfolio

Portfolio peribadi Aqeef, dibina dengan **Next.js + Tailwind CSS** (static export).
Site ni juga jadi showcase untuk servis buat website portfolio.

## Edit isi

Semua kandungan ada dalam **`data/portfolio.ts`**. Teks dalam `[kurungan]` ialah placeholder
(nampak warna kuning dalam site) — tukar dengan info sebenar. Medan kosong `""` akan disorok.

- Gambar profil / CV: letak dalam folder `public/` (cth `public/me.jpg`), lepas tu set `avatar: "/me.jpg"`.
- WhatsApp: set `whatsapp: "60123456789"` — butang WhatsApp & "Choose package" akan guna nombor ni.
- Sorok section servis: `services.show = false`.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # hasilkan site statik dalam folder out/
```

## Deploy ke Cloudflare Pages

Connect repo ni dalam Cloudflare Pages dengan setting:

- Framework preset: **Next.js (Static HTML Export)**
- Build command: `npm run build`
- Build output directory: `out`

Versi lama (HTML statik) ada dalam branch `backup-old-portfolio`.
