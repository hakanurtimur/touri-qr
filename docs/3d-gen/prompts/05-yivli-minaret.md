# Yivli Minaret — final 3D Gen production prompt

```text
ASSET:
yivli-minaret.glb — History and Culture route Seljuk finale. Antalya Kaleiçi'ndeki present-day Yivli Minare'yi mobile-ready glTF 2.0 premium stylized heritage asset olarak üret. Hikâye, ağır kare taş tabandan sekiz ritmik tuğla yive, ölçülü mavi/turkuaz çini izlerine ve şerefe-üst gövde-konik külah dizisine yükselen ince silüet üzerinden okunacak. Çevredeki külliye, çatı, bitki, insan, gökyüzü ve kent dokusu GLB'ye alınmayacak.

REFERANSLAR:
1. ref-01-yivli-front.jpg
2. ref-02-yivli-flutes.jpg
3. ref-03-yivli-side-depth.jpg
4. ref-04-yivli-material.jpg
5. ref-05-yivli-current-state.jpg

ÖLÇÜ:
Durum: VERIFIED height + REFERENCE_CALIBRATED base
Genişlik: REFERENCE_CALIBRATED. Yalnız referans 1, 3 ve 5'teki square footprint, iki görünür base face ve square-to-fluted transition ilişkisinden kalibre et; metre cinsinden numeric base width'i ölçülü blockout kaydında zorunlu olarak yaz.
Derinlik: REFERENCE_CALIBRATED. Taban kare kalacak; aynı onaylı referans setinden metre cinsinden numeric base depth kaydet. Perspektif yakınsamasını, komşu camiyi, çatıları veya zemini ölçü kabul etme.
Yükseklik: VERIFIED 38 m. En alttaki modellenmiş taş footingle konik külah/finial mimari envelope'unun tepesi arasındaki overall height tam 38 m olacak.
Doğrulanmış anchor: Antalya Büyükşehir Belediyesi Kaleiçi envanteri overall height değerini 38 m olarak verir. Base width ve depth VERIFIED değildir; referans 1, 3 ve 5'ten REFERENCE_CALIBRATED numeric değerler blockout gate kaydına girmeden materyal veya export aşamasına geçme. Başka boyut icat etme.
1 Blender Unit = 1 metre
Blender Z-up kullanılacak; root Three.js için elle döndürülmeyecek.

BİREBİR KORU:
- 38 m'lik tall slender silhouette'i, ağır kare taş tabandan hafifleyen tuğla gövdeye geçişi ve crown'un yapıya oranını koru.
- Referanslarda doğrulanan sekiz ana yivin sayısını, eşit aralıklı ritmini, convex projection'ını, valley depth'ini ve shaft boyunca kesintisiz yükselişini koru. Generic düz cylinder üretme.
- Kare stone base, eğimli/katmanlı brick transition, panelled ara zone, circular collar ve fluted shaft seating ilişkisini referans 1, 3 ve 5'e göre koru.
- Turkuaz ve mavi çiniyi yalnız referans 2 ve 4'te görülen restrained traces ve panel alanlarında tut; yeni continuous band, tam motif veya fantasy Seljuk kaplama üretme.
- Balkonun corbel/cornice profili, parapet ritmi, cylindrical upper shaft, conical cap ve finial oranlarını current referans 1 ve 5'e göre koru.
- Warm brick, açık taş taban, soluk Horasan mortar ve ölçülü turquoise contrast ilişkisini koru; fotoğraf ışığı veya gökyüzü rengini albedoya bake etme.

DEĞİŞTİRİLEBİLİR:
- Tek tek tuğla, çok küçük mortar kırığı, chip, stain, salt variation ve tile loss geometri olmayacak; 2K vertical atlas albedo/normal/roughness detail'ine sadeleştirilecek.
- Tiny balcony ornament yalnız silhouette ve focus okumalarını bozmayacak ölçüde basitleştirilebilir; balcony profile ve crown proportions değiştirilemez.
- Külliye, cami, kubbe, çatı, avlu, ağaç, lamba, insan, tabela ve kent dokusu üretilmeyecek. Yalnız yapının zemine oturmasını sağlayan en küçük footprint cue tutulabilir ve yeni named story mesh oluşturmayacak.
- Referanslardaki okunabilir veya aşınmış yazı, kitabe ve dini metin üretilmeyecek; panel derinliği ve material breakup soyut tutulacak.

MODÜLER PARÇALAR:
- yivli_minaret_root: tek root; world origin'de, scale 1/1/1, rotation 0/0/0 ve temiz transformlarla.
- mesh_stone_base: kare stone footing, ağır base mass, brick transition ve panelled lower zone; shaft ile birleştirme.
- mesh_fluted_shaft: sekiz ana flute'un silhouette-bearing gerçek geometrisi, valley depth ve upper termination; individual brick geometry üretme.
- mesh_tile_accents: yalnız doğrulanmış restrained blue/turquoise traces; ayrı seçilebilir fakat yüzeyden kopuk, kalın applique veya floating decal olmayacak.
- mesh_balcony: corbel/cornice support, balcony ring ve parapet rhythm; üst gövdeyle birleştirme.
- mesh_upper_shaft: balcony üstündeki kısa cylindrical brick shaft; cap ve balcony'den ayrı seçilebilir.
- mesh_conical_cap: conical cap ve restrained finial envelope; hareketli, açılır veya fantasy ornament olmayacak.
- hotspot_stone_base: Empty; kare taban ve transition önünde, mesh içine gömülmeden erişilebilir konumda.
- focus_stone_base: Empty; stone footing, iki base face ve fluted transition'ı düşük üç-çeyrek kadrajda birlikte gösterecek hedef.
- hotspot_fluted_shaft: Empty; mid-shaft önünde, flute surface içine gömülmeden.
- focus_fluted_shaft: Empty; flute geometry, valley shadow ve shaft rhythm'i okunur kılan yukarı yönlü hedef.
- hotspot_tile_accents: Empty; doğrulanmış tile trace alanı önünde, görünür marker olmadan.
- focus_tile_accents: Empty; warm brick, mortar ve restrained turquoise contrast'ı okunur kılan yakın hedef; readable text kadraja zorlanmayacak.
- hotspot_balcony_and_crown: Empty; balcony altı/crown story bölgesini işaretleyen, mesh içine gömülmeyen erişilebilir konum.
- focus_balcony_and_crown: Empty; balcony, mesh_upper_shaft ve mesh_conical_cap oranlarını birlikte gösteren hedef.
- Tüm hotspot ve focus öğeleri render edilmeyen Empty transform node olacak. Bu altı mesh ve sekiz Empty dışında yeni mesh, hotspot, focus, pivot, optional veya motion node'u ekleme.

HAREKETLER:
- Asset tamamen statik olacak.
- GLB içine keyframe animation, morph target, procedural motion veya physics ekleme.
- İçteki doksan basamaklı merdiveni, stairwell'i, oda, kapı, balcony access veya explorable interior üretme.
- Balcony, upper shaft, cap veya finial için pivot, dönüş, açılma, sway ya da başka runtime hareketi ekleme.

MATERYALLER:
- mat_warm_brick: ana brick rengi #A9573F, metallic 0, roughness 0.78. Individual bricks ve mortar breakup vertical atlas normal/roughness detail'i olacak; her tuğlayı mesh yapma.
- mat_stone_base: stone base rengi #9B866B, metallic 0, roughness 0.86. Footing, pale stone band ve gerekli transition stone için kullan; fotoğraf gölgesi veya sarı güneş bake etme.
- mat_tile_accent: tile rengi #2E8B8B, metallic 0, roughness 0.48. Yalnız restrained blue/turquoise evidence alanlarında; temiz yeni seramik, emissive, gloss coat veya continuous band üretme.
- Gerekirse dördüncü materyal yalnız conical cap için reference-matched opaque dark metal/roof family olabilir ve materyal gate'inde ayrıca onaylanacak. Toplam en fazla dört materyal; şeffaflık, emissive, hotspot glow veya UI materyali yok.

THREE.JS KURALLARI:
- Blender Light, kamera, floor veya background ekleme.
- Tüm hotspot ve focus noktalarını tam verilen adlarla Empty node olarak oluştur; görünür marker geometry üretme.
- Root world origin'de olacak; scale 1/1/1, rotation 0/0/0 ve transformlar temiz olacak.
- Tüm mesh ve material adları anlamlı, ASCII lowercase snake_case olacak; .001 benzeri suffix bırakma.
- Stone base, fluted shaft, tile accents, balcony, upper shaft ve cap bağımsız seçilebilir story mesh'leri olacak; tüm kuleyi tek mesh'e birleştirme.
- Negatif scale kullanma. Normaller dışa dönük, UV'ler atlas içinde çakışmasız, tangent data glTF uyumlu olacak.
- Focus node'ları kamera değildir; yalnız konum ve yön taşıyan Empty transformlardır.
- Asset exterior-only olacak; invisible stair, room, balcony floor access, door thickness veya internal shell üretme.

OPTİMİZASYON:
- Hedef maksimum triangle: 80k
- Texture çözünürlüğü: 2K vertical atlas
- En fazla dört materyal.
- Sekiz flute silhouette ve balcony/cap profile için yeterli radial segmentation ayır; individual brick, mortar, tile chip ve micro-ornament için triangle harcama.
- Flutes gerçek geometry olacak; individual bricks albedo/normal/roughness detail'i olacak.
- Görünmeyen iç geometri, stair interior, külliye, mosque, roofscape, çevre veya foundation volume üretme.
- Bevel'ları yalnız stone base corners, transition, flute edges, balcony silhouette ve cap profile için seçici tut; aşırı subdivision kullanma.

EXPORT:
- glTF 2.0 binary GLB
- Texture'lar embedded
- Kamera, ışık, floor ve background yok
- Node ve material isimlerini koru
- Static exterior-only asset; animation track, morph target, pivot, stair interior veya runtime mechanism yok
- Bounding box overall height tam 38 m olacak; numeric REFERENCE_CALIBRATED base width ve depth blockout gate kaydında bulunacak
- 80k triangle, 2K vertical atlas ve maximum four materials limitlerini doğrula
- Ben "hazır" demeden export alma

ONAY KAPILARI:
1. Referans kilidi: beş attachment'ı sırayla onaylat. Referans 1 ve 5'in current silhouette, balcony ve cap authority; referans 2'nin flute geometry; referans 3'ün base/side transition; referans 4'ün brick/turquoise material detail kaynağı olduğunu kaydet.
2. Ölçülü blockout ve bounding box: overall height'ı tam 38 m doğrula. Base width ve depth'i yalnız referans 1, 3 ve 5'ten REFERENCE_CALIBRATED numeric metre değerleri olarak kaydet; square footprint, eight-flute rhythm, base transition ve slender silhouette onaylanmadan materyale geçme.
3. Modüler parça ve node hiyerarşisi: altı zorunlu mesh ile sekiz zorunlu hotspot/focus Empty node'u outliner görünümüyle onaylat; extra mesh, pivot, optional node, animation, morph veya interior olmadığını göster.
4. Materyal görünümü: #A9573F / metallic 0 / roughness 0.78 brick, #9B866B / metallic 0 / roughness 0.86 stone ve #2E8B8B / metallic 0 / roughness 0.48 tile hedeflerini; restrained tile placement, 2K vertical atlas ve maximum four materials sınırını onaylat.
5. GLB export: 38 m height, kaydedilmiş numeric base width/depth, 80k triangle, 2K atlas, en fazla dört materyal, clean root transforms, exact node names, geometry flutes, texture-detail bricks, static exterior-only state ve embedded textures kontrollerinden sonra ayrıca onaylat.

KESİNLİKLE YAPMA:
- Generic smooth cylindrical minaret, yanlış flute count/rhythm, shallow painted grooves veya flute yerine normal-map-only çözüm üretme.
- 38 m overall height anchor'ını değiştirme; base width/depth için desteklenmeyen sayı icat etme veya square base'i yuvarlaklaştırma.
- Tile coverage'ı büyütme; continuous blue band, complete invented mosaic, bright cyan glaze, fantasy Seljuk ornament veya readable religious text ekleme.
- Balcony/cap oranlarını değiştirme; oversized balcony, onion dome, bulbous crown, fantasy spire, antenna, flag, speaker, cable veya modern fixture ekleme.
- Stair interior, door, room, balcony access, explorable interior, moving part, pivot, animation, morph target veya physics ekleme.
- Tüm yapıyı tek mesh yapma; zorunlu story mesh'lerini birleştirme veya zorunlu Empty node'lardan birini atlama.
- İnsan, hayvan, mosque, dome, roof, tree, lamp, sign, fence, street furniture, neighboring building, sky, mountain, sea, ground plane, camera, light veya background ekleme.
- Dört materyal sınırını aşma; 2K'dan büyük texture, transparency, emissive, baked light, UI marker veya hotspot glow ekleme.
- Fotoğraf perspektifini, lens convergence'ı, sky color, hard shadow, white balance veya vegetation occlusion'ı architectural form ya da albedo olarak kopyalama.
- Root'u Three.js Y-up için elle 90 derece çevirme.
```
