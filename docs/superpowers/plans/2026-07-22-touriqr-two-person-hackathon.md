# TouriQR Two-Person Hackathon Execution Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (- [ ]) syntax for tracking.

**Goal:** Etkinlik öncesinde altı GLB ve tüketici deneyimini tamamlayıp şeffaf biçimde başlangıç paketi olarak dondurmak; 25–26 Temmuz 2026 hackathon süresinde ise Supabase destekli otel paneli, gerçek QR kampanyası, hesapsız misafir akışı, doğrulanan AI rotası, 3D durak açılışı ve gerçek tarama sayısını tek bir uçtan uca demoda çalıştırmak.

**Architecture:** Next.js 16 App Router uygulaması üç yüzeye ayrılır: herkese açık tanıtım/landmark deneyimi, yalnızca Supabase Auth ile girilen partner paneli ve `/c/[campaignSlug]` altındaki hesapsız misafir kampanyası. Supabase kampanya ve anonim etkinlik kayıtlarının kalıcı kaynağıdır; doğrudan tablo erişimi RLS ile sınırlandırılır ve halka açık kampanya verisi dar kapsamlı RPC üzerinden okunur. OpenAI yalnızca sunucudaki `AiRouteService` içinde yapılandırılmış rota önerisi üretir; saf `RouteEngine` her cevabı doğrular, fiziksel sırayı ve süreyi yeniden hesaplar, hata hâlinde aynı girişlerden geçerli bir fallback rota oluşturur.

**Tech Stack:** Node.js 22+, pnpm, Next.js 16.2, React 19, TypeScript strict, Three.js, React Three Fiber 9, Drei, Supabase Postgres/Auth/RLS/SSR, OpenAI Responses API Structured Outputs, Zod, `qrcode.react`, Vitest, Supabase CLI ve Playwright/browser smoke testleri.

## Global Constraints

- Çalışma dizini `/Users/admin/Documents/touriQR-ai/.worktrees/3d-gen-prompts`; başlangıç paketi tamamlanana kadar mevcut `codex/3d-gen-prompts` dalı kullanılır.
- Etkinlik öncesi kod, GLB, içerik ve tasarım jüriye açıkça beyan edilir. 25 Temmuz 2026 12.00'de commit SHA, tag, ekran görüntüsü, kısa video ve özellik listesi dondurulur.
- Hackathon farkı yeni bir dalda geliştirilir ve sunumda başlangıç/final özellik tablosu gösterilir.
- Misafir hiçbir noktada hesap açmaz; e-posta, telefon, ad, sosyal giriş veya konum izni istenmez.
- Sadece partner çalışanı Supabase Auth kullanır.
- Misafirin serbest metni kalıcı olarak saklanmaz. Route sonucu/progress yalnızca `sessionStorage` içinde tutulur.
- `service_role` anahtarı hiçbir zaman uygulamaya, `.env.local` dosyasına veya Vercel istemci ortamına eklenmez.
- Tüm public şema tablolarında RLS açık olur. Sahiplik kontrolü `auth.uid()` ile partner üyeliğine bağlanır.
- Aktif kampanyanın halka açık görünümü doğrudan `campaigns` tablosundan değil, sadece güvenli `get_public_campaign` RPC'sinden döner.
- AI tarayıcıdan çağrılmaz. `OPENAI_API_KEY` yalnızca sunucu ortamındadır.
- AI landmark veya tarihsel gerçek icat edemez; yalnızca verilen izinli landmark ID'lerini sıralar ve kısa rota gerekçesi üretir.
- AI sonucu güvenilir kabul edilmez. İzinli ID, toplam süre, yürüme bütçesi ve bağlantı kontrolü deterministik motorda tekrar yapılır.
- AI timeout, provider hatası veya geçersiz çıktıda kullanıcı hata ekranı görmez; fallback rota döner.
- Bir GLB'nin sözleşmesi bozuksa yalnızca o landmark/hotspot devre dışı kalır; kampanya ve kalan rota çalışır.
- Aynı anda yalnızca bir GLB yüklenir. Canvas DPR `[1, 1.5]` sınırında kalır; mobil cihaz ana test hedefidir.
- İlk çalışan dikey dilim korunur. Ödeme, rezervasyon, canlı navigasyon, chatbot, gelişmiş analitik, PMS entegrasyonu, AR ve çoklu personel rolü kapsam dışıdır.
- Teknik sahibi dışındaki ekip üyesi kod mimarisi, RLS veya serbest teknik karar almaz; her işi giriş, adımlar ve doğrulanabilir çıktı ile verilir.
- Her kod görevi önce başarısız test, sonra en küçük uygulama, sonra ilgili test + tam test + lint/build ve küçük commit sırasını izler.
- Güncel Next.js yerel belgeleri, Supabase changelog/dokümanları ve OpenAI resmi dokümanları ilgili entegrasyona başlamadan tekrar kontrol edilir.

## Success Gate

Final demo ancak aşağıdaki zincir tek seferde çalışıyorsa hazır sayılır:

1. Demo otel kullanıcısı giriş yapar.
2. Otel bir kampanya oluşturur ve landmark havuzunu seçer.
3. Kampanya Supabase'de kalıcıdır; panel gerçek URL ve QR üretir.
4. Ayrı bir telefon QR'ı tarar ve giriş ekranı görmeden kampanyayı açar.
5. Misafir ilgi, süre, yürüme tercihi ve isteğe bağlı kısa metin gönderir.
6. Normal yol `source: "ai"` olan geçerli bir rota döner.
7. Zorlanmış AI hatası `source: "fallback"` olan geçerli rota döner.
8. Rotadaki en az bir durak genel R3F landmark deneyimini açar.
9. Paneldeki tarama sayısı gerçek RPC kaydından bir artar.
10. İkinci partner hesabı ilk partnerin kampanya tablosu satırlarını okuyamaz veya değiştiremez.
11. Telefon ve masaüstünde yatay taşma, bloklayıcı console hatası veya kırık yönlendirme yoktur.
12. Sunum, hackathon başlangıç SHA'sını ve yalnızca etkinlikte eklenen farkı gösterir.

## Owners

### Kişi 1 — Teknik sahibi

- GLB sözleşmesi ve R3F entegrasyonu
- Next.js mimarisi ve UI uygulaması
- Supabase migration, RLS, Auth ve repository katmanı
- QR, rota motoru, OpenAI entegrasyonu
- Deploy, hata ayıklama, performans ve teknik sunum soruları

### Kişi 2 — Ürün, test ve sunum operatörü

