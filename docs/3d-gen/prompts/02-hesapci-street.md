# Hesapçı Street — final 3D Gen production prompt

```text
ASSET:
hesapci-street.glb — shared atmosphere vignette and visual transition between Kaleiçi landmarks. Antalya'daki Hesapçı Sokak'ın güncel mimari dilinden türetilen, mobile-ready glTF 2.0 bir heritage street vignette üret. Sahne antik ana hareket hattını çağrıştıran kısa ve hafif kıvrımlı bir yürüyüş koridoru ile iki ya da üç tarihî ev ritmini anlatacak; tek bir gerçek sokak parçasının ölçülü kopyası veya tarihsel rekonstrüksiyonu olmayacak. Premium stylized-realism kullan ve referanslardaki ortak güncel taş, sıva, ahşap çıkma, balkon ve kiremit çatı dilini koru.

REFERANSLAR:
1. ref-01-hesapci-front.jpg
2. ref-02-hesapci-facade-detail.jpg
3. ref-03-hesapci-side-depth.jpg
4. ref-04-hesapci-material.jpg
5. ref-05-hesapci-current-state.jpg

ÖLÇÜ:
Durum: VIGNETTE_TARGET
Genişlik: 24 m hedef zarf
Derinlik: 18 m hedef zarf
Yükseklik: en fazla 12 m
Doğrulanmış anchor: 24 m genişlik, 18 m derinlik ve 12 m maksimum yükseklik onaylı storytelling envelope değerleridir; tam gerçek Hesapçı Sokak ölçüsü iddiası değildir. Blockout bu zarfın içinde kalacak ve sınır bitişleri varsayılan kameradan görünmeyecek.
1 Blender Unit = 1 metre
Blender Z-up kullanılacak; root Three.js için elle döndürülmeyecek.

BİREBİR KORU:
- Kısa taş yürüyüş koridorunun okunaklı, hafif kıvrımlı leading line'ını ve göz hizasında kesintisiz ilerleme duygusunu koru.
- Sokağı çerçeveleyen iki yan ev ile kıvrım sonunda görünen üçüncü evden oluşan iki/üç-house ritmini koru; tam sokak bloğu üretme.
- Alt katlarda sıcak sıva ile taş/masonry ağırlığını, dar sokak ölçeğini ve yapıların koridora yakınlığını koru.
- Üst katların sokağa doğru projeksiyonunu, timber-influenced volume dilini, bay window derinliğini ve küçük balkonlarla kurduğu gölge ritmini koru.
- Terracotta kiremit çatıların birbirini izleyen silüetini ve farklı evleri tek eski-kent roofline'ında birleştiren ritmi koru.
- Referansların ortak güncel durumunu koru; antik yol, kayıp cephe, fantasy Osmanlı evi veya referansta olmayan tarihsel katman icat etme.

DEĞİŞTİRİLEBİLİR:
- Pencere sayısı, kepenk paneli sayısı, avlu derinliği ve silüeti etkilemeyen küçük cephe bölmeleri mobile bütçe için azaltılabilir.
- Bitki, saksı ve sokak lambası sayısı sadeleştirilebilir; toplamda az sayıda, yapıya temas eden ve yürüyüş hattını kapatmayan destekleyici detay kullan.
- Evlerin görünmeyen arka yüzleri, çatı altı ve iç mekânları üretilmeyecek; world boundary'yi gizlemek için yalnız gerekli dış kabuk derinliği tutulacak.
- Fotoğraflardaki insan, ürün, mobilya, tabela, yazı, tente, klima, çöp kutusu, tactile strip, araç ve geçici ticari kurulumlar çevre referansıdır; modele aktarılmayacak.

MODÜLER PARÇALAR:
- hesapci_street_root: tek root; world origin'de, scale 1/1/1, rotation 0/0/0 ve temiz transformlarla.
- mesh_street_base: 24 m x 18 m zarf içinde vignette'in görünmeyen taşıyıcı tabanı ve world-boundary kırılımı; görünür full floor üretme.
- mesh_stone_paving: kıvrımlı yürüyüş hattının ayrı seçilebilir taş kaplaması; ev tabanlarıyla birleştirme.
- mesh_house_left: sol taraftaki sıcak masonry alt kat ve ona ait ana ev kütlesi; diğer evlerden ayrı seçilebilir.
- mesh_house_right: sağ taraftaki sıcak masonry alt kat ve ona ait ana ev kütlesi; diğer evlerden ayrı seçilebilir.
- mesh_house_end: kıvrım sonunda yürüyüş hattını sonlandıran üçüncü, daha küçük ev kütlesi; dünya sınırını örtecek fakat koridoru kapatmayacak.
- mesh_timber_upper: üç evdeki timber-influenced projecting upper-floor volume'ları ortak story grubu altında, ayrı geometri adalarıyla tut.
- mesh_bay_windows: projeksiyon derinliği, yan dönüşleri, çerçeveleri ve opaque dark window yüzeyleri okunur olan bay window grubu.
- mesh_balconies: yalnız referans diline uyan küçük balkon döşeme ve korkulukları; desteksiz veya aşırı süslü balkon üretme.
- mesh_tile_roofs: tüm terracotta roof planes, seçici kalınlık ve ana ridge/eave silüeti; her kiremiti ayrı geometri yapma.
- hotspot_ancient_axis: Empty; kıvrımlı yürüyüş hattının başlangıç bölümünde, paving içine gömülmeden ve kullanıcı erişimine açık konumda.
- focus_ancient_axis: Empty; göz hizasında yürüyüş hattının kıvrımını ve mesh_house_end yönünü aynı kadraja alan hedef.
- hotspot_house_layers: Empty; sol ve sağ ev ritmini birlikte temsil eden, koridorun merkezinden erişilebilir konumda.
- focus_house_layers: Empty; mesh_house_left, mesh_house_right ve mesh_house_end katmanlarını aynı kompozisyonda ayıran hafif off-axis hedef.
- hotspot_timber_and_bay: Empty; seçilen ana projecting upper floor'un önünde, mesh içine gömülmeden.
- focus_timber_and_bay: Empty; mesh_timber_upper, mesh_bay_windows ve mesh_balconies derinliğini hafif yukarı açıyla okunur kılan hedef.
- hotspot_roofline: Empty; yürüyüş hattından erişilebilir, roof mesh'lerinden uzakta ve çatı ritmini temsil eden konumda.
- focus_roofline: Empty; mesh_tile_roofs ritmini gösterirken vignette'in boş world boundary'sini açığa çıkarmayan geri çekilmiş hedef.
- Tüm hotspot ve focus öğeleri render edilmeyen Empty transform node olacak. Story Bible düğümleri dışında yeni mesh, hotspot, focus, pivot, optional veya hareket node'u ekleme.

HAREKETLER:
- Asset tamamen statik olacak.
- GLB içine keyframe animasyon ekleme.
- P0 kapsamında kapı veya kepenk hareketi yoktur; kapı kanadı, shutter leaf, pivot node'u ya da runtime açılma-kapanma mekanizması oluşturma.
- Bitki, tabela, lamba, balkon, pencere, kapı ve çatı için fizik, sway, rüzgâr veya procedural hareket ekleme.

MATERYALLER:
- mat_paving_stone: ana renk #9A8873, metallic 0, roughness 0.9. Taş aralıkları ve küçük aşınma farklarını tek atlasın albedo, normal ve roughness kanallarında ver; fotoğraftaki ıslak yansımayı bake etme.
- mat_warm_plaster_stone: ana renk #C8AC7E, metallic 0, roughness 0.8. Sıva ve sıcak masonry varyasyonunu aynı material/atlas slotunda ölçülü maskele; cepheleri fotoğraf renklerine göre ayrı materyallere bölme.
- mat_timber_windows: timber ana rengi #5A3C2A, metallic 0, roughness 0.78. Ahşap çerçeve, upper volume ve balkonlarda kullan. Pencere yüzeyleri aynı material slotunun özel koyu atlas bölgesinde #1B2022 hedefi, metallic 0 ve roughness map ile koyu yansımalı görünecek; alpha 1.0, OPAQUE mode, transmission 0 olacak. Şeffaf cam, alpha blend, alpha mask veya iç mekân görünümü kullanma.
- mat_terracotta_roof: ana renk #A9573F, metallic 0, roughness 0.82. Kiremit tekrarını normal/roughness dokusunda çöz; yalnız ridge, eave ve ana silüet kırılımlarını geometri yap.
- Tam olarak bu dört material slotunu kullan ve toplam dört materyali aşma. Ayrı beşinci window material, prop material veya hotspot/glow material oluşturma.
- Hotspot rengi, rim, glow veya seçili durum materyali GLB içine eklenmeyecek; uygulama render edecek. Baked lighting, yönlü gölge gradyanı ve fotoğrafa ait geçici ışık lekelerini albedo'ya gömme.

THREE.JS KURALLARI:
- Blender Light, kamera, floor veya background ekleme.
- hotspot ve focus adlarıyla tanımlanmış tüm noktaları Empty node olarak oluştur; görünür marker geometrisi üretme.
- Root world origin'de olacak; scale 1/1/1, rotation 0/0/0 ve transformlar temiz olacak.
- Tüm mesh ve material adları anlamlı, ASCII lowercase snake_case olacak; sayısal otomatik suffix bırakma.
- Uygulama highlight'ı named mesh grupları üzerinden vereceği için street base, paving, üç ev, timber upper volumes, bay windows, balconies ve roofs bağımsız seçilebilir kalacak. Tüm sahneyi tek mesh'e birleştirme.
- Negatif scale kullanma. Normalleri dışa dönük, UV'leri 1K atlas içinde çakışmasız ve tangent verisini glTF uyumlu tut.
- Fokuslar kamera değildir; yalnız konum ve yön taşıyan Empty transformlardır.
- Kapı ve kepenkler mesh_house_left, mesh_house_right veya mesh_house_end üzerinde statik, düşük detaylı facade öğeleri olabilir; ayrı hareketli node veya pivot olmayacak.
- Pencere yüzeyleri opak ve koyu olacak; Three.js material alphaMode OPAQUE, opacity 1 ve transparent false olacak.

OPTİMİZASYON:
- Hedef maksimum triangle: 60k
- Texture çözünürlüğü: tek 1K atlas; zorunlu olmayan ayrı texture seti açma.
- En fazla dört materyal; pencere koyuluğunu ayrı materyal yerine mat_timber_windows atlas bölgesiyle çöz.
- Tekrar eden pencere, eave, balkon korkuluğu ve tile ritmini modüler veya instance-friendly kur; final exportta zorunlu story node adlarını koru.
- Görünmeyen iç geometri, kapalı interior, tam avlu, tam sokak bloğu veya arka cephe üretme.
- Küçük taş derzlerini, ahşap damarını, sıva kırılmalarını ve kiremit tekrarını geometri yerine normal/roughness dokusuna taşı.
- Bevel'ları yalnız silhouette, bay-window depth ve yakın story focus okumaları için seçici tut; aşırı subdivision kullanma.

EXPORT:
- glTF 2.0 binary GLB
- Texture'lar embedded
- Kamera, ışık, floor ve background yok
- Node ve material isimlerini koru
- Static asset; animation track yok
- Ben "hazır" demeden export alma

ONAY KAPILARI:
1. Referans kilidi: beş attachment'ın sırasını, reference 5'in current-condition önceliğini ve transient ticari öğelerin dışarıda bırakılmasını onaylat.
2. Ölçülü blockout ve bounding box: 24 m genişlik, 18 m derinlik, 12 m maksimum yükseklik zarfını; kıvrımlı walking line'ı ve iki/üç-house ritmini onaylat.
3. Modüler parça ve node hiyerarşisi: tüm named mesh, hotspot ve focus node'larını outliner görünümüyle; pivot ve motion node'u olmadığını ayrıca onaylat.
4. Materyal görünümü: dört PBR materyalin renk/roughness hedeflerini, 1K atlası ve pencerelerin mat_timber_windows içinde opaque dark reflection olarak çözüldüğünü onaylat.
5. GLB export: triangle/material/texture bütçeleri, temiz root transform, zorunlu node adları, static state, opaque windows ve embedded texture kontrollerinden sonra ayrıca onaylat.

KESİNLİKLE YAPMA:
- Havada duran çizgi, desteksiz balkon, anlamsız çıkma veya yürüyüş hattını kapatan dekorasyon.
- Referansta olmayan tarihsel rekonstrüksiyon, görünür Roma yolu icadı, fantasy Osmanlı evi, kale duvarı veya anıtsal yapı ekleme.
- Tam gerçek Hesapçı Sokak, tam street block, bitişsiz çevre, uzak şehir silüeti veya boş world boundary'yi gösteren sahne üretme.
- P0 kapı/kepenk hareketi, pivot, keyframe, fizik, sway veya herhangi bir runtime motion ekleme.
- Tüm sahneyi tek parça mesh yapma; named story parçalarını birleştirme.
- Gereksiz wireframe, aşırı küçük geometri, görünmeyen interior veya kapalı iç mekân üretme.
- İnsan, hayvan, araç, scooter, ürün, masa, sandalye, çöp kutusu, klima, tactile strip, marka, okunabilir tabela/yazı, yoğun bitki veya aşırı prop ekleme.
- Şeffaf pencere, alpha glass, transmission, görünen interior, beşinci window material veya dört materyal sınırını aşan prop material ekleme.
- Story Bible'da karşılığı olmayan hotspot, focus, pivot, optional node veya hareket ekleme.
- Baked light, kamera, ışık, floor, background ya da UI marker ekleme.
- Root'u Three.js Y-up için elle 90 derece çevirme.
- Referanslardaki lens distorsiyonunu, perspektif eğrilmesini, insan ölçeği öğelerini, ıslak yansımayı veya geçici gölgeleri mimari forma ya da albedo'ya dönüştürme.
```
