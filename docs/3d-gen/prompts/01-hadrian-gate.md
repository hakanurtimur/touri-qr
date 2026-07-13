# Hadrian's Gate — final 3D Gen production prompt

```text
ASSET:
hadrian-gate.glb — all-route hero threshold. Antalya'daki güncel Hadrian Kapısı'nı, modern Antalya'dan tarihî Kaleiçi ve antik Attaleia'ya geçiş hikâyesini taşıyan, mobile-ready glTF 2.0 heritage hero asset olarak üret. Çıktı premium stylized-realism çizgisinde, tarihsel olarak saygılı ve üç çeyrek ön görünüşte hemen tanınabilir olacak. Referansların tamamı 20 Şubat 2022 tarihli aynı fotoğraf oturumuna aittir; bu ortak mevcut durum tek görsel gerçeklik kaynağıdır.

REFERANSLAR:
1. ref-01-hadrian-front.jpg
2. ref-02-hadrian-front-detail.jpg
3. ref-03-hadrian-side-depth.jpg
4. ref-04-hadrian-material.jpg
5. ref-05-hadrian-current-state.jpg

ÖLÇÜ:
Durum: REFERENCE_CALIBRATED
Genişlik: Beş onaylı görünüşten perspektif eşleştirmeyle türet; ölçülü blockout onayında nihai sayısal bounding box genişliğini kaydet.
Derinlik: Yan profil, kemer altı ve geçiş görünüşlerinden türet; ölçülü blockout onayında nihai sayısal bounding box derinliğini kaydet.
Yükseklik: yaklaşık 8 m
Doğrulanmış anchor: yayımlanmış yaklaşık 8 m yapı yüksekliği düşey kalibrasyon anchor'ıdır; genişlik ve derinlik onaylı çoklu görünüşlerden buna oranlanacak.
1 Blender Unit = 1 metre
Blender Z-up kullanılacak; root Three.js için elle döndürülmeyecek.

BİREBİR KORU:
- Üç ayrı kemerin ritmini, açıklık oranlarını ve güncel tam silüeti koru.
- Ön ve arka cephe sütun ritmini, sütun aralıklarını, başlık-korniş ilişkisini ve cephedeki törensel tekrar duygusunu koru.
- Kemer altı geçiş derinliğini, görünen tonoz/soffit kalınlığını ve üç açık geçidin taş yol ile ilişkisini koru.
- Sol ve sağ iki kuleyi, kapıyı çerçeveleyen kütle ve yükseklik ilişkileriyle koru.
- Üst taş kütleyi ve üç açıklığı tek cephede birleştiren yatay mimari ağırlığı koru.
- Güncel durumu koru: üç geçit görünür biçimde açık olacak; kapı kanadı, kapı yaprağı veya kapatma mekanizması olmayacak.

DEĞİŞTİRİLEBİLİR:
- Silüeti ve hikâye odaklarını değiştirmeyen mikro taş çipleri, küçük lekeler ve çok küçük oyma ayrıntıları normal ve roughness dokularına sadeleştirilebilir.
- Görünmeyen arka duvar ayrıntısı ve referanslarda doğrulanmayan iç geometri azaltılabilir.
- Çevresel ağaç, insan, araç, tabela, korkuluk, bina ve sokak mobilyaları üretilmeyecek; yalnız yapıya bağlı taş yol eşiği tutulacak.

MODÜLER PARÇALAR:
- hadrian_gate_root: tek root; world origin'de, scale 1/1/1, rotation 0/0/0 ve temiz transformlarla.
- mesh_gate_body: kemerleri taşıyan ana taş gövde ve yalnız referanslarda görünen bağlayıcı kütle.
- mesh_arch_left: sol kemer açıklığı ve görünür soffit geometrisi; diğer kemerlerle birleştirme.
- mesh_arch_center: merkez kemer açıklığı ve görünür soffit geometrisi; diğer kemerlerle birleştirme.
- mesh_arch_right: sağ kemer açıklığı ve görünür soffit geometrisi; diğer kemerlerle birleştirme.
- mesh_columns_front: ön cephedeki tüm sütunları tek mantıksal grup altında, ayrı okunabilir geometri adalarıyla tut.
- mesh_columns_back: arka cephedeki tüm sütunları ön gruptan ayrı tut ve arka ritmi koru.
- mesh_upper_structure: üç açıklığı birleştiren üst yatay taş kütle, korniş ve ana ornament bantları.
- mesh_stone_path: yalnız kapı eşiği ve geçişte görünen taş yol; tam çevre zemini üretme.
- mesh_tower_left: sol çerçeve kulesi; kapı gövdesinden ayrı seçilebilir mesh.
- mesh_tower_right: sağ çerçeve kulesi; kapı gövdesinden ayrı seçilebilir mesh.
- hotspot_triple_arches: Empty; üç açıklığın ortak görsel merkezinde, cepheden erişilebilir konumda.
- focus_triple_arches: Empty; üç kemeri simetrik ve aynı kadraja alan near-frontal hedef.
- hotspot_columns: Empty; ön sütun ritmini işaretleyen, cephe önünde çakışmasız konum.
- focus_columns: Empty; ön ve arka sütun derinliğini ayıran hafif off-axis hedef.
- hotspot_upper_structure: Empty; merkez kemerin üstündeki yatay taş kütlenin görsel merkezinde.
- focus_upper_structure: Empty; korniş ve üst ornament bantlarını okunur kılan yükseltilmiş hedef.
- hotspot_city_threshold: Empty; merkez geçidin taş yol eşiğinde, hiçbir mesh içine gömülmeden.
- focus_city_threshold: Empty; alçak açıdan merkez kemerin içinden Kaleiçi yönüne bakan hedef.
- hotspot_towers: Empty; iki kuleyi ortak hikâye öğesi olarak temsil eden cephe merkezli erişim noktası.
- focus_towers: Empty; iki kuleyi ve üç kemeri birlikte çerçeveleyen geniş hedef.
- Tüm hotspot ve focus öğeleri render edilmeyen Empty transform node olacak. Story node'ları dışında yeni hotspot, focus, pivot veya hareket node'u ekleme.

HAREKETLER:
- Asset tamamen statik olacak.
- GLB içine keyframe animasyon ekleme.
- Kapı kanadı, gate leaf, door pivot veya icat edilmiş kapanma mekanizması oluşturma.
- Gerçek runtime hareketi yoktur; pivot node'u oluşturma.

MATERYALLER:
- mat_warm_stone: ana taş rengi #C8AC7E, metallic 0, roughness 0.72-0.88. Referanslardaki açık mermer ve sıcak taş çeşitliliğini tek atlas içinde ölçülü albedo, normal ve roughness varyasyonuyla ver; dramatik renk kayması yapma.
- mat_deep_crevice: derin oyuk ve birleşim rengi #6F6255, metallic 0, roughness 0.85. Karanlığı gerçek geometri birleşimleri ve dokusal crevice maskesiyle sınırla; kirli siyah boyama yapma.
- Toplam en fazla altı materyal kullan. Stone ve brick metallic değeri 0 olacak.
- Şeffaf materyal kullanma. Hotspot rengi, rim, glow veya seçili durum materyali GLB içine eklenmeyecek; uygulama render edecek.
- Baked lighting, yönlü gölge gradyanı veya fotoğrafa ait ışık lekesini albedo'ya gömme.

THREE.JS KURALLARI:
- Blender Light, kamera, floor veya background ekleme.
- hotspot ve focus adlarıyla tanımlanmış tüm noktaları Empty node olarak oluştur; görünür marker geometrisi üretme.
- Root world origin'de olacak; scale 1/1/1, rotation 0/0/0 ve transformlar temiz olacak.
- Tüm mesh ve material adları anlamlı, ASCII lowercase snake_case olacak; sayısal otomatik suffix bırakma.
- Uygulama highlight'ı named mesh grupları üzerinden vereceği için her story mesh'i bağımsız seçilebilir bırak.
- Kemerler ayrı; sütunlar ön ve arka cephe grupları halinde; kuleler ayrı; ana gövde ve üst yapı ayrı kalacak. Tüm yapıyı tek mesh'e birleştirme.
- Negatif scale kullanma. Normalleri dışa dönük, UV'leri atlas içinde çakışmasız ve tangent verisini glTF uyumlu tut.
- Fokuslar kamera değildir; yalnız konum ve yön taşıyan Empty transformlardır.

OPTİMİZASYON:
- Hedef maksimum triangle: 150k
- Texture çözünürlüğü: tek 2K hero atlas; zorunlu olmayan ayrı texture seti açma.
- En fazla altı materyal.
- Tekrar eden sütun ve ornament parçalarını modüler veya instance-friendly kur; final exportta node adlarını koru.
- Görünmeyen iç geometri üretme. Ancak üç geçitte referanslarda açıkça görünen soffit, tonoz, yan yüz ve taş yol derinliğini koru.
- Küçük yontu, çatlak, çip, leke ve roughness kırılımlarını geometri yerine normal/roughness dokusuna taşı.
- Bevel'ları silüet ve yakın odak okumaları için seçici tut; aşırı subdivision kullanma.

EXPORT:
- glTF 2.0 binary GLB
- Texture'lar embedded
- Kamera, ışık, floor ve background yok
- Node ve material isimlerini koru
- Static asset; animation track yok
- Ben "hazır" demeden export alma

ONAY KAPILARI:
1. Referans kilidi: beş attachment'ın aynı 20 Şubat 2022 mevcut durumunu ve kullanım sırasını onaylat.
2. Ölçülü blockout ve bounding box: yaklaşık 8 m yükseklik anchor'ıyla genişlik/derinlik oranlarını ve nihai sayısal bounding box'ı onaylat.
3. Modüler parça ve node hiyerarşisi: tüm named mesh, hotspot ve focus node'larını outliner görünümüyle onaylat.
4. Materyal görünümü: iki ana taş hedefini, atlası, roughness aralıklarını ve maksimum altı materyali onaylat.
5. GLB export: bütçe, transform, node adı, open-passage durumu ve embedded texture kontrollerinden sonra ayrıca onaylat.

KESİNLİKLE YAPMA:
- Havada duran çizgi veya desteksiz dekorasyon.
- Referansta olmayan tarihsel rekonstrüksiyon, eksik üst kat tamamlama, tam antik sur veya fantasy ornament.
- Kapı kanadı, kapı yaprağı, kapalı geçit, door pivot veya icat edilmiş hareket mekanizması.
- Tüm yapıyı tek parça mesh yapma; named story parçalarını birleştirme.
- Gereksiz wireframe, aşırı küçük geometri veya görünmeyen iç mekân üretme.
- İnsan, araç, scooter, tabela, yazı, trafik, ağaç, modern çevre binası, korkuluk, UI marker veya green-screen nesnesi üretme.
- Story Bible'da karşılığı olmayan hotspot, focus veya hareket ekleme.
- Baked light, kamera, ışık, floor, background ya da şeffaf materyal ekleme.
- Root'u Three.js Y-up için elle 90 derece çevirme.
- Referanslardaki lens distorsiyonunu, perspektif eğrilmesini, insan ölçeği öğelerini veya geçici gölgeleri mimari forma dönüştürme.
```