- Hazır metinleri kontrollü biçimde girme ve karşılaştırma
- Her milestone sonunda telefon/masaüstü kabul testi
- QR'ı ayrı cihazda tarama ve kanıt ekran görüntüsü alma
- Mentor görüşmesini belirlenmiş sorularla yürütme ve notları sıralama
- Başlangıç/final fark tablosu, sunum ve demo videosu
- Üç dakikalık pitch ve canlı demo cihazlarının işletimi

Kişi 2 bir sorun gördüğünde kodu değiştirmez. `sayfa / adım / beklenen / görülen / ekran görüntüsü` formatında Kişi 1'e aktarır.

## File Map

```text
apps/web/.env.example
apps/web/package.json
apps/web/proxy.ts
apps/web/scripts/check-landmark-glbs.mjs
apps/web/scripts/check-rls.mjs
apps/web/public/models/hadrian-gate.glb
apps/web/public/models/hesapci-street.glb
apps/web/public/models/kesik-minare.glb
apps/web/public/models/hidirlik-tower.glb
apps/web/public/models/yivli-minaret.glb
apps/web/public/models/old-marina.glb
apps/web/src/app/page.tsx
apps/web/src/app/landmarks/[slug]/page.tsx
apps/web/src/app/panel/login/page.tsx
apps/web/src/app/panel/page.tsx
apps/web/src/app/panel/campaigns/new/page.tsx
apps/web/src/app/c/[campaignSlug]/page.tsx
apps/web/src/app/api/routes/generate/route.ts
apps/web/src/app/actions/auth.ts
apps/web/src/app/actions/campaigns.ts
apps/web/src/features/landmarks/landmark-contracts.ts
apps/web/src/features/landmarks/landmark-glb-contracts.json
apps/web/src/features/landmarks/landmark-registry.ts
apps/web/src/features/landmarks/landmark-registry.test.ts
apps/web/src/features/landmarks/LandmarkExperienceClient.tsx
apps/web/src/features/landmarks/LandmarkExperience.tsx
apps/web/src/features/landmarks/LandmarkScene.tsx
apps/web/src/features/landmarks/LandmarkModel.tsx
apps/web/src/features/landmarks/model-contract.ts
apps/web/src/features/landmarks/model-contract.test.ts
apps/web/src/features/campaigns/campaign-contracts.ts
apps/web/src/features/campaigns/campaign-repository.ts
apps/web/src/features/campaigns/CampaignForm.tsx
apps/web/src/features/campaigns/CampaignList.tsx
apps/web/src/features/campaigns/QrCard.tsx
apps/web/src/features/guest/GuestCampaign.tsx
apps/web/src/features/guest/PreferenceForm.tsx
apps/web/src/features/guest/RouteResult.tsx
apps/web/src/features/guest/session-route.ts
apps/web/src/features/guest/session-route.test.ts
apps/web/src/features/routes/route-contracts.ts
apps/web/src/features/routes/route-engine.ts
apps/web/src/features/routes/route-engine.test.ts
apps/web/src/features/routes/ai-route-service.ts
apps/web/src/features/routes/ai-route-service.test.ts
apps/web/src/features/routes/generate-route.ts
apps/web/src/features/routes/generate-route.test.ts
apps/web/src/features/events/event-repository.ts
apps/web/src/lib/supabase/client.ts
apps/web/src/lib/supabase/server.ts
apps/web/src/lib/supabase/proxy.ts
apps/web/src/lib/supabase/database.types.ts
supabase/config.toml
supabase/migrations/20260725122000_core_platform.sql
supabase/seed.sql
docs/hackathon/baseline-disclosure.md
docs/hackathon/acceptance-checklist.md
docs/hackathon/mentor-notes.md
docs/hackathon/demo-script.md
docs/hackathon/pitch-outline.md
docs/hackathon/run-of-show.md
```

---

## Phase A — 22–25 July: Prepared and Declared Baseline

### Task A1: Finish and lock all six GLB assets

**Owner:** Kişi 1 üretim/entegrasyon, Kişi 2 görsel ve isim kontrolü
**Timebox:** Etkinlikten önce; her model için en fazla iki düzeltme turu
**Files:** `docs/3d-gen/prompts/*.md`, `docs/3d-gen/references/*.md`, `apps/web/public/models/*.glb`, `apps/web/scripts/check-landmark-glbs.mjs`

**Interfaces:** Her asset, `landmark-glb-contracts.json` içindeki `rootNode`, `hotspotNode`, `focusNode` ve `meshNodes` alanlarını karşılar. Runtime yalnızca `/models/${slug}.glb` public yolunu bilir.

- [x] Hadrian Gate'i mevcut onaylı dosya olarak koru.
- [x] `/Users/admin/Documents/Blender-MCP-Workbench/output/hesapci-street.glb` dosyasını `apps/web/public/models/hesapci-street.glb` hedefine kopyala.
- [x] Kesik Minare üretimini ilgili prompt/reference pack ile tamamla ve `apps/web/public/models/kesik-minare.glb` hedefine kopyala.
- [ ] Hıdırlık Tower üretimini tamamla ve `apps/web/public/models/hidirlik-tower.glb` hedefine kopyala.
- [ ] Yivli Minaret üretimini tamamla ve `apps/web/public/models/yivli-minaret.glb` hedefine kopyala.
- [ ] Old Marina üretimini tamamla ve `apps/web/public/models/old-marina.glb` hedefine kopyala.
- [ ] Altı asset'in root, mesh, hotspot, focus ve bütçe değerlerini `landmark-glb-contracts.json` içinde tek veri kaynağı olarak tanımla.
- [ ] `check-hadrian-glb.mjs` içindeki GLB JSON chunk okuma kodunu `check-landmark-glbs.mjs` içine genelleştir; beklenen node listelerini JSON contract dosyasından oku.
- [ ] `package.json` içindeki komutu `"check:glb": "node scripts/check-landmark-glbs.mjs"` yap.
- [ ] Her asset için GLB v2, root node, tüm hotspot/focus node'ları, maksimum material/triangle/file-size bütçesi, 0 camera ve 0 light kontrolü yap.
- [ ] Kişi 2 her modelde şu beş kutuyu işaretlesin: silüet tanınıyor, zemin origin'de, havada detay yok, UI/insan/tabela yok, hikâye parçaları görünür.
- [ ] `cd apps/web && pnpm check:glb` çalıştır.

Expected: Altı satır `PASS`; bir modelde hata varsa yalnızca o asset FAIL olur ve eksik node adı yazılır.

- [ ] `git add` ile yalnızca script, package dosyası ve altı takip edilen GLB'yi ekle; kullanıcıya ait takipsiz `docs/3d-gen/README.md` dosyasını ekleme.
- [ ] Commit: `feat: lock six Kaleici landmark assets`

