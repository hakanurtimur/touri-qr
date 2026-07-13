# Kesik Minare — final 3D Gen production prompt

```text
ASSET:
kesik-minare.glb — multi-period history landmark. Antalya Kaleiçi'ndeki Şehzade Korkut Camii / Kesik Minare'nin yalnızca güncel, post-restoration dış cephesini mobile-ready glTF 2.0 heritage asset olarak üret. Varlık, aynı alanın farklı dönemlerde yeniden yorumlanması hikâyesini masonry katmanları, kemerli açıklıklar, güncel minare, avlu kenarı ve korunan taşlar üzerinden anlatacak. Premium stylized heritage realism, temiz yumuşak bevel'lar ve ölçülü yüzey varyasyonu kullan. Beş attachment'ın tamamı 1 Mart 2022 restorasyon tamamlanmasından sonraki aynı görünür duruma aittir; pre-restoration ve post-restoration formları hiçbir koşulda birleştirme.

REFERANSLAR:
1. ref-01-kesik-front.jpg
2. ref-02-kesik-arches.jpg
3. ref-03-kesik-side-depth.jpg
4. ref-04-kesik-material.jpg
5. ref-05-kesik-current-state.jpg

ÖLÇÜ:
Durum: REFERENCE_CALIBRATED
Genişlik: Yalnız beş onaylı post-restoration görünüşün ortak perspektif eşleştirmesinden türet; ölçülü blockout onayında metre cinsinden sayısal bounding box genişliğini kaydet.
Derinlik: Referans 3'teki yan duvar, çatı/eave kalınlığı ve avlu kenarını diğer onaylı görünüşlerle çapraz eşleştir; ölçülü blockout onayında metre cinsinden sayısal bounding box derinliğini kaydet.
Yükseklik: Güncel ana kütle-minare oranını ve referans 1, 4 ve 5'teki tam minare profilini eşleştir; ölçülü blockout onayında metre cinsinden sayısal bounding box yüksekliğini kaydet.
Doğrulanmış anchor: Onaylı kaynaklarda üretime aktarılabilecek destekli sayısal yapı ölçüsü yoktur. Desteksiz sayı veya tahmini boyut icat etme. Onaylı blockout aşamasında width/depth/height için üç sayısal metre değeri zorunlu bounding box olarak kaydedilmeden materyal aşamasına geçme ve export alma.
1 Blender Unit = 1 metre
Blender Z-up kullanılacak; root Three.js için elle döndürülmeyecek.

BİREBİR KORU:
- Güncel post-restoration silüeti koru: tamamlanmış ana kütle ve kiremit roofline ile taş minare gövdesi, balkon, üst şaft, konik cap ve finial tek güncel form olarak okunacak.
- Minarenin ana kütleye göre konumunu, yükselme oranını, taban/tuğla geçişini ve çatı çizgisiyle overlap ilişkisini referans 1, 4 ve 5'e göre koru.
- Referans 2 ve 3'te görülen kemerli açıklıkları, açıklıkların duvar kalınlığını ve ana kütle üzerindeki ritmini koru; yeni kapı veya açık iç mekân icat etme.
- Pale onarılmış taş ile daha koyu yaşlı taş/tuğla bölgeleri arasındaki görünür masonry transitions ve katman okunurluğunu koru.
- Avlu kenarını, yapı duvarı ile arkeolojik alan arasındaki seviye ilişkisini ve hikâye için gerekli sınırlı display-stone grubunu koru.
- Beş referansın ortak güncel durumunu tek gerçeklik kaynağı kabul et; özellikle referans 5 current-condition önceliğine sahiptir.

DEĞİŞTİRİLEBİLİR:
- Tek tek taş sayısı, küçük çipler, yüzey lekeleri, çok küçük oyma ve derz kırılmaları silüeti veya story focus okumalarını değiştirmeden normal/roughness dokusuna sadeleştirilebilir.
- Görünmeyen çatı yüzeyleri, non-story interior structure ve referanslarda doğrulanmayan arka yüz ayrıntıları azaltılabilir veya hiç üretilmeyebilir.
- Avludaki minor objects azaltılacak; yalnız mesh_courtyard ve hikâyeyi destekleyen sınırlı mesh_display_stones tutulacak.
- Fotoğraflardaki insan, hayvan, araç, kamera, kablo, lamba, korkuluk, tabela, yazı, mağaza, masa, şemsiye, bitki ve komşu binalar geçici çevre verisidir; asset geometrisine veya materyaline aktarılmayacak.

MODÜLER PARÇALAR:
- kesik_minare_root: tek root; world origin'de, scale 1/1/1, rotation 0/0/0 ve temiz transformlarla.
- mesh_main_mass: güncel tamamlanmış dış yapı kütlesi, referanslarda görünür roofline taşıyıcı formu ve yalnız dış kabuk; minare, kemer ve avlu ile birleştirme.
- mesh_masonry_layers: ana kütlede ve minare tabanında okunması gereken pale restored limestone, aged stone ve brick transition bölgelerini bağımsız seçilebilir story mesh'i olarak tut.
- mesh_arched_openings: referanslarda görülen dış kemerli açıklıkların jamb, arch ring, recess ve görünür duvar kalınlığı; açık interior üretmeden ana kütleden ayrı seçilebilir tut.
- mesh_minaret_shaft: taş minare gövdesi ile referanslarda görünür alt brick transition; balkon ve cap ile birleştirme.
- mesh_minaret_balcony: balkon parapeti, taş konsol/muqarnas ritmi ve okunur underside silüeti; şafttan ayrı seçilebilir mesh.
- mesh_minaret_cap: balkon üstü kısa şaft, güncel konik metal külah ve finial; eski truncated top üretme ve ayrı historic alternatif ekleme.
- mesh_courtyard: yapıya bitişik sınırlı avlu zemini, edge/seviye geçişi ve story framing için gerekli dış alan; tam sokak veya full floor üretme.
- mesh_display_stones: referans 2 ve resmi koruma anlatımında doğrulanan sınırlı kataloglanmış taş fragmanı grubu; her taşı yüksek detaylı ayrı asset yapma.
- hotspot_layered_site: Empty; ana kütlede restored ve aged masonry geçişlerini birlikte işaretleyen, mesh içine gömülmeyen erişilebilir konum.
- focus_layered_site: Empty; mesh_main_mass ve mesh_masonry_layers katmanlarını tek üç-çeyrek kadrajda ayıran hedef.
- hotspot_arched_openings: Empty; ana dış kemer ritminin önünde, açıklık içine veya duvara gömülmeden.
- focus_arched_openings: Empty; mesh_arched_openings recess ve duvar kalınlığını insan göz hizasında okunur kılan yakın hedef.
- hotspot_minaret_memory: Empty; minare tabanının önünde erişilebilir, mesh_minaret_shaft, mesh_minaret_balcony ve mesh_minaret_cap ortak hikâyesini temsil eden konum.
- focus_minaret_memory: Empty; güncel minareyi ana kütle ve roofline ile birlikte, aşırı perspektif bozulması olmadan yukarı yönlü çerçeveleyen hedef.
- hotspot_courtyard_stones: Empty; avlu kenarında, display-stone grubuna yakın fakat hiçbir taşın veya zeminin içine gömülmeyen konum.
- focus_courtyard_stones: Empty; mesh_courtyard, mesh_display_stones ve bitişik masonry ilişkisinin aynı kadrajda okunmasını sağlayan hedef.
- Tüm hotspot ve focus öğeleri render edilmeyen Empty transform node olacak. Bu zorunlu Story Bible node'ları dışında yeni mesh, hotspot, focus, pivot, optional veya hareket node'u ekleme.

HAREKETLER:
- Asset tamamen statik olacak.
- GLB içine keyframe animasyon ekleme.
- Historic-state morph, pre/post-restoration geçişi, yıkılma/yeniden kurulma animasyonu veya alternatif tarihsel form oluşturma.
- Door animation, kapı kanadı hareketi, pivot, açılma-kapanma mekanizması veya explorable interior oluşturma.
- Worship animation, ibadet eden insan, ziyaretçi, kalabalık, ezan/ışık efekti, procedural hareket, fizik veya herhangi bir runtime motion ekleme.

MATERYALLER:
- mat_main_limestone: ana limestone rengi #BFA57D, metallic 0, roughness 0.82. Pale restored taş ile doğal sıcak varyasyonu tek atlas içinde ölçülü albedo, normal ve roughness farklarıyla ver; fotoğraf ışığını bake etme.
- mat_aged_stone: daha koyu aged stone rengi #786A5B, metallic 0, roughness 0.9. Derin birleşim, yaşlı taş ve brick-transition maskelerini gerçek katman sınırlarıyla tut; tüm duvarı kirli kahverengiye boyama.
- mat_roof_wood_accents: roof tile, konik metal cap ve zorunlu küçük wood/metal accents renklerini yalnız referanslara göre eşleştirilen tek atlas/material slotunda çöz; yeni tarihsel renk şeması icat etme. Stone ve brick metallic 0 kalacak.
- Toplam en fazla dört materyal kullan. 1K varsayılan atlas içinde okunurluk sağlanıyorsa ek slot açma; dördüncü slot ancak onaylı legibility review ile zorunluysa kullanılabilir.
- Şeffaf materyal kullanma. Hotspot rengi, rim, glow veya seçili durum materyali GLB içine eklenmeyecek; uygulama render edecek.
- Baked lighting, yönlü gölge gradyanı, gökyüzü yansıması, fotoğrafa ait sert ışık lekesi veya lens etkisini albedo'ya gömme.

THREE.JS KURALLARI:
- Blender Light, kamera, floor veya background ekleme.
- hotspot ve focus adlarıyla tanımlanmış tüm noktaları Empty node olarak oluştur; görünür marker geometrisi üretme.
- Root world origin'de olacak; scale 1/1/1, rotation 0/0/0 ve transformlar temiz olacak.
- Tüm mesh ve material adları anlamlı, ASCII lowercase snake_case olacak; sayısal otomatik suffix bırakma.
- Uygulama highlight'ı named story mesh'leri üzerinden vereceği için ana kütle, masonry katmanları, arched openings, minaret shaft/balcony/cap, courtyard ve display stones bağımsız seçilebilir kalacak. Tüm yapıyı tek mesh'e birleştirme.
- Negatif scale kullanma. Normalleri dışa dönük, UV'leri atlas içinde çakışmasız ve tangent verisini glTF uyumlu tut.
- Fokuslar kamera değildir; yalnız konum ve yön taşıyan Empty transformlardır.
- Asset exterior-only olacak. Arched recess için yalnız dışarıdan görünür gerekli kalınlığı üret; ziyaretçi erişimi, oda, ibadet mekânı, iç çatı veya görünmeyen interior modelleme.

OPTİMİZASYON:
- Hedef maksimum triangle: 80k
- Texture çözünürlüğü: 1K default atlas. Yalnız masonry atlası onaylı legibility review'da yakın story focus için yetersiz bulunursa 2K'ya yükselt; review olmadan 2K kullanma.
- En fazla dört materyal.
- Tekrar eden kemer taşı, balkon ritmi ve sınırlı display-stone parçalarını modüler veya instance-friendly kur; final exportta zorunlu node adlarını koru.
- Görünmeyen iç geometri, kapalı interior, tam sokak, komşu bina, tam arkeoloji parkı veya doğrulanmayan arka cephe üretme.
- Küçük stone chips, mortar kırılımları, brick yüzeyleri ve yaşlanma izlerini geometri yerine normal/roughness dokusuna taşı.
- Bevel'ları yalnız silüet, arch recess, balcony ve yakın story focus okumaları için seçici tut; aşırı subdivision kullanma.

EXPORT:
- glTF 2.0 binary GLB
- Texture'lar embedded
- Kamera, ışık, floor ve background yok
- Node ve material isimlerini koru
- Static asset; animation track, morph target ve pivot yok
- Onaylı blockout kaydında metre cinsinden sayısal width/depth/height bounding box bulunmadan export alma
- Ben "hazır" demeden export alma

ONAY KAPILARI:
1. Referans kilidi: beş attachment'ın tamamının 1 Mart 2022 sonrası aynı `post-restoration` durumu gösterdiğini; truncated historic shaft, ruined roof, scaffolding veya pre-restoration form içermediğini onaylat.
2. Ölçülü blockout ve bounding box: yalnız onaylı current-condition setten kalibre edilen metre cinsinden üç sayısal değer olarak width, depth ve height bounding box'ını kaydet; ana kütle-minare oranını, roofline'ı, arched opening ritmini ve avlu kenarını onaylat. Üç sayısal değer kaydedilmeden sonraki kapıya geçme.
3. Modüler parça ve node hiyerarşisi: sekiz zorunlu mesh ve sekiz zorunlu hotspot/focus Empty node'unu outliner görünümüyle; pivot, morph, animation ve historic alternatif node'u olmadığını ayrıca onaylat.
4. Materyal görünümü: #BFA57D / metallic 0 / roughness 0.82 limestone ile #786A5B / metallic 0 / roughness 0.9 aged stone hedeflerini, reference-matched accents'i, 1K default atlası ve maksimum dört materyali onaylat; yalnız yetersiz legibility kanıtlanırsa 2K'yı ayrıca onaylat.
5. GLB export: gate 2'deki sayısal width/depth/height kaydını tekrar doğrula; 80k triangle, texture/material bütçeleri, temiz root transform, zorunlu node adları, exterior-only static state, embedded texture ve tek post-restoration form kontrollerinden sonra ayrıca onaylat.

KESİNLİKLE YAPMA:
- Havada duran çizgi, desteksiz dekorasyon, görünür UI marker veya referansta olmayan çevre prop'u ekleme.
- Pre-restoration ve post-restoration formları birleştirme; eski truncated minareti güncel cap ile aynı modelde, alternatif mesh'te, LOD'da, morph'ta veya animation state'te tutma.
- Roman temple, Byzantine church, ruined mosque, missing roof, missing tower, açık arkeolojik harabe, scaffolding veya referansta görünmeyen tarihsel rekonstrüksiyon üretme.
- Historic-state morph, yıkılma/restoration animasyonu, door animation, kapı pivotu, worship animation, insan, ziyaretçi veya kalabalık ekleme.
- Onaylanmış current references dışında width, depth, height, duvar kalınlığı veya minare oranı için desteklenmeyen sayısal ölçü icat etme.
- Onaylı blockoutta üç sayısal metre değeri olarak width/depth/height bounding box kaydedilmeden materyal üretimine veya exporta geçme.
- Tüm yapıyı tek parça mesh yapma; named story parçalarını birleştirme.
- Gereksiz wireframe, aşırı küçük geometri, görünmeyen iç mekân, tam ibadet alanı veya ziyaretçi erişimi üretme.
- İnsan, hayvan, araç, kamera, kablo, lamba, korkuluk, tabela, yazı, mağaza, masa, şemsiye, yoğun bitki, komşu ev, sokak veya fantasy ornament ekleme.
- Story Bible'da karşılığı olmayan hotspot, focus, pivot, optional node, morph veya hareket ekleme.
- Dört materyal sınırını aşma; review olmadan 2K texture, şeffaf materyal, baked light, kamera, ışık, floor veya background ekleme.
- Root'u Three.js Y-up için elle 90 derece çevirme.
- Referanslardaki lens distorsiyonunu, perspektif eğrilmesini, geçici gölgeleri, gökyüzü rengini veya modern güvenlik ekipmanını mimari forma ya da albedo'ya dönüştürme.
```
