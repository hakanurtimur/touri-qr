# Hıdırlık Tower — final 3D Gen production prompt

```text
ASSET:
hidirlik-tower.glb — Quick route finale and Photo route golden-hour landmark. Antalya Kaleiçi'ndeki present-day Hıdırlık Kulesi'ni mobile-ready glTF 2.0 heritage diorama olarak üret. Hikâye kare podyum ile merkezdeki yuvarlak tamburun ağır ve kompakt silüeti, northeast facade ve faskes bölgesi, sonradan savunma sistemine katılmayı anlatan sınırlı duvar/zemin bağlamı üzerinden okunacak. Premium stylized heritage realism, temiz seçici bevel'lar ve ölçülü taş yaşlanması kullan. Deniz, gökyüzü ve golden-hour ışığı uygulama tarafından render edilecek; GLB'ye background veya baked light ekleme.

REFERANSLAR:
1. ref-01-hidirlik-front.jpg
2. ref-02-hidirlik-entrance.jpg
3. ref-03-hidirlik-side-depth.jpg
4. ref-04-hidirlik-material.jpg
5. ref-05-hidirlik-current-state.jpg

ÖLÇÜ:
Durum: VERIFIED plan anchors + REFERENCE_CALIBRATED height
Genişlik: Kareye yakın alt podyumun doğrulanmış bir plan ekseni 17.20 m olacak; `northeast facade` ana giriş yönünü ve 17.20 x 17.30 m plan ilişkisini survey kaynağına göre koru.
Derinlik: Kareye yakın alt podyumun diğer doğrulanmış plan ekseni 17.30 m olacak; eksenleri fotoğraf perspektifine bakarak değiştirme veya iki değeri tek kare ölçüye yuvarlama.
Yükseklik: REFERENCE_CALIBRATED. Yalnız referans 1, 3 ve 5'teki podyum, tambur, cornice ve current low parapet oranlarından ortak kalibrasyon yap; referans 2 ve 4 yüksekliği veya upper silhouette'i hiçbir şekilde etkilemeyecek. Genel yüksekliği şimdi icat etme; metre cinsinden tek sayısal overall-height değerini ölçülü blockout onayında zorunlu olarak kaydet. Bu sayı kaydedilmeden materyal kapısına geçme veya export alma.
Doğrulanmış anchor: Podyum planı 17.20 x 17.30 m; merkezdeki yuvarlak tambur çapı 7.95 m. Bu üç plan değeri Akdeniz University survey tezinden VERIFIED'dır. Overall height yalnız referans 1, 3 ve 5'ten oluşan onaylı height/current-parapet calibration setinden REFERENCE_CALIBRATED olacak ve blockout gate kaydında sayısal metre değeri bulunacak. Referans 2 ve 4 detail-only'dir; overall height veya current parapet kalibrasyonuna katma. Başka boyut, duvar kalınlığı veya yükseklik sayısı icat etme.
1 Blender Unit = 1 metre
Blender Z-up kullanılacak; root Three.js için elle döndürülmeyecek.

BİREBİR KORU:
- 17.20 x 17.30 m ağır kare podyum, podyumun merkezine oturan 7.95 m çaplı yuvarlak tambur ve iki form arasındaki belirgin setback/cornice ilişkisini koru.
- Hızlı rota finalinde tek bakışta okunan heavy compact silhouette'i koru; tamburu inceltme, podyumu hafifletme, yapıyı uzun fantasy tower oranına çekme.
- `northeast facade` ana giriş yönünü, kapının podyum cephesindeki konumunu, kapalı exterior state'i ve yalnız girişten okunacak sığ koridor ipucunu koru.
- Ana girişin iki yanındaki toplam on iki faskes motifinin, her yanda altı adet olacak biçimde yer aldığı relief zone'u koru. Aşınmış motifleri keskin yeni oyma, dekoratif balta dizisi veya fantastik sembol olarak yeniden tasarlama.
- Referans 1, 3 ve 5'teki current restored low rubble parapet ile tambur üst cornice profilini koru. Referans 2 ve 4'te detay alanı dışında görülebilecek eski upper-edge durumunu kullanma.
- Savunma hikâyesi için kuleye bitişik yalnız sınırlı wall fragments ve sea-facing ground edge tut; bunlar ana silüetle yarışmayacak.
- Warm weathered limestone, açık-koyu taş varyasyonu, derin koyu derzler, pitting, chipped arris ve seçici joint vegetation ilişkisini referans 4'teki ölçekte koru.

DEĞİŞTİRİLEBİLİR:
- Tek tek taş sayısı, küçük çipler, yüzey lekeleri, çok ince derz kırılmaları ve faskes dışı micro-carving silüeti veya story focus okumalarını değiştirmeden normal/roughness dokusuna sadeleştirilebilir.
- Derzlerdeki bitki sayısı azaltılabilir; yapıyı terk edilmiş harabe veya sarmaşıkla kaplı ruin gibi göstermeyecek kadar seçici tut.
- Görünmeyen iç koridor ve mezar mekânı üretilmeyecek. mesh_entrance_corridor_hint yalnız kapı eşiğinden görülen sığ koyu hacim ve gerekli jamb kalınlığıyla sınırlı olabilir.
- Çevredeki arkeolojik ayrıntı mesh_wall_fragments ve mesh_ground_edge hikâye çerçevesine indirgenecek; tam kazı alanı, antik hamam, mozaik, seyir terası veya Kaleiçi yapıları modellenmeyecek.
- Fotoğraflardaki bayrak, direk, insan, masa, bina, tabela, korkuluk, lamba, kablo, hortum, metal levha, iskele, inşaat malzemesi, ağaç, agave, deniz, gökyüzü ve uzak kent geçici çevre verisidir; asset geometrisine veya materyaline aktarılmayacak.

MODÜLER PARÇALAR:
- hidirlik_tower_root: tek root; world origin'de, scale 1/1/1, rotation 0/0/0 ve temiz transformlarla.
- mesh_square_podium: 17.20 x 17.30 m near-square alt kütle, doğrulanmış `northeast facade` entrance orientation, taban moulding ve restrained upper cornice; tambur, giriş, relief ve duvar fragmanlarıyla birleştirme.
- mesh_circular_drum: 7.95 m çaplı merkezlenmiş yuvarlak üst gövde, current cornice ve low rubble parapet; podyumdan bağımsız seçilebilir story mesh'i.
- mesh_entrance: `northeast facade` ana girişin jamb, lintel/cornice, kapı recess'i ve exterior-visible kalınlığı. Kapı kanadı açılmayacak ve hareketli parça olmayacak.
- mesh_entrance_corridor_hint: mesh_entrance arkasında sadece giriş eşiğinden görülen sığ, kapalı ve koyu koridor ipucu; oda, merdiven, niş, haç planlı hacim veya explorable interior üretme.
- mesh_fasces_reliefs: ana girişin iki yanında, her tarafta altı olmak üzere toplam on iki aşınmış faskes motifinin taş relief zone'u; giriş duvarından ayrı seçilebilir, fakat yüzeyden kopuk veya yeni oyulmuş gibi olmayacak.
- mesh_wall_fragments: kuleyi sonradan savunma sistemiyle ilişkilendiren, referans 1 ve 5'te doğrulanan sınırlı bitişik duvar kalıntıları; tam sur hattı veya tam kazı rekonstrüksiyonu üretme.
- mesh_ground_edge: tower footprint, exposed base moulding, restrained archaeological level transition ve sea-facing edge'i anlatan küçük zemin parçası; full floor, falez, park veya seyir terası değil.
- hotspot_square_and_circle: Empty; podyum-tambur geçişini ve iki formu birlikte işaretleyen, mesh içine gömülmeyen erişilebilir konum.
- focus_square_and_circle: Empty; mesh_square_podium ve mesh_circular_drum ilişkisini düşük üç-çeyrek kadrajda, kare tabanı kaybetmeden gösteren hedef.
- hotspot_entrance: Empty; `northeast facade` kapısının önünde, duvar veya eşik içine gömülmeden.
- focus_entrance: Empty; mesh_entrance ve mesh_entrance_corridor_hint katmanını açık interior izlenimi vermeden okunur kılan yakın hedef.
- hotspot_fasces: Empty; giriş yanındaki relief zone önünde, mesh_fasces_reliefs yüzeyine gömülmeden ve ziyaretçi erişim yolunu bozmadan.
- focus_fasces: Empty; kapıyı bağlam olarak tutarken iki yandaki faskes alanının ve aşınmış taş kabartma derinliğinin okunmasını sağlayan hedef.
- hotspot_defensive_context: Empty; restrained wall fragment ve ground edge yakınında, hiçbir kalıntı veya zemine gömülmeyen erişilebilir konum.
- focus_defensive_context: Empty; mesh_wall_fragments, mesh_ground_edge ve ana kule kütlesinin sonradan savunma bağlamında birlikte okunmasını sağlayan geniş hedef.
- Tüm hotspot ve focus öğeleri render edilmeyen Empty transform node olacak. Bu zorunlu Story Bible node'ları dışında yeni mesh, hotspot, focus, pivot, optional veya hareket node'u ekleme.

HAREKETLER:
- Asset tamamen statik olacak.
- GLB içine keyframe animasyon, morph target, procedural motion veya fizik ekleme.
- Kapı açma, kapanma, door pivot, kilit mekanizması, ziyaretçi girişi veya explorable interior oluşturma.
- Kuleyi veya yuvarlak tamburu döndürme; rotating tower, rotating lighthouse, beacon sweep veya dönen üst parça ekleme.
- Tarihsel durum geçişi, surla birleşme animasyonu, yıkılma/onarım, kazı reveal'i veya görünüm değişikliği ekleme.

MATERYALLER:
- mat_weathered_limestone: ana limestone rengi #A98F6D, metallic 0, roughness 0.88. Warm weathered blok varyasyonunu albedo, normal ve roughness ile ölçülü ver; fotoğraf gölgesi, golden-hour rengi veya gökyüzü yansıması bake etme.
- mat_deep_joints: deep joint tone #62564A, metallic 0, roughness 0.95. Yalnız derin derz, recess, entrance corridor hint ve gerekli koyu masonry separation için kullan; bütün yapıyı koyu kahverengiye boyama.
- Gerekirse tek bir reference-matched restrained vegetation/ground atlası kullanılabilir; taş üzerindeki joint vegetation ayrı parlayan geometry patch olmayacak.
- Toplam en fazla dört materyal kullan. Şeffaf materyal kullanma. Hotspot rengi, rim, glow veya seçili durum materyali GLB'ye eklenmeyecek; uygulama render edecek.
- Faskes kabartmaları aynı weathered limestone ailesinde kalacak; yeni, temiz, daha parlak veya kontrast renkte semboller yapma.

THREE.JS KURALLARI:
- Blender Light, kamera, floor veya background ekleme.
- hotspot ve focus adlarıyla tanımlanmış tüm noktaları Empty node olarak oluştur; görünür marker geometrisi üretme.
- Root world origin'de olacak; scale 1/1/1, rotation 0/0/0 ve transformlar temiz olacak.
- Tüm mesh ve material adları anlamlı, ASCII lowercase snake_case olacak; sayısal otomatik suffix bırakma.
- Uygulama highlight'ı named story mesh'leri üzerinden vereceği için square podium, circular drum, entrance, corridor hint, fasces reliefs, wall fragments ve ground edge bağımsız seçilebilir kalacak. Tüm yapıyı tek mesh'e birleştirme.
- Negatif scale kullanma. Normalleri dışa dönük, UV'leri atlas içinde çakışmasız ve tangent verisini glTF uyumlu tut.
- Fokuslar kamera değildir; yalnız konum ve yön taşıyan Empty transformlardır.
- Asset exterior-only olacak. Girişte yalnız dışarıdan görülen gerekli kalınlık ve sığ corridor hint üret; oda, merdiven, üst gezi alanı, mezar nişi veya ziyaretçi dolaşımı modelleme.

OPTİMİZASYON:
- Hedef maksimum triangle: 80k
- Texture çözünürlüğü: 1K material set. Yalnız onaylı close-focus legibility review'da weathered masonry veya faskes relief normal ayrıntısı yetersiz kalırsa optional 2K normal map kullan; albedo/roughness setini otomatik olarak 2K'ya çıkarma.
- En fazla dört materyal.
- Tekrar eden cornice ritmi ve blok varyasyonlarını modüler veya instance-friendly kur; final exportta zorunlu node adlarını koru.
- Görünmeyen iç geometri, tam koridor, tam sur sistemi, tam kazı alanı, park, falez, deniz, komşu bina veya viewing-platform altyapısı üretme.
- Küçük stone chips, pitting, mortar kırılımları, runoff ve joint vegetation'ı geometri yerine normal/roughness/albedo detail'e taşı.
- Bevel'ları yalnız ana silüet, podium corners, cornice, entrance recess ve faskes close focus okumaları için seçici tut; aşırı subdivision kullanma.

EXPORT:
- glTF 2.0 binary GLB
- Texture'lar embedded
- Kamera, ışık, floor ve background yok
- Node ve material isimlerini koru
- Static asset; animation track, morph target, pivot veya runtime mechanism yok
- Onaylı blockout kaydında 17.20 m width ekseni, 17.30 m depth ekseni, 7.95 m drum diameter ve metre cinsinden tek sayısal overall height bulunmadan export alma
- Ben "hazır" demeden export alma

ONAY KAPILARI:
1. Referans kilidi: beş attachment'ı sırayla onaylat. Referans 1, 3 ve 5'in current restored upper silhouette için; referans 2'nin yalnız entrance/fasces zone için; referans 4'ün yalnız weathered masonry için kullanılacağını ve referans 5'in archaeological ground context önceliğini kaydet.
2. Ölçülü blockout ve bounding box: podium planını 17.20 x 17.30 m, centered drum diameter'ı 7.95 m olarak doğrula; `northeast facade` entrance orientation, square-to-circle setback ve compact silhouette'i onaylat. Yalnız referans 1, 3 ve 5'ten kalibre edilen overall height'ı metre cinsinden tek sayısal değer olarak kaydet; referans 2 ve 4'ü height/current-parapet kalibrasyonundan hariç tut. Bu height kaydı olmadan sonraki kapıya geçme.
3. Modüler parça ve node hiyerarşisi: yedi zorunlu mesh ile sekiz zorunlu hotspot/focus Empty node'unu outliner görünümüyle; kapı pivotu, rotating part, animation, morph, optional node ve historic alternatif olmadığını ayrıca onaylat.
4. Materyal görünümü: #A98F6D / metallic 0 / roughness 0.88 limestone ile #62564A / metallic 0 / roughness 0.95 joint hedeflerini, restrained weathering'i, 1K material seti, optional 2K normal koşulunu ve maksimum dört materyali onaylat.
5. GLB export: gate 2'de kayıtlı 17.20 x 17.30 m podium, 7.95 m drum diameter ve numeric overall height değerini tekrar doğrula; 80k triangle, texture/material bütçeleri, temiz root transform, zorunlu node adları, exterior-only static state, embedded texture ve current restored silhouette kontrollerinden sonra ayrıca onaylat.

KESİNLİKLE YAPMA:
- Havada duran çizgi, desteksiz dekorasyon, görünür UI marker veya referansta olmayan çevre prop'u ekleme.
- Yapıyı fantasy lighthouse olarak sunma; beacon, lens, lantern room, reflector, signal fire, metal light mechanism, rotating top veya denize tarama yapan ışık icat etme.
- Ana kapıyı açma, door animation veya pivot ekleme; corridor hint'i explorable interior, oda, mezar odası, şapel, merdiven veya üst kata çıkış olarak genişletme.
- Kuleyi, tamburu, parapeti veya herhangi bir parçayı döndürme; rotating tower veya runtime motion ekleme.
- Referanslarda olmayan battlement, yeni mazgal ritmi, tam sur, fantasy crenellation, düzgün modern parapet veya tarihsel rekonstrüksiyon üretme.
- Current restored upper silhouette'i referans 2 veya 4'te detay alanı dışında görülen eski upper-edge condition ile karıştırma.
- Faskes motiflerini silme, yerini değiştirme, toplam sayıyı on ikiden farklı yapma, her yandaki altılı düzeni bozma veya aşınmış relief'i yeni keskin dekor olarak yeniden tasarlama.
- 17.20 x 17.30 m podium veya 7.95 m drum diameter anchor'larını perspektif tahminiyle değiştirme; overall height, wall thickness veya başka boyut için desteklenmeyen sayı icat etme.
- Onaylı blockoutta metre cinsinden sayısal overall height kaydedilmeden materyal üretimine veya exporta geçme.
- Tüm yapıyı tek parça mesh yapma; named story parçalarını birleştirme.
- Gereksiz wireframe, aşırı küçük geometri, görünmeyen iç mekân, tam kazı alanı, antik hamam, mozaik, seyir terası veya ziyaretçi dolaşımı ekleme.
- İnsan, hayvan, bayrak, direk, bina, kamera, kablo, hortum, lamba, korkuluk, tabela, yazı, masa, bitki saksısı, metal levha, inşaat malzemesi, komşu ev, park, falez, deniz veya gökyüzü ekleme.
- Story Bible'da karşılığı olmayan hotspot, focus, pivot, optional node, morph veya hareket ekleme.
- Dört materyal sınırını aşma; review olmadan 2K normal, 2K albedo, şeffaf materyal, baked light, kamera, ışık, floor veya background ekleme.
- Root'u Three.js Y-up için elle 90 derece çevirme.
- Referanslardaki lens distorsiyonunu, perspektif eğrilmesini, geçici gölgeleri, golden-hour rengini, gökyüzü tonunu veya excavation-stage ekipmanını mimari forma ya da albedo'ya dönüştürme.
```