### Task A2: Replace the Hadrian-only domain with a reusable landmark registry

**Owner:** Kişi 1
**Timebox:** 4 saat
**Files:** Create `src/features/landmarks/landmark-contracts.ts`, `landmark-registry.ts`, `landmark-registry.test.ts`; migrate data from `src/features/hadrian/hadrian-stories.ts` and the Story Bible.

**Interfaces:**

```ts
export type LandmarkId =
  | "hadrian-gate"
  | "hesapci-street"
  | "kesik-minare"
  | "hidirlik-tower"
  | "yivli-minaret"
  | "old-marina";

export type LandmarkTag = "history" | "architecture" | "photo" | "relaxed";
export type Vec3 = readonly [number, number, number];

export interface LandmarkStory {
  key: string;
  index: number;
  title: string;
  eyebrow: string;
  body: readonly [string, string];
  hotspotNode: `hotspot_${string}`;
  focusNode: `focus_${string}`;
  meshNodes: readonly string[];
  cameraOffset: Vec3;
}

export interface LandmarkDefinition {
  id: LandmarkId;
  slug: LandmarkId;
  name: string;
  shortDescription: string;
  arrivalLine: string;
  glbPath: `/models/${string}.glb`;
  rootNode: `${string}_root`;
  tags: readonly LandmarkTag[];
  visitMinutes: number;
  coordinates: readonly [latitude: number, longitude: number];
  defaultCameraPosition: Vec3;
  defaultCameraTarget: Vec3;
  stories: readonly LandmarkStory[];
}
```

- [ ] Önce test yaz: registry tam olarak altı ID içerir; slug/GLB/root benzersizdir; her landmark en az üç story, tag, pozitif süre ve geçerli koordinat içerir; story hotspot/focus node'ları landmark içinde benzersizdir.
- [ ] Testi çalıştır ve eksik modül nedeniyle FAIL gör.
- [ ] Story Bible'daki onaylı Türkçe içeriği altı definition içine taşı; node sözleşmesini `landmark-glb-contracts.json` dosyasından import et.
- [ ] `getLandmark(slug: string): LandmarkDefinition | null` ve `isLandmarkId(value: string): value is LandmarkId` yardımcılarını ekle.
- [ ] `pnpm test -- src/features/landmarks/landmark-registry.test.ts` çalıştır ve PASS gör.
- [ ] Tam `pnpm test && pnpm lint` çalıştır.
- [ ] Commit: `refactor: define reusable landmark registry`

### Task A3: Generalize the R3F viewer and integrate every landmark

**Owner:** Kişi 1
**Timebox:** 6 saat
**Files:** Create `src/features/landmarks/*`; update `src/app/landmarks/[slug]/page.tsx`; remove Hadrian-specific imports only after parity.

**Interfaces:**

```tsx
<LandmarkExperienceClient landmarkId="hadrian-gate" />
```

`LandmarkExperienceClient` registry'den definition seçer; `LandmarkModel` aynı definition üzerinden GLB ve node sözleşmesini çözer. Dynamic route `params` değerini `await` eder ve geçersiz slug için `notFound()` çağırır.

- [ ] `model-contract.test.ts` içine iki fixture ekle: tam sözleşme tüm story'leri açar; bir focus node eksikse yalnız o story kapanır ve diagnostic oluşur.
- [ ] Testi mevcut Hadrian bağımlılığı nedeniyle FAIL gör.
- [ ] `model-contract.ts`, state machine, CameraRig, HotspotMarkers, IntroCard ve StorySheet'i landmark-neutral tipe taşı.
- [ ] Canvas class, başlık, toplam story sayısı, loading metni, kamera başlangıcı ve GLB yolu definition'dan gelsin.
- [ ] `src/app/landmarks/[slug]/page.tsx` içinde `const { slug } = await params` kullan; registry dışı değerlerde 404 üret.
- [ ] Her altı URL'yi aç: `/landmarks/hadrian-gate`, `/landmarks/hesapci-street`, `/landmarks/kesik-minare`, `/landmarks/hidirlik-tower`, `/landmarks/yivli-minaret`, `/landmarks/old-marina`.
- [ ] Kişi 2 her URL'de model yükleme, intro, tüm hotspot'lar, reset, mobil scroll/overflow ve geri navigasyonunu test etsin.
- [ ] `pnpm test && pnpm lint && pnpm build && pnpm check:glb` çalıştır.
- [ ] Commit: `feat: support six reusable landmark experiences`

### Task A4: Finish the consumer landing page

**Owner:** Kişi 1 UI, Kişi 2 metin/cihaz QA
**Timebox:** 5 saat
**Files:** Modify `src/app/page.tsx`, `src/app/globals.css`, `src/app/layout.tsx`; optionally create pure presentational files under `src/features/landing/`.

- [ ] Landing'i Hadrian otomatik açılışından çıkar; TouriQR değer önerisi, üç hazır deneyim rotası ve altı landmark kartı göster.
- [ ] Ana CTA `Kaleiçi'ni keşfet`, ikinci CTA `Otel iş ortakları için` olsun; panel henüz yoksa ikinci CTA başlangıçta açıklama bölümüne kayabilir.
- [ ] Üç rotayı Story Bible sırasıyla göster: Quick Discovery, History and Culture, Photo and Sunset.
- [ ] Her landmark kartını `/landmarks/[slug]` adresine bağla.
- [ ] Tüm metinler Türkçe; sahte müşteri, sahte tarama sayısı veya tamamlanmamış B2B özelliği gösterme.
- [ ] 360 px, 390 px, 768 px ve 1440 px genişlikte görsel kontrol yap.
- [ ] Kişi 2 yazım, CTA, kırık link ve 44 px dokunma alanı kontrol listesini tamamlasın.
- [ ] `pnpm test && pnpm lint && pnpm build` çalıştır.
- [ ] Commit: `feat: complete TouriQR consumer landing`

### Task A5: Freeze and disclose the pre-hackathon baseline

**Owner:** Kişi 2 belge/video, Kişi 1 SHA/tag doğrulama
**Timebox:** 90 dakika; en geç 25 Temmuz 11.30
**Files:** Create `docs/hackathon/baseline-disclosure.md`, `acceptance-checklist.md`, `pitch-outline.md`, `demo-script.md`.

