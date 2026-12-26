# TODO — Migrasi Domain & Improvisasi Portfolio

> Terakhir diperbarui: 26 Desember 2026
> Ringkasan ini disimpan untuk sesi berikutnya. Jangan ubah konfigurasi DNS/Cloudflare saat masih menunggu propagasi.

---

## Progress 26 Des 2026 — redesign lanjutan, Next.js 16, repo rename

- [x] Naming diseragamkan ke English: repo GitHub, folder lokal, README, package, dan aset memakai `portfolio` (menggantikan `portofolio` / `portfolio-website-next`).
- [x] Upgrade Next.js 15 → 16.5.3 (flat ESLint `eslint .`, tanpa `--turbopack`, perbaikan effect React di `workSection`, `images.qualities` di `next.config.ts`).
- [x] Prinsip desain baru diterapkan:
  - [x] Magnetic `Button` (hanya pointer halus/non-reduced-motion, maks ~4px).
  - [x] Skeleton handoff via `loading.tsx` untuk `/`, `/work`, `/work/[slug]`, `/notes`, `/notes/[slug]`, `/experience`, `/about`, `/contact`.
  - [x] Origin-aware mobile drawer dari posisi tombol menu.
- [x] Ritme layout dipecah agar tidak monoton (home, `/work` arsip baris, `/notes` daftar editorial, `/experience`, `/about`) dengan palet/hairline flat yang sama.
- [x] Screenshot hero desktop asli dipasang untuk Cretivite dan TemuTix (`public/projects/cretivite.webp`, `public/projects/temutix-platform.webp`).
- [x] Entry pengalaman TemuTix (`Software Engineer`, `2026 – Present`) ditambahkan dan copy diperjelas: full ownership frontend/UI (event discovery, checkout, Tiket Saya, Studio) + kontribusi backend (model Prisma, reservasi Redis, batas NIK, QR check-in, ledger, 1.139 test).
- [x] Posisi portfolio diselaraskan ke frontend/fullstack + backend/AppSec (hero, capabilities, skill groups, about, metadata, OG image, manifest).
- [x] Hero stats final: `16 Projects shipped`, `3 Product teams`, `3.75 Informatics GPA` — label satu baris di mobile 320–414px, spacing dirapikan.
- [x] Perbaikan mobile view: CTA hero full-width dan `Get in touch` terpusat, email/placeholder contact tidak terpotong, badge dan meta `/work` wrap rapi, link `All projects` tidak pecah dua baris.
- [x] Verifikasi akhir: `npm run typecheck`, `npm run lint`, dan route utama (`/`, `/about`, `/manifest.webmanifest`, dll.) hijau/200.

---

## Status migrasi domain — 25 Des 2026

