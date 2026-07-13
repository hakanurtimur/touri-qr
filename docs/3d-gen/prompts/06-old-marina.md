# Old Marina — final 3D Gen production prompt

```text
ASSET:
old-marina.glb — Photo and Sunset living-harbor finale. Antalya Kaleiçi'ndeki present-day Old Marina'nın mobile-ready glTF 2.0 premium stylized heritage vignette'ini üret. Okunaklı yarım daire basin, iki taraflı açık giriş, iki breakwater leading line'ı, sıcak duvar-su ilişkisi, sade docks, iki küçük local-style boat ve ölçülü mast ritmi Photo and Sunset rotasının yaşayan liman finalini kuracak. Bu sahne tam kentin, tam limanın veya tarihsel rekonstrüksiyonun modeli değildir.

REFERANSLAR:
1. ref-01-marina-front.jpg
2. ref-02-marina-breakwater.jpg
3. ref-03-marina-side-depth.jpg
4. ref-04-marina-material.jpg
5. ref-05-marina-current-state.jpg

ÖLÇÜ:
Durum: VIGNETTE_TARGET
Genişlik: 36 m hedef zarf
Derinlik: 30 m hedef zarf
Yükseklik: en fazla 10 m built height
Doğrulanmış anchor: 36 m genişlik, 30 m derinlik ve 10 m maksimum built height onaylı representative harbor-slice envelope değerleridir; gerçek limanın veya kaynaklarda anlatılan yaklaşık 110 m'lik gerçek girişin ölçekli kopyası değildir. Blockout ve tüm görünür geometri bu zarf içinde kalacak.
1 Blender Unit = 1 metre
Blender Z-up kullanılacak; root Three.js için elle döndürülmeyecek.

BİREBİR KORU:
- Elevated hero açıdan tek bakışta okunan yarım daire basin silüetini ve korunaklı natural-cove hissini koru.
- Açık denize yönelen iki taraflı girişi, giriş ağzının iki kıyı/breakwater ucu tarafından açıkça tanımlanmasını ve her iki breakwater'ın yönlendirici çizgisini koru.
- Warm wall fragments ile opaque deep-blue water arasındaki doğrudan temas, kot farkı ve çevreleyen cliff-edge katmanını koru.
- Low docks, iki küçük local-style boat ve ölçülü mast ritmiyle yaşayan marina karakterini koru; excursion boat, luxury yacht veya superyacht ölçeğini modele taşıma.
- Referans 5'in August 2025 open-marina durumunu current-state authority olarak koru. Referans 2 ve 3 yalnız stable breakwater ve depth evidence'tır; eski dock veya boat yerleşimini kopyalama.
- Model sunset ve blue-hour ışığını uygulamadan alacak; fotoğraf gölgesi, güneş yönü, sky color veya reflection'ı albedo'ya bake etme.

DEĞİŞTİRİLEBİLİR:
- Tekne sayısı ikiye, dock furniture minimuma ve distant building/cliff detail yalnız silhouette'i taşıyan sade edge masses'a indirilebilir.
- Wall stone joints, timber grain, hull seams, ropes ve küçük metal fittings 1K atlas normal/roughness detail'ine sadeleştirilebilir.
- Basin dışındaki city blocks, tam sur hattı, beach, vegetation, road ve görünmeyen cliff yüzleri üretilmeyecek.
- Su yoğunluğu tek low-density proxy plane'e indirilecek; ripple, foam, wake ve wave biçimi geometri olmayacak.
- Fotoğraflardaki insanlar, bayraklar, yazılar, marka/tekne adları, araçlar, canopy'ler, can simitleri ve geçici berth clutter modele aktarılmayacak.

MODÜLER PARÇALAR:
- old_marina_root: tek root; world origin'de, scale 1/1/1, rotation 0/0/0 ve temiz transformlarla.
- mesh_harbor_basin: 36 m x 30 m zarf içindeki okunaklı yarım daire basin taşıyıcı formu; görünür full-city floor veya gerçek 110 m giriş üretme.
- mesh_cliff_edges: yalnız hero ve side-depth kadrajlarını kapatan sade cliff/old-town edge masses; 10 m built-height sınırını aşma.
- mesh_breakwater_left: girişin sol tarafındaki restrained breakwater leading line; mesh_harbor_basin ve karşı tarafla birleşmeden ayrı seçilebilir.
- mesh_breakwater_right: girişin sağ tarafındaki restrained breakwater leading line; iki taraflı açık girişi tamamlayan ayrı seçilebilir parça.
- mesh_wall_fragments: surviving warm wall cues; breakwater'larla ilişki kuracak fakat tam sur veya entrance tower oluşturmayacak.
- mesh_docks: az sayıda low-profile dock plane ve taşıyıcı; furniture, railing, sign, lamp veya branded berth prop içermez.
- mesh_water_proxy: basin içinde tek low-density opaque water plane; yalnız mat_water_proxy kullanır ve uygulama materyaliyle değiştirilecektir.
- pivot_boat_01_bob: boat 01 waterline center'da Empty pivot; mesh_boat_01 doğrudan child olacak.
- mesh_boat_01: küçük low-detail local-style masted craft; pivot_boat_01_bob child'ı. Hull ve cabin sade, okunaklı ve passenger/excursion boat ölçeğinden küçük olacak.
- mesh_masts: boat 01'in ayrı seçilebilir birkaç sade mast/spar geometrisi; mesh_boat_01 child'ı olacak. Böylece pivot_boat_01_bob hareketini tekneyle birlikte devralır. Boat 02 mast'sız küçük open craft olarak kalacak; hiçbir mast root veya dock altında bırakılmayacak.
- pivot_boat_02_bob: boat 02 waterline center'da Empty pivot; mesh_boat_02 doğrudan child olacak.
- mesh_boat_02: küçük low-detail open local craft; pivot_boat_02_bob child'ı. Luxury motor yacht, passenger boat veya branded vessel üretme.
- hotspot_natural_cove: Empty; yarım daire basin'i temsil eden, su düzlemi içine gömülmeyen erişilebilir transform.
- focus_natural_cove: Empty; mesh_harbor_basin ve mesh_cliff_edges katmanlarını elevated three-quarter framing içinde birlikte okutan hedef.
- hotspot_breakwaters: Empty; iki breakwater arasındaki açık girişin marina tarafında, geometriye gömülmeden.
- focus_breakwaters: Empty; mesh_breakwater_left, mesh_breakwater_right ve mesh_wall_fragments leading line'larını birlikte gösteren hedef.
- hotspot_historic_entrance: Empty; kayıp kule ve zincirin tarihsel giriş konumunu yalnız transform olarak işaretler; görünür marker veya reconstructed mesh değildir.
- focus_historic_entrance: Empty; iki giriş tarafını aynı kadraja alan ve app-only historical overlay'e hedef olabilen transform; tower, chain veya gate geometrisi içermez.
- hotspot_living_marina: Empty; docks ve iki küçük boat ile erişilebilir su kenarı kompozisyonunu temsil eder.
- focus_living_marina: Empty; mesh_docks, iki boat pivot hierarchy'si ve mesh_masts ritmini aynı kadrajda gösteren water-level hedef.
- Zorunlu hierarchy: pivot_boat_01_bob > mesh_boat_01 > mesh_masts; pivot_boat_02_bob > mesh_boat_02. Tüm hotspot ve focus öğeleri render edilmeyen Empty transform node olacak. Story Bible düğümleri dışında yeni mesh, hotspot, focus, pivot, optional veya hareket node'u ekleme.

HAREKETLER:
- Harbor basin, cliffs, breakwaters, walls, docks ve water proxy statik olacak.
- GLB içine keyframe animasyon ekleme; animation clip, track, baked bob, morph veya physics ekleme.
- Runtime only: uygulama pivot_boat_01_bob ve pivot_boat_02_bob üzerinde çok hafif Three.js local Y translation ile bob, local X rotation ile pitch ve local Z rotation ile roll uygulayabilir.
- Her pivot teknesinin waterline center'ında author edilecek; eksenler local transformla çalışacak. Root'a, mesh'e veya world axis'e doğrudan motion yazma.
- mesh_masts mesh_boat_01 altında kalacak ve boat 01 motion'ını otomatik devralacak. Mast, dock, rope, wall, water veya cliff için bağımsız sway ekleme.

MATERYALLER:
- mat_water_proxy: ana renk #176B87, metallic 0, roughness 0.35, alpha 1.0, OPAQUE mode, transmission 0. mesh_water_proxy üzerinde tek water slotu; uygulama yükleme sonrası runtime water material ile değiştirecek. Transparency, refraction, foam veya baked reflection ekleme.
- mat_wall_stone: ana renk #A98F6D, metallic 0, roughness 0.88. mesh_harbor_basin, mesh_cliff_edges, mesh_breakwater_left, mesh_breakwater_right ve mesh_wall_fragments için warm stone/rock varyasyonlarını aynı atlas slotunda ölçülü maskele.
- mat_wood_boat_dock: ana renk #6A4934, metallic 0, roughness 0.75. mesh_docks, iki boat'ın wood bölgeleri ve mesh_masts için kullan; metal hardware için ayrı materyal açma.
- mat_boat_accent: ana renk #D8D1C2, metallic 0, roughness 0.7. İki küçük hull/cabin accent'i için kullan; branding, text veya çok renkli tour-boat palette ekleme.
- Tam olarak bu dört material slotunu kullan ve toplam dört materyali aşma. Water proxy materyali dört slotun içindedir; app replacement beşinci GLB materyali değildir.
- Hotspot rengi, glow, outline, sunset light veya selection material GLB içine eklenmeyecek; uygulama render edecek.

THREE.JS KURALLARI:
- Blender Light, kamera, floor veya background ekleme.
- hotspot_* ve focus_* noktalarını Empty node olarak oluştur; görünür marker geometrisi üretme.
- pivot_boat_01_bob ve pivot_boat_02_bob gerçek waterline center'da, temiz local eksenlerle olacak; hareketli mesh'ler ilgili pivotun child'ı kalacak.
- Root world origin'de olacak; scale 1/1/1, rotation 0/0/0 ve transformlar temiz olacak. Root'u veya scene'i Three.js Y-up için elle çevirme.
- Uygulamanın değiştireceği proxy materyalini tam olarak mat_water_proxy, proxy mesh'i tam olarak mesh_water_proxy olarak adlandır.
- Tüm mesh ve material adları anlamlı, ASCII lowercase snake_case olacak; sayısal otomatik suffix bırakma.
- Uygulama highlight'ı named mesh grupları üzerinden vereceği için basin, cliffs, iki breakwater, walls, docks, water, iki boat ve masts bağımsız seçilebilir kalacak. Tüm sahneyi tek mesh'e birleştirme.
- Negatif scale kullanma. Normalleri dışa dönük, UV'leri 1K atlas içinde kontrollü ve tangent verisini glTF uyumlu tut.
- focus node'ları kamera değildir; yalnız konum ve yön taşıyan Empty transformlardır.
- mesh_water_proxy Three.js tarafında opacity 1 ve transparent false ile yüklenebilir olacak; GLB'de alpha blend veya alpha mask kullanma.

OPTİMİZASYON:
- Hedef maksimum triangle: 60k
- Texture çözünürlüğü: tek 1K atlas; mat_water_proxy düz PBR değerleriyle atlas alanı tüketmeden kullanılabilir.
- En fazla dört materyal; tam olarak MATERYALLER bölümündeki dört slot.
- Water bir low-density plane olacak; subdivided ocean, displaced surface, simulated wave geometry, foam strip veya wake mesh üretme.
- Docks, bollard benzeri zorunlu olmayan micro detail, wall joints, rock grain, timber grain ve hull seams'i normal/roughness detail'ine taşı.
- Görünmeyen basin altı, boat interior, cliff backface volume, full city, underwater terrain veya kapalı mekân üretme.
- Tekrarlayan dock plank ve mast/spar biçimlerini modüler veya instance-friendly kur; final exportta zorunlu node hierarchy'sini koru.
- Bevel ve subdivision'ı yalnız breakwater silhouette'i, wall-water contact ve yakın story focus okumaları için seçici tut.

EXPORT:
- glTF 2.0 binary GLB
- Texture'lar embedded
- Kamera, ışık, floor ve background yok
- Node ve material isimlerini koru
- Static asset; animation track veya GLB keyframe yok
- mat_water_proxy opaque kalacak ve uygulama tarafından runtime'da değiştirilecek
- Ben "hazır" demeden export alma

ONAY KAPILARI:
1. Referans kilidi: beş attachment'ın sırasını, reference 5'in current-condition ve reference 4'ün material/small-boat önceliğini, reference 2-3'ün yalnız stable geometry olduğunu ve luxury-superyacht/excursion-boat ölçeğinin dışarıda bırakıldığını onaylat.
2. Ölçülü blockout ve bounding box: 36 m genişlik, 30 m derinlik, 10 m maksimum built-height zarfını; okunaklı yarım daire basin'i, iki taraflı açık girişi, iki breakwater leading line'ını ve wall-water relationship'i onaylat. Gerçek 110 m giriş ölçüsünü vignette'e taşımadığını ayrıca kaydet.
3. Modüler parça ve node hiyerarşisi: tüm zorunlu mesh, hotspot ve focus node'larını outliner görünümüyle; pivot_boat_01_bob > mesh_boat_01 > mesh_masts ve pivot_boat_02_bob > mesh_boat_02 child ilişkilerini; historic entrance için tower/chain mesh'i olmadığını onaylat.
4. Materyal görünümü: mat_water_proxy #176B87 M0 R0.35 opaque, mat_wall_stone #A98F6D M0 R0.88, mat_wood_boat_dock #6A4934 M0 R0.75 ve mat_boat_accent #D8D1C2 M0 R0.7 hedeflerini; 1K atlası ve tam dört materyali onaylat.
5. GLB export: 60k triangle, 1K atlas, dört material, temiz root, zorunlu node adları, iki boat pivotu, masts-under-boat hierarchy'si, animation track yokluğu, opaque low-density water proxy ve embedded texture kontrollerinden sonra ayrıca onaylat.

KESİNLİKLE YAPMA:
- Havada duran çizgi, desteksiz dock, yüzen wall fragment veya görünür UI marker ekleme.
- Kayıp entrance tower, chain, chain anchor, gate, lighthouse reconstruction, moving bridge veya fantasy fortification üretme. hotspot_historic_entrance ve focus_historic_entrance yalnız Empty transform olacak.
- Luxury superyacht, modern branded yacht, passenger excursion boat, pirate-styled tour boat, tam marina filosu veya reference'taki exact berth occupancy'yi modelleme.
- İki küçük boat dışında boat ekleme; boat 01-02'yi büyük, çok katlı veya lüks hale getirme.
- GLB keyframe, baked animation, morph, physics, procedural motion veya boat mesh üzerinde doğrudan world-axis hareket ekleme.
- mesh_masts'i mesh_boat_01 dışına, root'a, dock'a veya ayrı bağımsız motion hierarchy'sine taşıma.
- Transparent water, alpha blend, refraction, transmission, wave geometry, displaced water, foam, wake veya animated texture bake etme.
- Tüm sahneyi tek parça mesh yapma; named story parçalarını veya iki breakwater'ı birleştirme.
- Gereksiz wireframe, aşırı küçük geometri, underwater terrain, görünmeyen interior, full city, full cliff coast veya tam sur hattı üretme.
- İnsan, hayvan, araç, bayrak, tabela, okunabilir yazı/marka, restoran, furniture, canopy, can simidi, halat yığını, yoğun bitki, bina cephesi veya sky ekleme.
- Story Bible'da karşılığı olmayan hotspot, focus, pivot, optional node veya hareket ekleme.
- Dört materyal sınırını aşma; ayrı metal, rope, glass, foam, vegetation veya hotspot material ekleme.
- Baked light, kamera, ışık, floor veya background ekleme.
- Root'u Three.js Y-up için elle 90 derece çevirme.
- Referanslardaki panorama/lens distorsiyonunu, insan veya büyük tekne ölçeğini, temporary dock layout'ını, golden-hour tonunu, gökyüzü rengini veya fotoğraf reflection'ını geometri ya da albedo'ya dönüştürme.
```