- [ ] `baseline-disclosure.md` içine başlangıçta hazır olanları yaz: altı GLB, landing, Story Bible, R3F landmark viewer, tasarım sistemi.
- [ ] Aynı dosyaya başlangıçta olmayanları yaz: Supabase, Auth, partner paneli, kampanya, gerçek QR, hesapsız kampanya akışı, AI rota, scan analytics, deployment.
- [ ] Kişi 2 masaüstü landing, mobil landing ve bir 3D hotspot akışının ekran görüntülerini alsın.
- [ ] Kişi 2 60–90 saniyelik başlangıç videosu kaydetsin; dosyayı repo dışında iki cihazda saklasın.
- [ ] Kişi 1 `pnpm test && pnpm lint && pnpm build && pnpm check:glb` çalıştırıp çıktıyı belgeye eklesin.
- [ ] Temiz tracked worktree doğrula; kullanıcıya ait `docs/3d-gen/README.md` dosyasını baseline commit'e alma.
- [ ] Commit: `docs: freeze pre-hackathon TouriQR baseline`
- [ ] Annotated tag oluştur: `hackathon-start-2026-07-25`.
- [ ] SHA, tag ve saat bilgisini sunumun “Başlangıç” slaydına koy.

---

## Phase B — Hackathon Build, 25 July 12:00 to 26 July 18:00

### Task B0: Open the hackathon delta branch and start the evidence log

**Owner:** İkisi
**Scheduled:** Cumartesi 12.00–12.20

- [ ] Kişi 1 tag'in doğru SHA'yı gösterdiğini doğrulasın ve `codex/hackathon-b2b-ai` dalını tag'den oluştursun.
- [ ] Kişi 2 başlangıç ekranını, saati ve SHA'yı fotoğraflasın.
- [ ] `docs/hackathon/run-of-show.md` içine saat, mevcut durum, sıradaki milestone ve blocker alanlarını aç.
- [ ] Jüri/mentor sorarsa söylenecek tek cümleyi sabitle: “3D kültür deneyimini önceden hazırladık; bu 30 saatte onu otellerin ölçülebilir biçimde dağıtabildiği gerçek B2B ürüne dönüştürüyoruz.”

### Task B1: Add runtime dependencies and safe environment contract

**Owner:** Kişi 1
**Scheduled:** Cumartesi 12.20–13.00
**Files:** Modify `apps/web/package.json`, lockfile; create `.env.example`.

- [ ] Önce güncel Supabase Auth SSR ve OpenAI Structured Outputs dokümanlarını tekrar kontrol et.
- [ ] Çalıştır:

```bash
cd apps/web
pnpm add @supabase/supabase-js @supabase/ssr openai zod qrcode.react
```

- [ ] `.env.example` içine yalnızca şu sözleşmeyi yaz:

```dotenv
NEXT_PUBLIC_APP_URL=http://localhost:3001
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
OPENAI_API_KEY=
OPENAI_ROUTE_MODEL=gpt-5.6-luna
```

- [ ] `.env.local` git tarafından ignore ediliyor mu doğrula.
- [ ] `service_role`, kişisel parola veya gerçek token için repo genelinde `rg` kontrolü yap.
- [ ] `pnpm test && pnpm lint && pnpm build` çalıştır.
- [ ] Commit: `chore: add hackathon platform dependencies`

### Task B2: Create the Supabase schema, RLS and public RPC boundary

**Owner:** Kişi 1 migration, Kişi 2 seed metni karşılaştırma
**Scheduled:** Cumartesi 13.00–15.30
**Files:** Create `supabase/config.toml`, `supabase/migrations/20260725122000_core_platform.sql`, `supabase/seed.sql`, generated `database.types.ts`.

**Database contract:**

```text
partners(id, type, slug, display_name, primary_color, accent_color, active, created_at)
partner_members(partner_id, user_id, role, created_at)
landmarks(id, slug, name, tags, visit_minutes, latitude, longitude, glb_path, experience_slug, published)
landmark_connections(from_landmark_id, to_landmark_id, walking_minutes)
campaigns(id, partner_id, name, slug, welcome_text, active, created_at, updated_at)
campaign_landmarks(campaign_id, landmark_id, sort_hint)
scan_events(id, campaign_id, created_at)
experience_events(id, campaign_id, event_type, landmark_id, created_at)
```

- [ ] Repo root'ta `pnpm dlx supabase init` çalıştır.
- [ ] Migration'da `private` schema ve `private.is_partner_member(uuid)` security-definer helper'ı oluştur; `search_path` değerini sabitle.
- [ ] Sekiz tabloyu foreign key, unique constraint, check constraint ve gerekli index'lerle oluştur.
- [ ] Her public tablo için `enable row level security` ekle.
- [ ] `partners`, `partner_members`, `campaigns`, `campaign_landmarks`, `scan_events`, `experience_events` tablolarında partner sahiplik politikalarını kur.
- [ ] `landmarks` ve `landmark_connections` için yalnız yayınlanmış kültür verisini anonim okumaya aç.
- [ ] `campaigns`, `partners` ve `campaign_landmarks` tablolarını anonim doğrudan okumaya açma.
- [ ] `public.get_public_campaign(p_campaign_slug text) returns jsonb` RPC'si yalnız aktif partner + aktif kampanya + yayınlanmış landmark ID'lerini dönsün.
- [ ] `public.record_scan(p_campaign_slug text)` yalnız geçerli aktif kampanyaya anonim event yazsın.
- [ ] `public.record_experience_event(p_campaign_slug text, p_event_type text, p_landmark_id text default null)` event türünü `route_started`, `landmark_opened`, `route_completed` ile sınırlandırsın ve landmark'ın kampanyada olduğunu doğrulasın.
- [ ] Üç RPC'de `security definer set search_path = public` kullan, varsayılan execute yetkisini geri al, yalnız `anon` ve `authenticated` rollerine gerekli execute yetkisini ver.
- [ ] Event tablolarına anonim doğrudan insert/select politikası ekleme.
- [ ] Seed dosyasına tek demo partner, altı registry landmark'ı, aralarındaki yürüyüş dakika matrisi ve bir aktif örnek kampanya ekle.
- [ ] Kişi 2 seed adları, welcome metni ve altı landmark'ın UI metinleriyle aynı olduğunu kontrol etsin.
- [ ] Docker hazırsa `pnpm dlx supabase start` ve `pnpm dlx supabase db reset` çalıştır; değilse migration'ı linked hackathon projesine önce `db push --dry-run`, sonra `db push` ile uygula.
- [ ] Supabase Dashboard'da iki parola kullanıcısı oluştur; her birini farklı partner'a `partner_members` ile bağla.
- [ ] `pnpm dlx supabase gen types typescript --linked` çıktısını `apps/web/src/lib/supabase/database.types.ts` dosyasına üret.
- [ ] Commit: `feat: add secure Supabase platform schema`

