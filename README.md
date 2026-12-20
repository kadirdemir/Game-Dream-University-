# Hayalindeki Üniversite (Dream University) — v2 yerel kopya (AIDA Academic City)


> **v2 (yerel, yayınlanmadı):** 3D kampüs, AIDA tasarım paketindeki `public/aida/Campus.glb` ve `Student.glb` ile değiştirildi (`src/scene/AidaCampus.ts`). Açılış kamerası masaüstü/yatayda önden (0,9° / 38°), dikeyde çapraz (yaklaşık −100,7° / 28°). Kampüs her zaman gündüz. Oyunun binaları 12 AIDA parselinde rozetlerle gösterilir; Tam Yönetim'de bina seçip uygun parsele tıklayarak kurulur. "Kule" yapı çubuğundan kaldırıldı, eski kayıtlardaki kuleler yüklenmeye devam eder.
Tarayıcı üzerinden (mobil ve masaüstü) doğrudan oynanabilen, Three.js tabanlı 3D üniversite kurma ve yükseköğretim yönetimi simülasyon oyunu.

**Canlı Demo:** https://hayalindeki-universite.apps.grok.bot

---

## Öne Çıkan Özellikler

- **İki Oynanış Modu**
  - **Kart Modu (Varsayılan):** Senato kararları, krizler ve fırsatlar için sağa/sola kaydırarak hızlı yönetim deneyimi.
  - **Tam Yönetim:** Modern 3D kampüs inşası, bütçe ve kaynak dengesi, farklı akademik ve idari unvanlarla görev alma.
- **3D Modern Kampüs:** v2: AIDA Academic City kampüs modeli (`public/aida/Campus.glb`) ve yürüyen öğrenciler (`Student.glb`), her zaman gündüz ve dokunmatik/fare kamera kontrolleri.
- **Canlı Liderlik Tablosu:** Her oyunda kullanıcı adı ve üniversite adı kaydı; Postgres (veya yerelde PGlite) destekli sıralama API'si.
- **Mobil Uyumlu Arayüz:** Telefon ve masaüstü ekranlara duyarlı kompakt HUD ve kart etkileşimleri.

## Teknoloji Yığını

- **Ön Yüz:** TypeScript, Vite 6, Three.js
- **Arka Yüz & API:** Node.js (`tsx`), Express-benzeri hafif HTTP/serverless uç noktaları (`/api/health`, `/api/session`, `/api/scores`, `/api/leaderboard`)
- **Veritabanı:** PostgreSQL (`pg`) / yerelde gömülü geliştirme için `@electric-sql/pglite`

## Yerel Kurulum ve Çalıştırma

### Gereksinimler
- Node.js 20+ (LTS önerilir)
- npm

### Kurulum
```bash
npm install
```

### Geliştirme Sunucusu (Ön Yüz)
```bash
npm run dev
```
Tarayıcıda `http://localhost:5173` adresinden açılır.

### Derleme ve Tam Sunucu (Ön Yüz + API)
```bash
npm run build
npm start
```
Canlı Postgres veritabanı kullanmak için `DATABASE_URL` ortam değişkenini tanımlayabilirsiniz.

## Proje Yapısı

```text
├── api/          # Serverless API uç noktaları ve veritabanı yardımcıları
├── migrations/   # Veritabanı şema ve başlangıç geçişleri
├── public/       # Statik varlıklar
├── scripts/      # Derleme, replay ve migration betikleri
├── server/       # Yerel Node.js sunucu giriş noktası
├── src/          # Oyun motoru, 3D sahne, kart mekaniği ve arayüz
├── index.html
└── vite.config.ts
```

## English Summary

**Hayalindeki Üniversite (Dream University) v1** is a browser-based 3D university management simulation built with TypeScript, Vite 6, and Three.js. Players can choose between **Card Mode** (fast swipe-based governance decisions) and **Full Management** (3D campus building, academic/administrative titles, and duties), and submit their final score to a live leaderboard.

- **Live Demo:** https://hayalindeki-universite.apps.grok.bot
- **Run locally:** `npm install && npm run dev`

---

## Geliştirici

**Doç. Dr. Kadir Demir** — Yönetim Bilişim Sistemleri (MIS), İzmir Demokrasi Üniversitesi