> Update 10:38 UTC: Cloudflare zone `faridfirdaus.cv` sudah **Active** (activated_on 10:35 UTC). DNS publik sudah terdelegasi ke `art.ns.cloudflare.com` dan `naomi.ns.cloudflare.com`.
> Saat dicek via Cloudflare MCP, zone ternyata memiliki **0 DNS record**, sehingga apex/www belum mengarah ke Vercel. Kedua record Vercel sudah ditambahkan kembali lewat Cloudflare MCP (DNS only / awan abu-abu):
> - `A      faridfirdaus.cv      76.76.21.21`
> - `CNAME  www.faridfirdaus.cv  cname.vercel-dns.com`
>
> DNS publik sekarang sudah resolve (`A @1.1.1.1` → `76.76.21.21`, `CNAME www` → `cname.vercel-dns.com`).
>
> Update 10:42 UTC: sertifikat SSL Vercel sudah terbit (Let's Encrypt, CN `www.faridfirdaus.cv`, berlaku 25 Des 2026 – 25 Mar 2027). `https://faridfirdaus.cv` → 308 redirect ke `https://www.faridfirdaus.cv`, dan `https://www.faridfirdaus.cv` → 200. Keduanya sudah terverifikasi dan dilayani Vercel.
>
> Update 10:50 UTC: `NEXT_PUBLIC_SITE_URL=https://faridfirdaus.cv` sudah ditambahkan di Vercel (target Production + Preview), lalu source terbaru di-commit dan di-push (`23edfa0 feat: redesign portfolio with case studies, notes, experience, and SEO`). Deployment production `dpl_7nAox8ZRBtNd5qLqZeuskyKVS66k` READY. Semua route utama (`/`, `/about`, `/experience`, `/notes`, `/contact`, `/opengraph-image`, `/sitemap.xml`, `/robots.txt`, `/.well-known/security.txt`) → 200; canonical, sitemap, dan robots sudah memakai `https://faridfirdaus.cv`.
>
> Sisa: redirect domain lama `faridfirdaus.my.id` → `faridfirdaus.cv`, dan samakan arah primary domain (saat ini apex redirect ke `www` padahal canonical menunjuk apex).
>
> Update 10:57 UTC: konfigurasi domain sudah dirapikan. `https://faridfirdaus.cv` sekarang melayani langsung (200) dengan canonical/og:url/sitemap/robots → `https://faridfirdaus.cv`, dan sertifikat apex `CN=faridfirdaus.cv` valid sampai 25 Mar 2027. `www.faridfirdaus.cv`, `faridfirdaus.my.id`, dan `www.faridfirdaus.my.id` sudah redirect ke `faridfirdaus.cv`, tetapi kode redirect-nya masih **307 Temporary** — sebaiknya diganti ke **308 Permanent**. Semua route utama (`/`, `/about`, `/experience`, `/notes`, `/work`, `/contact`, `/opengraph-image`, `/sitemap.xml`, `/robots.txt`, `/.well-known/security.txt`) → 200 di apex.

### Posisi saat ini

- [x] Domain baru dibeli: `faridfirdaus.cv` di ola.cv
- [x] Cloudflare zone sudah dibuat untuk `faridfirdaus.cv`
- [x] Nameserver di ola.cv sudah diganti menjadi:
  - `art.ns.cloudflare.com`
  - `naomi.ns.cloudflare.com`
- [x] Cloudflare DNS untuk Vercel sudah disiapkan:
  - `A      @      76.76.21.21`
  - `CNAME  www    cname.vercel-dns.com`
  - Keduanya harus tetap **DNS only / awan abu-abu**.
  - Catatan: record ini sempat hilang (zone berisi 0 record) dan sudah ditambahkan ulang lewat Cloudflare MCP pada 25 Des 2026 10:38 UTC.
- [x] Keputusan hosting: tetap di Vercel, tidak pindah ke Cloudflare Workers.
- [x] Cloudflare sudah tidak menampilkan `Invalid nameservers` — status zone `Active` (activated_on 25 Des 2026 10:35 UTC).
- [x] DNS publik sudah menemukan domain (`faridfirdaus.cv` → `76.76.21.21`, `www.faridfirdaus.cv` → `cname.vercel-dns.com`).
- [ ] `ola.cv` masih menampilkan status `inactive` (belum dicek ulang).
- [x] Domain baru sudah terverifikasi dan dilayani Vercel — HTTPS apex/www aktif.
- [ ] Domain lama `faridfirdaus.my.id` masih diakses langsung (200) dan belum redirect ke `.cv`.

### Diagnosis terakhir

Delegasi `.cv` → Cloudflare sudah berjalan dan zone sudah aktif. Masalah sebelumnya (NXDOMAIN) disebabkan zone belum terdelegasi; setelah aktif, zone ternyata kosong tanpa DNS record Vercel, sehingga record A dan CNAME ditambahkan ulang lewat Cloudflare MCP. Sertifikat SSL Vercel juga sudah terbit dan HTTPS sudah aktif untuk apex dan `www`.

**Langkah berikutnya ada di sisi Vercel:** set `NEXT_PUBLIC_SITE_URL=https://faridfirdaus.cv`, commit & push perubahan terbaru (masih banyak file modified/untracked), lalu redeploy production. Setelah itu buat redirect `faridfirdaus.my.id` → `faridfirdaus.cv`.

---

## 1. Tunggu dan cek aktivasi domain

- [x] Tunggu sampai maksimal 24 jam sejak perubahan nameserver terakhir.
- [x] Periksa inbox serta Spam untuk email verifikasi dari ola.cv atau registry `.cv`.
- [x] Buka Cloudflare → domain `faridfirdaus.cv`.
- [x] Pastikan status berubah dari `Invalid nameservers` menjadi `Active`.

## 2. Jika setelah 24 jam masih Invalid

- [x] Tidak diperlukan — domain sudah aktif tanpa menghubungi support.
- [ ] Hubungi support ola.cv memakai pesan berikut (simpan hanya jika suatu saat diperlukan):

```text
My domain faridfirdaus.cv is still not delegated by the .cv registry.

The registrar WHOIS correctly shows:
art.ns.cloudflare.com
naomi.ns.cloudflare.com

However, public recursive DNS queries return NXDOMAIN, and Cloudflare continues to report "Invalid nameservers".

Please verify and publish the registry delegation for these nameservers, and confirm whether any additional domain activation or registrant email verification is required.
```

## 3. Setelah Cloudflare berstatus Active

- [x] Buka Vercel → project portfolio → Settings → Domains.
- [x] Tambahkan atau validasi `faridfirdaus.cv`.
- [x] Jangan membuat entri apex/www duplikat; saat dicek, `faridfirdaus.cv` dan `www.faridfirdaus.cv` masing-masing hanya muncul sekali.
- [x] Klik Refresh/Verify di Vercel sampai domain valid.
- [x] Pastikan `https://faridfirdaus.cv` mengarah dengan benar (308 → `https://www.faridfirdaus.cv`).
- [x] Pastikan `https://www.faridfirdaus.cv` membuka portfolio dengan benar (200).

## 4. Setelah domain .cv benar-benar live

- [x] Jadikan `faridfirdaus.cv` sebagai **Primary Domain** di Vercel.
  - Status: `faridfirdaus.cv` No Redirect (Production, 200), `www.faridfirdaus.cv` redirect ke apex.
- [x] Redirect `faridfirdaus.my.id` → `faridfirdaus.cv` (dan `www.faridfirdaus.my.id` → apex).
  - Catatan: ketiga redirect (`www.faridfirdaus.cv`, `faridfirdaus.my.id`, `www.faridfirdaus.my.id`) saat ini memakai **307 Temporary**; ganti ke **308 Permanent** di Vercel → Settings → Domains untuk sinyal SEO permanen.
- [x] Di Vercel → Settings → Environment Variables, ubah/buat:
  `NEXT_PUBLIC_SITE_URL=https://faridfirdaus.cv`
  untuk environment **Production**.
- [x] Redeploy production dengan code terbaru (commit `23edfa0`, deployment `dpl_7nAox8ZRBtNd5qLqZeuskyKVS66k` READY).
- [x] Cek `https://faridfirdaus.cv/sitemap.xml`, `/robots.txt`, dan `/opengraph-image` memakai domain `.cv` (semua 200, canonical/sitemap/robots → `.cv`).
- [x] Cek redirect `https://faridfirdaus.my.id` → `https://faridfirdaus.cv` (307, 1 hop, final 200).
- [x] Cek `https://faridfirdaus.cv/.well-known/security.txt` dapat diakses (200, canonical `.cv`).
- [ ] Cek canonical URL di view-source halaman utama sudah `https://faridfirdaus.cv`.
- [x] Pastikan HTTPS aktif untuk apex dan `www` (Let's Encrypt, berlaku sampai 25 Mar 2027).

## 5. Perbarui source code setelah domain live

Item source code sudah diterapkan di repo pada 25 Des 2026:

- [x] `data/profile.ts` — ganti fallback `siteUrl` ke `https://faridfirdaus.cv`.
- [x] `data/projects.ts` — ganti live URL portfolio ke `https://faridfirdaus.cv/`.
- [x] `README.md` — ganti dokumentasi domain dan konfigurasi.
- [x] `public/.well-known/security.txt` — ganti canonical URL domain lama.
- [x] Jalankan `npm run check` — typecheck, lint, build hijau.

Masih perlu dilakukan setelah deploy:

- [x] Cek canonical URL, `sitemap.xml`, dan `robots.txt` production mengarah ke `.cv`.
  - Status 25 Des 2026 10:50 UTC: production sudah menjalankan commit `23edfa0`; canonical/og:url `https://faridfirdaus.cv`, sitemap & robots memakai `https://faridfirdaus.cv`, `/about`, `/experience`, `/notes`, `/opengraph-image`, `/.well-known/security.txt` semuanya 200.
- [x] Update `NEXT_PUBLIC_SITE_URL` di Vercel Production (lihat bagian 4).
- [x] Regenerate CV PDF di `public/cv/` dengan domain `faridfirdaus.cv` dan konten terbaru:
  - [x] `public/cv/farid_firdaus_cv_english.pdf` (dibuat ulang dari `Documents/CV/ATS/Farid_Firdaus_CV_General_EN.docx`)
  - [x] `public/cv/farid_firdaus_cv_indonesia.pdf` (dibuat ulang dari `Documents/CV/ATS/Farid_Firdaus_CV_General_ID.docx`)
  - [x] `public/cv/farid_firdaus_cv.pdf` — duplikat identik dengan versi English dan tidak direferensikan kode mana pun; dihapus.
  - Source `.docx` di `~/Documents/CV/ATS/` juga sudah di-update ke `https://faridfirdaus.cv`.
  - Live setelah deploy commit `1cb8f96` (deployment `dpl_6N43eGr2rgRewjeB3wgms7W3qZvH` READY): kedua PDF baru 200, duplikat lama 404.
- [x] Setelah CV baru di-upload, cek link download di `/`, `/about`, `/contact`, `/experience`, `/work` (semua memakai path `/cv/farid_firdaus_cv_english.pdf` / `_indonesia.pdf`).

### Catatan penting setelah domain aktif

- [x] Jangan mengganti nameserver lagi.
- [x] Jangan menghapus/menambah ulang Cloudflare zone.
- [ ] Jangan menghapus DNS record Vercel (`A @ 76.76.21.21` dan `CNAME www cname.vercel-dns.com`) yang sudah ditambahkan ulang.

---

## Checklist improvisasi web portfolio (nanti)

### Konten & kredibilitas

- [ ] Isi testimoni asli dari atasan/klien/teman tim jika sudah ada (jangan dikarang).
- [ ] Tambah metrik bisnis Cretivite/TemuTix/Baren setelah ada izin atau data nyata.
- [ ] Update highlight proyek saat metrik baru tersedia (kartu, case study, notes).
- [ ] Lengkapi tanggal/bulan mulai Cretivite jika ingin lebih presisi dari `2026 – Present`.
- [ ] Review copy case study & engineering notes agar tetap faktual dan konsisten dengan CV.
- [ ] Pertimbangkan 1–2 engineering notes baru dari proyek setelah launch/traffic nyata.
- [ ] Pertimbangkan halaman `/now` atau `/uses` jika ingin memperkuat personal brand engineer.

### CV & dokumen

- [x] Regenerate CV PDF dengan domain `faridfirdaus.cv` dan pengalaman terbaru (EN & ID, 1 halaman A4).
- [ ] Samakan isi CV dengan data di `data/profile.ts`, `data/projects.ts`, dan case study.
- [x] Cek ATS-friendliness CV PDF — text selectable (505 kata EN), A4 1 halaman, urutan kronologis, tanpa gambar/kolom tabel.
- [x] Hapus file CV duplikat lama jika tidak dipakai (`farid_firdaus_cv.pdf`).

### SEO & distribusi

- [x] Submit `https://faridfirdaus.cv/sitemap.xml` ke Google Search Console — status **Sukses**, 13 halaman ditemukan (25 Des 2026). Verifikasi via TXT record Cloudflare (`google-site-verification=...`).
- [ ] Submit sitemap ke Bing Webmaster Tools.
- [x] Verifikasi rich result/structured data via Google Rich Results Test (JSON-LD `Person` tervalidasi lokal; live rich result test bisa dicek berkala).
- [ ] Cek preview OG/Twitter di LinkedIn Post Inspector dan validator lain.
- [x] Pastikan Google Search Console domain property `.cv` terverifikasi.
- [x] Minta pengindeksan URL utama via GSC → Inspeksi URL: `/`, `/work`, `/notes`, `/about`, `/experience`, `/contact`. Tinggal tunggu Google crawl 1–7 hari; jangan klik berulang.
- [ ] Update tautan portfolio di LinkedIn, GitHub profile README, dan bio sosial lain ke `.cv`.
- [ ] Pertimbangkan redirect atau fallback untuk backlink lama ke `.my.id` (minimal 1 tahun).

### Analytics & konversi

- [ ] Setelah live di Vercel, cek Vercel Analytics dan Speed Insights berjalan.
- [ ] Verifikasi event `cv_download`, `email_click`, `case_study_open`, `outbound_click` tercatat.
- [ ] Lihat halaman dengan traffic/konversi terbaik setelah 2–4 minggu; prioritaskan perbaikan di sana.
- [ ] Cek apakah CTA utama (Download CV / Contact) perlu dipindah berdasarkan data.

### Kualitas & performa

- [ ] Jalankan Lighthouse production (mobile & desktop) setelah domain aktif; target Performance/Accessibility/SEO 90+.
- [ ] Cek Core Web Vitals di Vercel Speed Insights setelah ada traffic nyata.
- [ ] Uji keyboard navigation dan screen reader dasar di production.
- [ ] Uji tampilan mobile nyata (iOS Safari & Android Chrome), termasuk zoom input.
- [ ] Tambahkan smoke test otomatis/link checker untuk route utama dan tautan eksternal.
- [x] Upgrade Next.js 15 → 16 (16.5.3) — `eslint-config-next` 16.5.3, script lint pindah ke `eslint .`, flat config tanpa FlatCompat, `--turbopack` dihapus dari `next dev`; `npm run check` hijau.

### Keamanan & keandalan

- [x] Verifikasi security headers di production — `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` lengkap, `X-DNS-Prefetch-Control: off`, HSTS aktif, tanpa `X-Powered-By`.
- [x] Jalankan `npm audit` — production: 2 advisory (`postcss` via `next`; fix butuh upgrade Next 16). Dev sec: 9 moderate + 2 high.
- [x] Verifikasi JSON-LD homepage valid (`Person`, url `https://faridfirdaus.cv`), OG image 1200×630 PNG 200, twitter image 200, 13/13 URL sitemap 200, security.txt 200.
- [ ] Pertimbangkan form kontak dengan backend/serverless (mis. Resend) + honeypot bila ingin menghindari mailto draft.
- [ ] Cek kembali `/.well-known/security.txt` (Expires dan canonical) sebelum masa berlaku habis.
- [ ] Pastikan renew domain `.cv` dan `.my.id` diingat/diingatkan (auto-renew bila perlu).