**RLS proof:** A kullanıcısı A kampanyasını görür; B kullanıcısı A kampanya tablosu satırını göremez; anon tabloyu göremez fakat aktif slug için `get_public_campaign` sonucu alır; anon event tablosunu okuyamaz fakat `record_scan` çalıştırabilir.

### Task B3: Wire Supabase SSR and partner authentication

**Owner:** Kişi 1
**Scheduled:** Cumartesi 15.30–17.00
**Files:** Create `src/lib/supabase/client.ts`, `server.ts`, `proxy.ts`, root `proxy.ts`, `src/app/actions/auth.ts`, `src/app/panel/login/page.tsx`.

**Interfaces:**

```ts
export function createClient(): SupabaseBrowserClient;
export async function createServerClient(): Promise<SupabaseServerClient>;
export async function login(_: LoginState, formData: FormData): Promise<LoginState>;
export async function logout(): Promise<void>;
```

- [ ] Login action için önce saf Zod validation testi yaz: bozuk e-posta ve boş parola Supabase çağrısı yapmadan hata döner.
- [ ] Testi eksik action nedeniyle FAIL gör.
- [ ] Supabase resmi Next.js SSR yapısına göre browser client, server client ve token yenileyen `proxy.ts` dosyalarını ekle.
- [ ] Server-side sayfa korumasında `getSession()` sonucuna güvenme; `supabase.auth.getClaims()` ile kullanıcıyı doğrula.
- [ ] `/panel/login` e-posta/parola formunu ve Türkçe hata durumunu ekle.
- [ ] `/panel` sayfasında claims yoksa `/panel/login` adresine yönlendir.
- [ ] Misafir `/`, `/c/*`, `/landmarks/*` rotalarında Auth kontrolü veya login redirect görmemeli.
- [ ] Demo kullanıcıyla giriş/çıkış yap; cookie yenilemesini ve sayfa refresh'ini test et.
- [ ] `pnpm test && pnpm lint && pnpm build` çalıştır.
- [ ] Commit: `feat: add partner authentication`

### Task B4: Build campaign repository, creation form and QR output

**Owner:** Kişi 1 kod, Kişi 2 kampanya girişi/QA
**Scheduled:** Cumartesi 17.00–20.30
**Files:** Create `campaign-contracts.ts`, `campaign-repository.ts`, `CampaignForm.tsx`, `CampaignList.tsx`, `QrCard.tsx`, `src/app/actions/campaigns.ts`; update panel pages.

**Interfaces:**

```ts
export const CampaignInputSchema = z.object({
  name: z.string().trim().min(3).max(80),
  welcomeText: z.string().trim().min(10).max(240),
  landmarkIds: z.array(LandmarkIdSchema).min(2).max(6),
});

export interface CampaignSummary {
  id: string;
  name: string;
  slug: string;
  active: boolean;
  scanCount: number;
  publicUrl: string;
}
```

- [ ] Repository testinde fake Supabase portu kullan: kampanya ve junction insert'i birlikte başarılı; ikinci işlem hatasında temiz hata döner; başka partner ID'si istemciden kabul edilmez.
- [ ] Testi eksik repository nedeniyle FAIL gör.
- [ ] Partner ID'yi formdan alma; authenticated kullanıcının `partner_members` kaydından sunucuda çöz.
- [ ] Slug'ı normalize edilmiş kampanya adı + kısa `crypto.randomUUID()` eki ile sunucuda üret.
- [ ] Campaign ve landmark seçimlerini server action üzerinden Zod ile doğrula ve Supabase'e yaz.
- [ ] `/panel` içinde gerçek kampanya listesi, aktif durum, gerçek scan count, public URL ve `Yeni kampanya` CTA göster.
- [ ] `/panel/campaigns/new` içinde isim, karşılama metni ve altı landmark checkbox'ı göster.
- [ ] `QrCard` içinde `QRCodeSVG` ile `${NEXT_PUBLIC_APP_URL}/c/${slug}` üret; URL kopyalama ve yeni sekmede açma aksiyonu ekle.
- [ ] Kişi 2 “Inno Concept Kaleiçi Keşfi” adlı demo kampanyayı tüm altı landmark ile oluştursun ve refresh sonrası kaldığını doğrulasın.
- [ ] Telefon QR taramasını henüz public sayfa hazır olmadığı için URL'nin doğru açılması seviyesinde test et.
- [ ] `pnpm test && pnpm lint && pnpm build` çalıştır.
- [ ] Commit: `feat: create partner campaigns and QR codes`

**Hard checkpoint — Cumartesi 20.30:** Login, campaign persistence ve QR çalışmıyorsa yeni özellik ekleme. Üçü düzelmeden public akışa geçme.

### Task B5: Build the account-free public campaign and record one scan per session

**Owner:** Kişi 1 kod, Kişi 2 ayrı telefon testi
**Scheduled:** Cumartesi 20.30–23.15
**Files:** Create public page and guest components; create `event-repository.ts` and session helpers.

**Public campaign contract:**

```ts
export interface PublicCampaign {
  id: string;
  slug: string;
  name: string;
  welcomeText: string;
  partner: {
    displayName: string;
    primaryColor: string;
    accentColor: string;
  };
  landmarkIds: LandmarkId[];
}
```

- [ ] RPC mapper testi yaz: geçerli JSON typed contract'a dönüşür; null/inactive kampanya `null` olur; izinli olmayan landmark ID'si reddedilir.
- [ ] `/c/[campaignSlug]` server page içinde `params` değerini await et ve `get_public_campaign` RPC'sini çağır.
- [ ] Geçersiz/inactive slug için login değil, markalı “Bu deneyim şu anda kullanılamıyor” ekranı göster.
- [ ] `PreferenceForm` içine interest chip'leri, 30/60/90 dakika, relaxed/balanced/active ve maksimum 240 karakter isteğe bağlı metin ekle.
- [ ] Formda ad, e-posta, telefon, konum veya kayıt ol alanı bulunmadığını doğrula.
- [ ] İlk açılışta `sessionStorage` anahtarı `touriqr:scan:${slug}` yoksa `record_scan` RPC çağır; başarılı çağrıdan sonra anahtarı yaz. React remount çift sayım yapmamalı.
- [ ] Serbest metni local/session storage'a veya event tablosuna yazma.
- [ ] Kişi 2 iPhone/Android tarayıcıdan QR'ı tarayıp hesapsız karşılama ve formu görsün; ekran videosu alsın.
- [ ] Paneli refresh edip scan count artışını doğrula.
- [ ] `pnpm test && pnpm lint && pnpm build` çalıştır.
- [ ] Commit: `feat: add account-free guest campaign flow`

**Hard checkpoint — Cumartesi 23.15:** QR ayrı telefonda hesapsız açılmıyorsa gece AI işine başlanmaz; önce bu dikey zincir düzeltilir.

### Task B6: Implement the deterministic route engine first

**Owner:** Kişi 1
**Scheduled:** Cumartesi 23.15–Pazar 01.30
**Files:** Create `route-contracts.ts`, `route-engine.ts`, `route-engine.test.ts`.

**Interfaces:**

```ts
export type RouteInterest = "history" | "architecture" | "photo" | "relaxed";
export type RouteDuration = 30 | 60 | 90;
export type WalkingPreference = "relaxed" | "balanced" | "active";

export interface RoutePreferences {
  interests: RouteInterest[];
  durationMinutes: RouteDuration;
  walkingPreference: WalkingPreference;
  freeText?: string;
}

export interface AiRouteSuggestion {
  title: string;
  theme: string;
  landmarkIds: string[];
  estimatedMinutes: number;
  reason: string;
}

export interface GeneratedRoute {
  source: "ai" | "fallback";
  title: string;
  theme: string;
  landmarkIds: LandmarkId[];
  estimatedMinutes: number;
  walkingMinutes: number;
  reason: string;
}
```

- [ ] Önce şu testleri yaz ve FAIL gör:
  - Kampanya dışı AI ID'si rota sonucuna giremez.
  - Tekrarlanan ID tekilleştirilir.
  - Toplam ziyaret + yürüyüş süresi kullanıcının bütçesini aşmaz.
  - Relaxed yürüyüş toplamı 15, balanced 30, active 60 dakikayı aşmaz.
  - Geçersiz AI sonucu deterministic fallback üretir.
  - Aynı giriş aynı fallback sırasını üretir.
  - 30 dakikada en az bir, 60/90 dakikada mümkünse en az iki durak oluşur.
- [ ] Saf `RouteEngine` içinde campaign eligible set, interest skorları, ziyaret süreleri ve connection dakikalarını kullan.
- [ ] En fazla altı landmark olduğu için izinli kombinasyon/permutasyonları deterministik olarak değerlendir; bütçe içindeki en yüksek tema skoru + durak sayısı, eşitlikte daha az yürüyüş, sonra registry sırası kazansın.
- [ ] AI ID'lerini yalnız skor boost'u olarak kullan; fiziksel sıra ve final süre motor tarafından hesaplansın.
- [ ] Connection eksikse ilgili geçişi kullanma; düz çizgi tahmini veya sahte dakika üretme.
- [ ] `freeText` rota motoruna kalıcı state olarak geçmesin; yalnız AI yorumlama katmanının girdisi olsun.
- [ ] `pnpm test -- src/features/routes/route-engine.test.ts` ve tam suite çalıştır.
- [ ] Commit: `feat: add deterministic Kaleici route engine`

- [ ] Kişi 1 01.30'da kodu push etsin ve cihazları şarja bıraksın.
- [ ] İki kişi 01.45–07.00 arasında en az beş saat dinlensin. Bu blok özellik geliştirme için kullanılmaz.

### Task B7: Add the server-only OpenAI route service with structured output

**Owner:** Kişi 1 kod, Kişi 2 sonuç varyasyon testi
**Scheduled:** Pazar 07.00–09.45
**Files:** Create `ai-route-service.ts`, test, `generate-route.ts`, test, API Route Handler.

**Official API shape:** OpenAI Responses API `responses.parse`, `zodTextFormat` ve `response.output_parsed` kullanır. Model environment ile değiştirilebilir; hackathon başlangıç değeri basit sınıflandırma/sıralama işi için `gpt-5.6-luna`dır.

```ts
export const AiRouteSuggestionSchema = z.object({
  title: z.string().min(3).max(80),
  theme: z.string().min(3).max(80),
  landmarkIds: z.array(z.string()).min(1).max(6),
  estimatedMinutes: z.number().int().positive().max(120),
  reason: z.string().min(10).max(240),
});
```

- [ ] `AiRouteService` için OpenAI SDK'yı fake port arkasına al; testte network çağrısı yapma.
- [ ] Önce testleri yaz: parsed çıktı döner; null/refusal/throw geçersiz sayılır; API key yoksa provider çağrısı yapılmadan typed error oluşur.
- [ ] OpenAI client'ı `server-only` modülde, `timeout: 7_000` ve `maxRetries: 1` ile oluştur.
- [ ] System prompt'u kısa tut ve şu sınırları bir kez belirt: sadece verilen ID'ler, tarihsel bilgi üretme, rota sırasını kesin gerçek sayma, strict schema.
- [ ] User input'a yalnız campaign eligible landmark metadata, tag, duration, connection bilgisi ve o anki anonim tercihleri koy.
- [ ] `responses.parse` + `zodTextFormat(AiRouteSuggestionSchema, "kaleici_route")` kullan; browser bundle'a OpenAI import etme.
- [ ] `generateRoute` orchestrator içinde AI başarılıysa sonucu RouteEngine'e ver; AI timeout/throw/invalid ise RouteEngine'i suggestionsız çağır.
- [ ] API yanıtında `source`, rota ve güvenli bir `notice` dön; raw provider cevabı, prompt veya hata stack'i dönme.
- [ ] `POST /api/routes/generate` request body'yi Zod ile doğrula; campaign slug üzerinden Supabase RPC ile eligible havuzu yeniden yükle. İstemcinin gönderdiği landmark listesini güvenme.
- [ ] Hata mesajında API key veya provider ayrıntısı loglama; sunucuda request ID ile kısa diagnostic tut.
- [ ] Kişi 2 aynı kampanyada üç profil çalıştırsın: 30 dk history+relaxed, 60 dk architecture+balanced, 90 dk photo+active. En az iki sonucun sırası veya tema gerekçesi farklı olmalı; hepsi bütçe içinde olmalı.
- [ ] `FORCE_AI_FAILURE=1` yalnız `NODE_ENV !== "production"` iken fallback'i zorlayabilsin; production environment veya UI'a bu toggle'ı ekleme.
- [ ] `pnpm test && pnpm lint && pnpm build` çalıştır.
- [ ] Commit: `feat: generate validated AI-assisted routes`

**Hard checkpoint — Pazar 09.45:** AI için en fazla 90 dakika hata ayıklama bütçesi vardır. Provider hâlâ çalışmıyorsa fallback akışı korunur, OpenAI dashboard/yerel başarılı test kanıtı sunuma alınır ve geri kalan uçtan uca deneyim tamamlanır.

### Task B8: Render the route, persist only session progress and open 3D stops

**Owner:** Kişi 1 UI, Kişi 2 gerçek telefon akışı
**Scheduled:** Pazar 09.45–11.45
**Files:** Create `RouteResult.tsx`, `session-route.ts`, tests; update guest components and event repository.

- [ ] Session serializer testleri yaz: sadece generated route + visited landmark ID'leri saklanır; free text saklanmaz; bozuk JSON temizlenir.
- [ ] Submit sırasında loading, 8 saniye sonrası otomatik fallback ve tekrar deneme davranışını ekle.
- [ ] Rota kartında “AI destekli” veya “Akıllı yedek rota” kaynak etiketi, toplam süre, yürüme süresi, durak sırası ve kısa gerekçe göster.
- [ ] Her stop CTA'sı `/landmarks/${landmarkSlug}?campaign=${campaignSlug}` adresini açsın.
- [ ] Rota oluştuğunda `route_started`, landmark açıldığında `landmark_opened`, kullanıcı son adımı tamamladığında `route_completed` RPC olayını yaz.
- [ ] Query campaign slug yalnız event bağlamı içindir; landmark sayfası public kalır ve Auth istemez.
- [ ] Browser geri tuşunda `sessionStorage` üzerinden aynı rota geri gelsin.
- [ ] Kişi 2 QR'dan başlayıp tercih → rota → ilk 3D hotspot → geri dönüş zincirini tek videoda kaydetsin.
- [ ] `pnpm test && pnpm lint && pnpm build` çalıştır.
- [ ] Commit: `feat: connect guest routes to 3D experiences`

### Task B9: Complete real scan analytics and the partner dashboard

**Owner:** Kişi 1 veri/UI, Kişi 2 sayım kanıtı
**Scheduled:** Pazar 11.45–12.45
**Files:** Update campaign repository, panel page and list; create `scripts/check-rls.mjs`.

- [ ] Partner repository `scan_events` için RLS altında exact count sorgulasın; fake sayı veya client-side increment kullanma.
- [ ] Panel kartında toplam tarama, aktif/pasif durum ve “Son güncelleme” zamanı göster.
- [ ] `check-rls.mjs` iki test hesabıyla A/B kampanya table read/update izolasyonunu, anon public RPC'yi ve anon event table read reddini doğrulasın.
- [ ] Script yalnız `.env.local` içindeki test credentials'ı okusun ve hiçbir credential yazdırmasın.
- [ ] Kişi 2 panel sayısını not etsin, QR'ı yeni private tab/telefon session'ında tarasın, panel refresh sonrası tam +1 kanıtını ekran görüntüsüyle alsın.
- [ ] `pnpm test && pnpm lint && pnpm build` ve RLS scriptini çalıştır.
- [ ] Commit: `feat: show real partner campaign analytics`

### Task B10: Deploy and run cross-device acceptance

**Owner:** Kişi 1 deploy, Kişi 2 acceptance
**Scheduled:** Pazar 12.45–14.30
**Files:** Update `.env.example` if contract changed; fill `acceptance-checklist.md`, `demo-script.md`.

- [ ] Vercel/hosting environment'a beş gerekli değeri ekle: public app URL, Supabase URL, publishable key, OpenAI key ve OpenAI model. Service role ekleme.
- [ ] Supabase Auth redirect/site URL'yi deployed domain ile eşleştir.
- [ ] Remote migration status ve generated types'ın güncel olduğunu doğrula.
- [ ] Production build/deploy tamamlandıktan sonra yeni QR'ı deployed URL ile üret.
- [ ] Kişi 2 acceptance checklist'teki 12 kriteri Safari/Chrome telefon ve masaüstünde tek tek işaretlesin.
- [ ] Deployed ortamda bozuk slug ve bir GLB hata senaryosunu doğrula; AI fallback'i yalnız local development ortamında `FORCE_AI_FAILURE=1` ile doğrula. Network offline için tam uygulama garantisi verme.
- [ ] Console error, yatay overflow, odak görünürlüğü, touch target ve loading state kontrolü yap.
- [ ] Teknik sahibi yalnız blocker/severity-high kabul hatalarını düzeltir; yeni özellik açmaz.
- [ ] Commit: `fix: harden cross-device demo flow`

### Task B11: Freeze features, prepare backup and rehearse the pitch

**Owner:** İkisi
**Scheduled:** Pazar 14.30–17.15

- [ ] 14.30 feature freeze: yeni özellik, yeni tablo ve yeni model yok.
- [ ] Kişi 1 tam doğrulama çalıştır: tests, lint, build, GLB contract, RLS script ve deployed smoke.
- [ ] Kişi 2 deployed ortamda temiz cihazla 2–3 dakikalık kesintisiz backup demo videosu çeksin.
- [ ] Video ve ekran görüntülerini iki telefonda ve bir bulut konumunda sakla.
- [ ] `pitch-outline.md` şu yedi slaytla bitsin: Problem, Misafir sürtünmesi, Otel değeri, Canlı akış, AI güvenlik/fallback, 30 saatlik delta, Genişleme/iş modeli.
- [ ] Mentor notlarından yalnız ürünü netleştiren en fazla üç bulguyu sunuma al; uygulamaya son dakika özellik ekleme.
- [ ] Kişi 2 üç dakikalık pitch'i iki kez zamanlasın; Kişi 1 yalnız 30 saniyelik teknik açıklama ve soru-cevap kısmına girsin.
- [ ] Canlı demo cihaz düzeni: laptop panel açık, telefon QR camera hazır, ikinci tab fallback'e hazır, video çevrimdışı erişilebilir.
- [ ] 17.15 final commit: `docs: finalize TouriQR hackathon demo evidence`
- [ ] Final SHA ve deploy URL'yi başlangıç SHA'sıyla aynı slaytta göster.

### Task B12: Final presentation run-of-show

**Owner:** Kişi 2 konuşur, Kişi 1 laptop/teknik soru
**Scheduled:** Pazar 17.15–18.00 prova; 18.00 sonrası final

```text
00:00–00:25  Problem: otel misafiri Kaleiçi'nde ne yapacağını hızlı seçemiyor.
00:25–00:50  Çözüm: otel tek QR ile markalı, hesapsız, kişiselleştirilmiş deneyim sunuyor.
00:50–01:25  Laptop: otel panelinde kampanya oluştur ve QR'ı göster.
01:25–02:05  Telefon: QR tara, tercihleri seç, AI rotasını üret.
02:05–02:30  İlk durakta 3D hikâyeyi aç.
02:30–02:45  Laptop: scan count'un arttığını göster.
02:45–03:00  Delta ve genişleme: bugün otel; yarın hostel, acente, belediye, müze.
```

- [ ] Sunucu gecikirse 5 saniye bekle, ikinci kez tıklama yapma; fallback otomatik devreye girsin.
- [ ] Canlı ağ koparsa 10 saniye içinde backup videoya geç ve “aynı deployed akışın biraz önce alınmış kaydı” diye açıkla.
- [ ] AI sorusunda şu sınırı söyle: “Model seçim yapıyor; doğrulama, zaman hesabı ve kültürel içerik deterministik ve küratörlü.”
- [ ] Önceden hazırlık sorusunda başlangıç belgesini ve iki SHA'yı göster; hiçbir şeyi gizleme.

---

## Kişi 2 — Exact Checklist

Bu bölüm teknik olmayan ekip üyesine doğrudan verilir.

### Cumartesi

- [ ] 12.00: Başlangıç SHA/tag ekran görüntüsü al ve `baseline-disclosure.md` ile eşleştir.
- [ ] 12.20: Sunum dosyasında yedi boş slaytı aç; hazır ürün ekran görüntülerini ilk üç slayta yerleştir.
- [ ] 13.30: Seed sheet'teki partner/kampanya/landmark isimlerini Story Bible ile kelime kelime karşılaştır.
- [ ] 15.00: Supabase panelinde sadece teknik sahibinin gösterdiği tabloların oluştuğunu görsel olarak doğrula; veri/policy değiştirme.
- [ ] 16.30: Mentor görüşmesinde üç soru sor: “Otel bunu neden masaya koyar?”, “Hangi metrik pilot kararını verir?”, “Misafirin QR'dan vazgeçtiği an neresi olur?”
- [ ] Her mentor cevabını `kanıt / öneri / P0-P1-P2` formatıyla yaz; P0 ancak canlı demo zincirini etkiliyorsa kullan.
- [ ] 18.30: Demo kampanya metnini forma gir; landmark seçimlerini altı kutuyla karşılaştır.
- [ ] 20.15: Panel refresh sonrası kampanyanın kaldığını ve QR URL'sinin slug ile eşleştiğini kontrol et.
- [ ] 21.30: QR'ı ayrı telefonda tara; giriş ekranı çıkarsa anında blocker bildir.
- [ ] 22.30: 30, 60, 90 dakika form seçeneklerinin ve tüm interest chip'lerinin çalıştığını kontrol et.
- [ ] 23.00: İlk QR videosu, panel görüntüsü ve güncel test notunu iki konuma yedekle.

### Pazar

- [ ] 08.15: Üç test profili için beklenen tercihleri hazırla; aynı serbest metni tekrar kullanma.
- [ ] 09.15: Üç AI sonucunda sadece izinli landmark'ların, bütçe içi sürenin ve anlamlı Türkçe gerekçenin olduğunu kontrol et.
- [ ] 10.15: Rota sonucu → landmark → hotspot → geri dönüş akışını Safari ve Chrome'da dene.
- [ ] 11.45: Panel scan sayısını yaz, yeni session QR tara, +1 sonucunu belgeye ekle.
- [ ] 12.30: Geçersiz QR slug, zorlanmış AI failure ve bir reload senaryosunu test et.
- [ ] 13.30: Acceptance checklist'te kırmızı kalan her satırı ekran görüntüsüyle teknik sahibine ver.
- [ ] 14.30: Backup demo videosunu kesintisiz çek; bildirimleri ve telefon kilidini kapat.
- [ ] 15.00: Sunum metnini tamamla; teknik jargonları “otel değeri / misafir kolaylığı / ölçülebilir etki” diline çevir.
- [ ] 15.45: Üç dakikalık pitch'i iki kez zamanla; 03:00'ı geçen cümleleri sil.
- [ ] 16.30: Laptop şarj, telefon şarj, QR basılı/kayıtlı, hotspot tab'ı, fallback tab'ı ve video kontrolü yap.
- [ ] 17.15: Son provada yalnız demo sırasını uygula; yeni metin ve özellik ekleme.

## Cut Order if Time Slips

Süre kayarsa özellikler şu sırayla kesilir:

1. Animasyon/polish ve dashboard görsel süsleri.
2. Kampanya active toggle düzenleme ekranı; seed aktif kampanya korunur.
3. Gelişmiş event türleri; gerçek scan count korunur.
4. Çoklu kampanya düzenleme; create + list + QR korunur.
5. Altı landmark'ın hepsini final rotada gösterme; tümü hazır kalır fakat canlı demoda en güçlü üçü kullanılır.

Kesilmeyecekler: hesapsız QR açılışı, Supabase persistence, partner Auth/RLS, deterministic route, normal AI sonucu, AI fallback, bir 3D durak, gerçek scan count ve başlangıç/final beyanı.

## Final Verification Commands

Run from `apps/web` unless noted:

```bash
pnpm test
pnpm lint
pnpm build
pnpm check:glb
node scripts/check-rls.mjs
```

Run from repository root:

```bash
pnpm dlx supabase migration list
git status --short
git log --oneline --decorate -12
```

Expected: tüm testler PASS, lint 0 error, production build başarılı, altı GLB PASS, RLS senaryoları PASS, migration local/remote eşleşmiş, yalnız bilinçli dosyalar tracked değişiklikte ve final SHA başlangıç tag'inden ileride.

## Reference Notes Verified on 22 July 2026

- Next.js 16 Route Handlers `app` altında `route.ts` kullanır; dynamic page params Promise'dır ve await edilmelidir.
- [Supabase Next.js SSR rehberi](https://supabase.com/docs/guides/auth/server-side/creating-a-client?queryGroups=framework&framework=nextjs) `@supabase/ssr`, browser/server client ayrımı, root `proxy.ts` ve server korumasında `getClaims()` kullanımını önerir.
- [Supabase RLS rehberi](https://supabase.com/docs/guides/database/postgres/row-level-security) `TO anon/authenticated`, `(select auth.uid())`, ownership policy, `security_invoker` view ve exposed schema dışında security-definer policy helper yaklaşımını açıklar.
- [OpenAI Structured Outputs rehberi](https://developers.openai.com/api/docs/guides/structured-outputs) JavaScript'te `openai.responses.parse`, `zodTextFormat` ve `response.output_parsed` biçimini gösterir.
- Model yalnız öneri katmanıdır; kültürel gerçek ve son rota hesabı uygulamanın küratörlü/deterministik katmanlarında kalır.
