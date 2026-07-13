# TouriQR AI - Kaleiçi Landmark Story Bible and 3D Production Design

Date: 2026-07-13  
Status: Draft for user review

## 1. Purpose

This document defines what each Kaleiçi landmark must communicate before any GLB is generated. It is the shared source of truth for:

- tourist-facing Turkish and English guide copy;
- hotspot placement and focus behavior;
- GLB mesh and node naming;
- AI-assisted 3D model production prompts;
- camera framing and interaction choreography;
- historical accuracy and scope boundaries.

The governing rule is:

> Model the parts we intend to explain. Do not spend geometry or texture budget on details that have no storytelling purpose.

## 2. Approved experience routes

| Experience | Duration | Curated stop sequence | Narrative shape |
| --- | ---: | --- | --- |
| Quick Discovery | 30-35 min | Hadrian's Gate -> Hesapçı Street -> Kesik Minare -> Hıdırlık Tower | Enter the old city, feel the street, notice its layers, finish at the sea-facing tower. |
| History and Culture | 60 min | Hadrian's Gate -> Hesapçı Street -> Kesik Minare -> Yivli Minaret | Move from Roman Attaleia through Byzantine and Ottoman layers to the Seljuk city symbol. |
| Photo and Sunset | 60 min | Hadrian's Gate -> Kaleiçi/Hesapçı Street -> Hıdırlık Tower -> Old Marina | Begin with symmetry, move through intimate street frames, catch golden hour at Hıdırlık, finish with marina reflections. |

These are curated linear experiences, not navigation routes. The MVP does not calculate live distance, use GPS, or provide turn-by-turn directions. Each route displays approximate duration, stop order, and an effort label. The Photo and Sunset route is marked `moderate` because the historic district includes slopes, uneven paving, and possible stair segments near the marina.

## 3. Approved GLB set

```text
hadrian-gate.glb
hesapci-street.glb
kesik-minare.glb
hidirlik-tower.glb
yivli-minaret.glb
old-marina.glb
```

Detail hierarchy:

- `hadrian-gate.glb`: hero asset, highest detail;
- `kesik-minare.glb`, `hidirlik-tower.glb`, `yivli-minaret.glb`: medium-detail landmark assets;
- `hesapci-street.glb`, `old-marina.glb`: lightweight environmental vignettes.

Only one landmark GLB is loaded on a stop detail page at a time.

## 4. Shared art direction

### 4.1 Style name

**Premium stylized heritage diorama**

The result must sit between low-poly illustration and architectural realism. Silhouette, proportions, material family, and the parts used in stories must be recognizable. Fine surface noise, invisible structural detail, and photogrammetry-level density are intentionally omitted.

### 4.2 Visual principles

- Present-day landmark form is the default. Do not invent missing buildings or reconstruct uncertain historical states.
- Preserve the landmark's recognizable silhouette and major proportions.
- Use clean, softly beveled geometry rather than razor-sharp low-poly edges.
- Use restrained PBR materials with subtle roughness variation and baked ambient occlusion.
- Keep texture wear selective. Avoid generic grunge covering every surface.
- Use warm Mediterranean daylight as the reference mood, but export no lights or cameras in the GLB.
- Use the app for lighting, background, shadows, hotspot glow, and color grading.
- Do not include people, vehicles, commercial signs, flags with unreadable text, logos, floating labels, or baked UI.
- Do not turn the landmarks into fantasy ruins, miniature toys, or photorealistic scans.

### 4.3 Palette

| Role | Color |
| --- | --- |
| Limestone / warm stone | `#C8AC7E` |
| Deep stone shadow | `#6F6255` |
| Terracotta roof / brick | `#A9573F` |
| Seljuk turquoise accent | `#2E8B8B` |
| Mediterranean water | `#176B87` |
| Deep sea / UI contrast | `#123A4A` |
| Vegetation accent | `#507A57` |
| Hotspot gold | `#F2B84B` |

The palette guides stylization; it must not overwrite landmark-specific reference colors.

### 4.4 Geometry and export standard

- Format: glTF 2.0 binary `.glb`.
- Unit scale: meters.
- Origin: ground center of the primary landmark or vignette.
- Transforms: applied before export.
- Root node: `<landmark_id>_root`.
- Mesh names: `mesh_<part>`.
- Hotspot empties: `hotspot_<story_key>`.
- Focus target empties: `focus_<story_key>`.
- Naming: lowercase ASCII `snake_case`; no spaces, Turkish characters, or Blender suffixes such as `.001`.
- Textures: embedded, 1K default, 2K only where the hero asset visibly benefits.
- No exported lights, cameras, animation rigs, hidden reference meshes, or unused materials.
- Each hotspot is an empty transform, not visible geometry. The app renders the marker.
- Story text and translations remain in application data, never inside the GLB.

### 4.5 Performance budgets

| Asset class | Triangle target | Compressed GLB target | Material target |
| --- | ---: | ---: | ---: |
| Hadrian hero | <= 150k | <= 8 MB | <= 6 |
| Medium landmark | <= 80k | <= 5 MB | <= 4 |
| Environmental vignette | <= 60k | <= 4 MB | <= 4 |

Meshopt or Draco may be applied after visual approval. Optimization must not rename nodes or break hotspot transforms.

### 4.6 Structured 3D Gen handoff

The narrative prompt alone is not a production prompt. Before an asset is sent to 3D Gen, it must be converted into the structured handoff schema in Section 11.

Every handoff must include:

- five approved visual references covering silhouette, front detail, side depth, material/color, and present-day condition;
- a measurement strategy using verified dimensions, reference-calibrated dimensions, or a deliberately chosen vignette envelope;
- an explicit list of parts that must be preserved exactly;
- an explicit list of details that may be simplified or stylized;
- the complete root, mesh, hotspot, focus, material, and optional pivot hierarchy;
- real animation requirements only; generic door, wheel, LED, or vehicle mechanics must never be copied into a static landmark brief;
- Three.js export and runtime ownership rules;
- optimization targets and approval gates.

Dimension values have three allowed statuses:

1. `VERIFIED`: supported by a cited survey or official inventory;
2. `REFERENCE_CALIBRATED`: derived from approved multi-view references using a verified anchor dimension;
3. `VIGNETTE_TARGET`: a deliberately bounded scene envelope that does not claim to be the full real site.

Unknown dimensions must never be presented as measured facts. A reference-calibrated asset cannot be exported until the approved blockout contains a recorded numeric bounding box.

Blender authoring uses Z-up and `1 Blender Unit = 1 meter`. Standard glTF export performs the coordinate conversion for Three.js. The artist or generator must not manually rotate the root to imitate Three.js Y-up.

## 5. Story and interaction grammar

Every stop contains four narrative layers:

1. **Arrival line:** one sentence explaining why this stop matters.
2. **Mode story:** Quick, History, or Photo copy, normally 25-90 words.
3. **Hotspot micro-stories:** three or four short explanations tied to visible model parts.
4. **Next action:** a practical suggestion leading to the next stop.

The model interaction has three states:

- `idle`: slow optional orbit, all markers visible;
- `focused`: selected mesh receives a restrained warm rim/highlight;
- `narrating`: camera eases toward the related `focus_*` target while copy is shown.

The app must respect reduced-motion settings. When reduced motion is active, the camera cuts or performs a very short ease instead of orbiting.

## 6. Landmark briefs

---

## 6.1 Hadrian's Gate / Hadrianus Kapısı

**ID:** `hadrian-gate`  
**Route role:** common opening landmark and hero demo asset  
**Story promise:** crossing from modern Antalya into ancient Attaleia

### Verified narrative foundation

The monumental gate is known as Üç Kapılar because of its three arches. Antalya Metropolitan Municipality describes it as an important entrance to Attaleia, opening toward the roads to Perge, Aspendos, and Side. It was ceremonial rather than primarily defensive and was built for Emperor Hadrian's visit in 130 CE. In the Byzantine period, defensive walls placed in front of and behind the gate hid it from view. [Antalya Metropolitan Municipality - Kaleiçi](https://www.antalya.bel.tr/tr/kaleici)

### Mode copy

**Quick - TR**  
Üç kemerli Hadrian Kapısı, Kaleiçi'ne en güçlü giriş noktalarından biridir. Kemerlerin altından geçerken modern Antalya'dan eski Attaleia'nın sokaklarına adım attığını düşün. Kısa bir bakışın ardından Hesapçı Sokak boyunca ilerle.

**Quick - EN**  
The three-arched Hadrian's Gate is one of the strongest entrances into Kaleiçi. As you pass beneath it, imagine leaving modern Antalya and stepping into the streets of ancient Attaleia. Take a quick look at the arches, then continue toward Hesapçı Street.

**History - TR**  
Hadrian Kapısı, İmparator Hadrianus'un MS 130'daki Attaleia ziyareti onuruna yapılan anıtsal bir Roma girişidir. Savunmadan çok görsel ve törensel bir etki yaratmak için tasarlanmıştır. Üç kemerli düzeni, kente giren yolcuya daha ilk adımda Attaleia'nın önemini hissettirirdi.

**History - EN**  
Hadrian's Gate is a monumental Roman entrance built for Emperor Hadrian's visit to Attaleia in 130 CE. It was designed more for ceremonial impact than defense. Its three-arched composition announced the importance of the city before a visitor had even entered its streets.

**Photo - TR**  
Simetrik bir kare için tam karşıdan biraz geri çekil ve üç kemeri aynı kadraja al. Daha güçlü derinlik için hafif çaprazdan çekerek sütunları üst üste bindirme. Yumuşayarak gelen sabah ya da akşam ışığı, sıcak taş tonlarını daha belirgin gösterir.

**Photo - EN**  
For a symmetrical frame, step back and include all three arches. For stronger depth, move slightly off-center so the columns do not overlap. Soft morning or late-afternoon light brings out the gate's warm stone tones.

### Story-driven node map

| Story key | Required geometry | Hotspot / focus node | What it explains |
| --- | --- | --- | --- |
| `triple_arches` | `mesh_arch_left`, `mesh_arch_center`, `mesh_arch_right` | `hotspot_triple_arches`, `focus_triple_arches` | The three openings create the gate's monumental rhythm. |
| `columns` | `mesh_columns_front`, `mesh_columns_back` | `hotspot_columns`, `focus_columns` | Columns give scale, repetition, and ceremonial character. |
| `upper_structure` | `mesh_upper_structure` | `hotspot_upper_structure`, `focus_upper_structure` | The horizontal upper mass unifies the three arches. |
| `city_threshold` | `mesh_stone_path`, `mesh_gate_body` | `hotspot_city_threshold`, `focus_city_threshold` | This is a threshold between the modern city and historic Kaleiçi. |
| `towers` | `mesh_tower_left`, `mesh_tower_right` | `hotspot_towers`, `focus_towers` | The towers frame the surviving gate and its later defensive context. |

### Hotspot microcopy

| Hotspot | Turkish | English |
| --- | --- | --- |
| Three arches | Üç kemer, yapının anıtsal ritmini kurar ve girişi tek bakışta okunur hale getirir. | The three arches create the monument's rhythm and make the entrance readable at a glance. |
| Columns | Sütunlar cepheye dikeylik ve ölçek kazandırır; fotoğraf kadrajında da derinliği güçlendirir. | The columns add vertical scale and make the facade feel deeper in photographs. |
| Upper structure | Üst taş kütle, üç ayrı kemeri tek bir törensel cephede birleştirir. | The upper stone mass unifies the three openings into one ceremonial facade. |
| City threshold | Burası yalnızca bir kapı değil, eski kentin atmosferine geçiş anıdır. | This is more than a gate; it is the moment the atmosphere shifts into the old city. |

### AI 3D production prompt

```text
Create a mobile-ready glTF 2.0 GLB of the present-day Hadrian's Gate in Antalya, Turkey, as a premium stylized heritage diorama. Preserve the recognizable three-arch composition, paired facade columns, warm stone massing, two framing towers, and the ground-level passage. Use accurate architectural proportions based on approved current reference images. Use softly beveled geometry, restrained PBR stone materials, subtle roughness variation, and selective weathering. Separate every named storytelling part into clean meshes and add empty transform nodes for all specified hotspots and focus targets. Keep the silhouette historically respectful and immediately recognizable from a three-quarter front view. Do not include people, signs, text, traffic, fantasy reconstruction, full city walls, baked lighting, cameras, or UI markers.
```

### Camera choreography

- Default: three-quarter front view showing all arches and both towers.
- `triple_arches`: settle into a near-frontal symmetrical composition.
- `columns`: move slightly off-axis to reveal column depth.
- `city_threshold`: lower the camera and look through the center arch toward the street.

---

## 6.2 Hesapçı Street / Kaleiçi Street Vignette

**ID:** `hesapci-street`  
**Route role:** shared transition and atmosphere asset  
**Story promise:** a street that still carries the line of the ancient city

### Verified narrative foundation

Hesapçı Street runs from Hadrian's Gate to Hıdırlık Tower. The municipality identifies it as Attaleia's ancient main street, called the Platae, once lined with administrative buildings and shops; remains of its Roman road have been found. The Ministry of Culture and Tourism describes Kaleiçi's narrow streets and characteristic tiled-roof houses as records of both architectural history and local life. [Antalya Metropolitan Municipality - Kaleiçi](https://www.antalya.bel.tr/tr/kaleici) [Antalya Provincial Directorate of Culture and Tourism - Kaleiçi](https://antalya.ktb.gov.tr/TR-67575/kaleici.html)

### Mode copy

**Quick - TR**  
Hesapçı Sokak, Hadrian Kapısı'nı Hıdırlık Kulesi'ne bağlayan canlı Kaleiçi omurgasıdır. Taş zemini, dar geçişleri ve kiremit çatılı evleri fark ederek ilerle; burada asıl deneyim tek bir bina değil, sokağın bütün atmosferidir.

**Quick - EN**  
Hesapçı Street is the living spine between Hadrian's Gate and Hıdırlık Tower. Notice the stone paving, narrow passage, and tiled roofs as you walk. Here, the experience is not one building but the atmosphere of the street itself.

**History - TR**  
Bu sokak antik Attaleia'nın ana caddesi Platae'nin izini taşır. Bir zamanlar yönetim yapıları ve dükkânlarla çevrili olan hat, bugün Kaleiçi evleri, avluları ve gündelik yaşamıyla sürer. Aynı koridorun farklı çağlarda yeniden kullanılması, Kaleiçi'nin kesintisiz yaşayan kent karakterini gösterir.

**History - EN**  
This street follows the line of ancient Attaleia's main avenue, the Platae. Once associated with civic buildings and shops, the corridor now continues through Kaleiçi houses, courtyards, and daily life. Its repeated use across centuries reveals the old town as a living city rather than a frozen ruin.

**Photo - TR**  
Sokağın kıvrımını yönlendirici çizgi olarak kullan. Ahşap çıkmalar, balkonlar, kiremit çatılar ve bitkiler kadraja katman ekler. Geniş açıyla her şeyi almak yerine bir kapı, pencere ve gölge ritmi seçmek daha güçlü bir Kaleiçi fotoğrafı verir.

**Photo - EN**  
Use the curve of the street as a leading line. Timber projections, balconies, tiled roofs, and plants create layers. Instead of capturing everything with a wide lens, isolate a rhythm of doors, windows, and shadows for a stronger Kaleiçi image.

### Story-driven node map

| Story key | Required geometry | Hotspot / focus node | What it explains |
| --- | --- | --- | --- |
| `ancient_axis` | `mesh_street_base`, `mesh_stone_paving` | `hotspot_ancient_axis`, `focus_ancient_axis` | The street continues the ancient city's main movement line. |
| `house_layers` | `mesh_house_left`, `mesh_house_right`, `mesh_house_end` | `hotspot_house_layers`, `focus_house_layers` | The street is defined by lived-in historic houses, not a single monument. |
| `timber_and_bay` | `mesh_timber_upper`, `mesh_bay_windows`, `mesh_balconies` | `hotspot_timber_and_bay`, `focus_timber_and_bay` | Upper-floor projections shape light and intimacy. |
| `roofline` | `mesh_tile_roofs` | `hotspot_roofline`, `focus_roofline` | Terracotta roof rhythm is a key Kaleiçi silhouette. |

### Hotspot microcopy

| Hotspot | Turkish | English |
| --- | --- | --- |
| Ancient axis | Bu sokak, Hadrian Kapısı ile Hıdırlık Kulesi arasındaki antik ana cadde hattını sürdürür. | This street continues the ancient main-axis line between Hadrian's Gate and Hıdırlık Tower. |
| Houses | Kaleiçi'nin tarihi, yalnızca anıtlarda değil, yaşanmaya devam eden evlerin ölçeğinde de okunur. | Kaleiçi's history appears not only in monuments but also in the scale of its lived-in houses. |
| Timber projections | Ahşap üst katlar sokağa doğru uzanarak gölge, ritim ve daha samimi bir mekân hissi oluşturur. | Timber upper floors project toward the street, creating shade, rhythm, and intimacy. |
| Roofline | Kiremit çatılar, sokağı tek tek yapılardan bütün bir eski kent siluetine dönüştürür. | Tiled roofs turn separate houses into a continuous old-town silhouette. |

### AI 3D production prompt

```text
Create a lightweight mobile-ready GLB vignette representing Hesapçı Street in Kaleiçi, Antalya. Build a short gently curving stone lane framed by two or three stylized historic houses with warm masonry ground floors, timber-influenced upper volumes, bay windows, small balconies, terracotta tile roofs, restrained greenery, one street lamp, and a few pots. The scene must feel like a premium stylized heritage diorama, not a generic Mediterranean village. Preserve a clear walking corridor and strong leading lines. Separate paving, houses, timber upper floors, bay windows, balconies, and roofline into named meshes. Add all specified hotspot and focus empty nodes. Do not include people, shop brands, readable signs, vehicles, excessive props, full street blocks, baked lights, cameras, or UI markers.
```

### Camera choreography

- Default: eye-level view down the curve of the lane.
- `ancient_axis`: align with the street's leading line.
- `timber_and_bay`: tilt slightly upward toward one projecting upper floor.
- `roofline`: pull back enough to show the terracotta rhythm without exposing an empty world boundary.

---

## 6.3 Kesik Minare / Şehzade Korkut Mosque

**ID:** `kesik-minare`  
**Route role:** central history-layer landmark  
**Story promise:** one site repeatedly transformed by the civilizations of Kaleiçi

### Verified narrative foundation

The municipality describes the site as continuously transformed from the Hellenistic period to the Ottoman period. The area served as an agora in the Hellenistic and Roman periods; an Early Byzantine church was later built there and subsequently converted into a mosque during Şehzade Korkut's time. A major fire in 1895 damaged the structure and led to the name Kesik Minare. Ministry material also emphasizes the site's multi-period archaeological layers and the conservation of original stones. [Antalya Metropolitan Municipality - Kaleiçi](https://www.antalya.bel.tr/tr/kaleici) [Antalya Provincial Directorate of Culture and Tourism - Faith Tourism](https://antalya.ktb.gov.tr/TR-68451/inanc-turizmi.html)

Production must follow approved current reference photographs. It must not depict the site as an invented romantic ruin or choose an older pre-restoration silhouette without an explicit reference lock.

### Mode copy

**Quick - TR**  
Kesik Minare, Kaleiçi'nin farklı çağlarını tek noktada toplar. Aynı alan meydan, kilise ve cami olarak yeniden yorumlanmıştır. Dış cephedeki taş katmanları ve kemerli açıklıklara bakıp yapının zaman içinde nasıl değiştiğini düşün.

**Quick - EN**  
Kesik Minare gathers several ages of Kaleiçi in one place. The same site was reinterpreted as a civic space, a church, and a mosque. Look at the masonry and arched openings and imagine how the building changed over time.

**History - TR**  
Bu alan Helenistik ve Roma dönemlerinde kentin agora çevresinin bir parçasıydı. Erken Bizans çağında burada anıtsal bir kilise kuruldu; daha sonra yapı camiye dönüştürüldü. 1895 yangını yapıda ağır tahribat bıraktı ve Kesik Minare adı hafızaya yerleşti. Buradaki asıl hikâye tek bir dönem değil, aynı mekânın tekrar tekrar uyarlanmasıdır.

**History - EN**  
The area formed part of the city's agora setting in the Hellenistic and Roman periods. An important church was built here in the Early Byzantine age, and the structure was later converted into a mosque. The fire of 1895 caused severe damage and fixed the name Kesik Minare in local memory. Its defining story is adaptation across eras.

**Photo - TR**  
Tek bir cepheyi düz çekmek yerine kemerli açıklıkları, taş dokusunu ve minareyi farklı derinlik katmanlarına yerleştir. Yan ışık, yeni ve eski görünen taş yüzeyler arasındaki dokusal farkı daha okunur hale getirir.

**Photo - EN**  
Instead of flattening the facade, place the arched openings, masonry, and minaret on separate depth layers. Side light makes differences in stone texture easier to read.

### Story-driven node map

| Story key | Required geometry | Hotspot / focus node | What it explains |
| --- | --- | --- | --- |
| `layered_site` | `mesh_main_mass`, `mesh_masonry_layers` | `hotspot_layered_site`, `focus_layered_site` | The site carries multiple phases rather than one pure style. |
| `arched_openings` | `mesh_arched_openings` | `hotspot_arched_openings`, `focus_arched_openings` | Openings reveal changes in use and architectural language. |
| `minaret_memory` | `mesh_minaret_shaft`, `mesh_minaret_balcony`, `mesh_minaret_cap` | `hotspot_minaret_memory`, `focus_minaret_memory` | The minaret and the name preserve the memory of fire and restoration. |
| `courtyard_stones` | `mesh_courtyard`, `mesh_display_stones` | `hotspot_courtyard_stones`, `focus_courtyard_stones` | Conserved stone fragments make the archaeological process visible. |

### Hotspot microcopy

| Hotspot | Turkish | English |
| --- | --- | --- |
| Layered site | Bu yapının değeri tek bir döneme ait olmasından değil, farklı dönemlerin aynı yerde iz bırakmasından gelir. | The site's value comes not from one period but from several periods leaving traces in the same place. |
| Arched openings | Kemerli açıklıklar, yapının değişen işlevleri boyunca yeniden yorumlanan mimari dilini gösterir. | The arches reveal an architectural language repeatedly reinterpreted as the building's use changed. |
| Minaret memory | Kesik Minare adı, 19. yüzyıl sonundaki yangının kent hafızasında bıraktığı izi taşır. | The name Kesik Minare carries the memory of the late-19th-century fire. |
| Conserved stones | Belgelenen ve korunan taşlar, restorasyonun yalnızca yenileme değil, arkeolojik kayıt işi olduğunu hatırlatır. | Conserved stones show that restoration is also an act of archaeological recording. |

### AI 3D production prompt

```text
Create a mobile-ready GLB of the present-day exterior of Şehzade Korkut Mosque, commonly known as Kesik Minare, in Kaleiçi, Antalya. Use only approved current reference images for silhouette and restored condition. Express the site's layered history through readable masonry masses, arched openings, the present-day minaret form, courtyard edges, and a restrained selection of conserved stone fragments. Use premium stylized heritage realism with warm limestone, subtle material variation, and clean soft bevels. Separate all specified story parts into named meshes and add all hotspot and focus empty nodes. Do not invent a Roman temple, Byzantine church, ruined roof, missing tower, or historical reconstruction not visible in the approved present-day references. Do not include worshippers, text, signage, cars, baked lighting, cameras, or UI markers.
```

### Camera choreography

- Default: three-quarter exterior showing the main mass and minaret together.
- `layered_site`: widen to include masonry transitions.
- `arched_openings`: move closer at human eye level.
- `minaret_memory`: tilt upward without extreme perspective distortion.

---

## 6.4 Hıdırlık Tower / Hıdırlık Kulesi

**ID:** `hidirlik-tower`  
**Route role:** Quick route finale and Photo route golden-hour stop  
**Story promise:** a Roman monument whose meaning and use changed at the edge of the sea

### Verified narrative foundation

The tower consists of a square podium with a circular drum above it. The municipality states that it is thought to have been built as a monumental tomb in the first or second century CE. Twelve fasces motifs flank the entrance, and the structure was later incorporated into the Byzantine defense system and connected to the city walls. [Antalya Metropolitan Municipality - Kaleiçi](https://www.antalya.bel.tr/tr/kaleici)

Because the original function is expressed as an expert interpretation rather than absolute certainty, tourist copy must use wording such as "is thought to have been" and must not present the tower as definitively a lighthouse.

### Mode copy

**Quick - TR**  
Hıdırlık Kulesi, kare tabanı ve yuvarlak üst gövdesiyle Kaleiçi yürüyüşünün güçlü finalidir. Kulenin etrafında kısa bir tur at, taş kütlesini deniz ve parkla birlikte gör, sonra manzaraya zaman ayır.

**Quick - EN**  
With its square base and circular upper body, Hıdırlık Tower is a strong finale to the Kaleiçi walk. Circle the exterior, see the stone mass against the sea and park, then take a moment for the view.

**History - TR**  
Hıdırlık Kulesi'nin MS 1. ya da 2. yüzyılda anıtsal bir mezar olarak inşa edildiği düşünülür. Daha sonra Bizans savunma sistemine katılarak surlarla birleştirilmiştir. Kare podyum üzerindeki yuvarlak gövde, yapının ayırt edici formudur; giriş çevresindeki faskes motifleri ise Roma bağlamına işaret eder.

**History - EN**  
Hıdırlık Tower is thought to have been built as a monumental tomb in the first or second century CE. It was later incorporated into the Byzantine defense system and connected to the walls. Its circular body on a square podium defines the silhouette, while the fasces motifs near the entrance point to its Roman context.

**Photo - TR**  
Kuleyi denizden ayırmak yerine manzaranın parçası olarak kadrajla. Alçak güneşte yuvarlak gövdenin bir kenarı ışıkta, diğeri gölgede kalır ve form daha belirgin olur. Geniş açıda kulenin kare tabanını kaybetmemeye dikkat et.

**Photo - EN**  
Frame the tower as part of the coastal setting rather than isolating it from the sea. In low sun, one side of the circular body catches light while the other falls into shadow, making the form clearer. Keep the square base visible in wide shots.

### Story-driven node map

| Story key | Required geometry | Hotspot / focus node | What it explains |
| --- | --- | --- | --- |
| `square_and_circle` | `mesh_square_podium`, `mesh_circular_drum` | `hotspot_square_and_circle`, `focus_square_and_circle` | The contrasting forms create the tower's identity. |
| `entrance` | `mesh_entrance`, `mesh_entrance_corridor_hint` | `hotspot_entrance`, `focus_entrance` | The east entrance leads into the monument's inner spatial sequence. |
| `fasces` | `mesh_fasces_reliefs` | `hotspot_fasces`, `focus_fasces` | The carved motifs support the Roman funerary interpretation. |
| `defensive_context` | `mesh_wall_fragments`, `mesh_ground_edge` | `hotspot_defensive_context`, `focus_defensive_context` | The monument was later absorbed into the city's defenses. |

### Hotspot microcopy

| Hotspot | Turkish | English |
| --- | --- | --- |
| Square and circle | Kare podyum ile yuvarlak gövdenin birleşimi, kulenin tek bakışta tanınan siluetini oluşturur. | The combination of a square podium and circular body creates the tower's instantly recognizable silhouette. |
| Entrance | Doğu cephesindeki giriş, dışarıdaki ağır taş kütleden içteki daha kontrollü mekâna geçiş verir. | The east entrance marks the shift from the heavy exterior mass to a more controlled interior space. |
| Fasces motifs | Giriş çevresindeki faskes motifleri, yapının Roma dönemi ve anıtsal mezar yorumuyla ilişkilendirilir. | Fasces motifs near the entrance connect the monument to its Roman context and funerary interpretation. |
| Defensive context | Yapı daha sonra sur sistemine katılarak yeni bir savunma işlevi kazanmıştır. | The structure was later absorbed into the walls and given a defensive role. |

### AI 3D production prompt

```text
Create a mobile-ready GLB of the present-day Hıdırlık Tower in Antalya as a premium stylized heritage diorama. Preserve the heavy square stone podium, circular upper drum, east entrance, restrained cornice lines, visible entrance relief area, and a small amount of adjoining wall and coastal ground context. Use warm weathered limestone with selective vegetation in joints, but keep the silhouette clean. Add only enough sea-facing ground context to explain the tower's location; the app will render the sky and sea background. Separate all story parts into named meshes and add the specified hotspot and focus empty nodes. Do not present the tower as a fantasy lighthouse, do not invent battlements or a full interior, and do not include crowds, signs, flags with unreadable detail, baked lighting, cameras, or UI markers.
```

### Camera choreography

- Default: low three-quarter view showing square base and round body.
- `square_and_circle`: orbit about 20 degrees to make both forms readable.
- `fasces`: close detail at the entrance without entering the mesh.
- Photo mode finale: slowly reveal the sea-facing side using app background and lighting.

---

## 6.5 Yivli Minaret / Yivli Minare

**ID:** `yivli-minaret`  
**Route role:** History and Culture finale  
**Story promise:** the Seljuk signature that became a symbol of Antalya

### Verified narrative foundation

The municipality describes the minaret as 38 meters high, built mainly of brick and Horasan mortar, decorated with blue tiles, and reached internally by 90 steps. Ministry material identifies it as a symbol of Antalya and associates the complex with the Seljuk period. [Antalya Metropolitan Municipality - Kaleiçi](https://www.antalya.bel.tr/tr/kaleici) [Antalya Provincial Directorate of Culture and Tourism - Faith Tourism](https://antalya.ktb.gov.tr/TR-68451/inanc-turizmi.html)

### Mode copy

**Quick - TR**  
Yivli Minare, tuğla gövdesi ve dikey yivleriyle Antalya siluetinin en tanınır yapılarındandır. Aşağıdan yukarıya bakarken kare taş tabandan ince ve ritmik gövdeye geçişi fark et.

**Quick - EN**  
With its brick body and strong vertical fluting, Yivli Minaret is one of Antalya's most recognizable landmarks. Look upward from the stone base and notice how the structure becomes lighter and more rhythmic as it rises.

**History - TR**  
Yivli Minare, Selçuklu dönemi Kaleiçi'sinin kentte bıraktığı en güçlü imzalardan biridir. Tuğla ve Horasan harcıyla kurulan 38 metrelik gövde, yivlerle dikey parçalara ayrılır; mavi çini izleri sıcak tuğla rengine karşıtlık verir. Minare, tek bir yapıdan çok daha geniş bir külliye ve kent hafızasının simgesidir.

**History - EN**  
Yivli Minaret is one of the strongest Seljuk signatures in Kaleiçi. Its 38-meter brick-and-mortar shaft is divided into vertical flutes, while blue tile accents contrast with the warm brick. The minaret represents not only a single structure but also a wider complex and a lasting symbol of Antalya.

**Photo - TR**  
Minarenin tamamını almak için çok yaklaşmak yerine geriye çekil ve kiremit çatıları alt katman olarak kullan. Dikey yivlerin gölge üretmesi için güneşin tam karşıdan değil, yandan geldiği bir açı seç.

**Photo - EN**  
Step back rather than shooting from directly below, and use tiled roofs as a lower layer. Choose side light instead of flat frontal light so the vertical flutes cast readable shadows.

### Story-driven node map

| Story key | Required geometry | Hotspot / focus node | What it explains |
| --- | --- | --- | --- |
| `stone_base` | `mesh_stone_base` | `hotspot_stone_base`, `focus_stone_base` | The heavy square base anchors the tower. |
| `fluted_shaft` | `mesh_fluted_shaft` | `hotspot_fluted_shaft`, `focus_fluted_shaft` | The vertical flutes give the minaret its name and identity. |
| `tile_accents` | `mesh_tile_accents` | `hotspot_tile_accents`, `focus_tile_accents` | Blue and turquoise accents contrast with warm brick. |
| `balcony_and_crown` | `mesh_balcony`, `mesh_upper_shaft`, `mesh_conical_cap` | `hotspot_balcony_and_crown`, `focus_balcony_and_crown` | The upper sequence completes the vertical silhouette. |

### Hotspot microcopy

| Hotspot | Turkish | English |
| --- | --- | --- |
| Stone base | Kare taş taban, ince minare gövdesini zemine bağlayan ağır ve dengeli başlangıçtır. | The square stone base gives the slender shaft a heavy, balanced foundation. |
| Fluted shaft | Dikey yivler gövdeyi ritmik dilimlere ayırır ve minareye adını veren silueti oluşturur. | Vertical flutes divide the shaft into rhythmic segments and create the silhouette that gives the minaret its name. |
| Tile accents | Mavi ve turkuaz çini izleri, sıcak renkli tuğlaya belirgin bir Selçuklu kontrastı ekler. | Blue and turquoise tile accents create a distinct Seljuk contrast against the warm brick. |
| Balcony and crown | Şerefe, üst gövde ve konik külah yapının ince yükselişini tamamlar. | The balcony, upper shaft, and conical cap complete the tower's upward movement. |

### AI 3D production prompt

```text
Create a mobile-ready GLB of Antalya's Yivli Minaret as a premium stylized heritage asset. Preserve the recognizable square stone base, tall vertically fluted warm-brick shaft, restrained blue and turquoise tile accents, balcony, upper shaft, and conical cap. The silhouette and the rhythm of the flutes are the highest priorities. Use current approved reference photographs and accurate overall proportions. Keep surrounding complex geometry minimal and subordinate. Separate the stone base, fluted shaft, tile accents, balcony, upper shaft, and cap into named meshes, and add all specified hotspot and focus empty nodes. Do not create a generic cylindrical minaret, exaggerate the tile coverage, add fantasy ornament, include people or readable religious text, or export lights, cameras, and UI markers.
```

### Camera choreography

- Default: low three-quarter view with the whole minaret visible.
- `fluted_shaft`: move to mid-height framing and rake light across the grooves.
- `tile_accents`: close enough to read color without requiring microscopic texture detail.
- Finale: pull back to include a restrained old-town roof silhouette.

---

## 6.6 Old Marina / Yat Limanı

**ID:** `old-marina`  
**Route role:** Photo and Sunset finale  
**Story promise:** the ancient harbor continuing as a modern marina

### Verified narrative foundation

The municipality describes the harbor as a semicircular natural harbor built in the Hellenistic period, with an entrance about 110 meters wide. Current breakwaters are thought to stand on earlier wall remains; towers once guarded both sides of the entrance and a chain could close the harbor. The Ministry of Culture and Tourism notes that the ancient harbor is now used as a modern yacht marina and remains one of Kaleiçi's defining views. [Antalya Metropolitan Municipality - Kaleiçi](https://www.antalya.bel.tr/tr/kaleici) [Antalya Provincial Directorate of Culture and Tourism - Kaleiçi](https://antalya.ktb.gov.tr/TR-67575/kaleici.html)

No vanished towers or chain are reconstructed as physical geometry in the present-day model. Their former positions may be represented only by hotspot/focus transforms and an optional app overlay.

### Mode copy

**Quick - TR**  
Kaleiçi'nin eski limanı bugün yat marinası olarak yaşamaya devam ediyor. Surlar, dalgakıran ve tekneler aynı korunaklı koyda farklı zamanları yan yana getiriyor.

**Quick - EN**  
Kaleiçi's old harbor continues today as a yacht marina. Walls, breakwaters, and boats place different periods side by side within the same sheltered cove.

**History - TR**  
Yarım daire biçimindeki bu doğal liman, Helenistik dönemden beri kentin denizle kurduğu bağın merkezidir. Bugünkü dalgakıranların daha eski duvar kalıntıları üzerinde bulunduğu düşünülür. Bir zamanlar liman girişini kuleler ve aralarındaki zincir koruyordu; bugün aynı koy turizm ve deniz yaşamıyla varlığını sürdürür.

**History - EN**  
This semicircular natural harbor has shaped the city's relationship with the sea since the Hellenistic period. Today's breakwaters are thought to follow earlier wall remains. Towers and a chain once protected the entrance; the same cove now continues through tourism and marina life.

**Photo - TR**  
Gün batımından hemen sonra su yüzeyindeki yansımaları ve teknelerin tekrar eden direklerini kullan. Dalgakıranı kadrajın yönlendirici çizgisi yap; gökyüzünü fazla büyütmek yerine liman, sur ve su katmanlarını dengede tut.

**Photo - EN**  
Just after sunset, use reflections on the water and the repeating rhythm of masts. Let the breakwater guide the eye, and balance harbor, walls, and water instead of filling the frame with sky.

### Story-driven node map

| Story key | Required geometry | Hotspot / focus node | What it explains |
| --- | --- | --- | --- |
| `natural_cove` | `mesh_harbor_basin`, `mesh_cliff_edges` | `hotspot_natural_cove`, `focus_natural_cove` | The sheltered semicircular form enabled the harbor. |
| `breakwaters` | `mesh_breakwater_left`, `mesh_breakwater_right`, `mesh_wall_fragments` | `hotspot_breakwaters`, `focus_breakwaters` | Present structures follow a much older maritime edge. |
| `historic_entrance` | no reconstructed tower mesh | `hotspot_historic_entrance`, `focus_historic_entrance` | Towers and a chain once controlled the harbor entrance. |
| `living_marina` | `mesh_docks`, `pivot_boat_01_bob > mesh_boat_01`, `pivot_boat_02_bob > mesh_boat_02`, `mesh_masts` | `hotspot_living_marina`, `focus_living_marina` | The harbor's function continues in a modern tourism setting. |

### Hotspot microcopy

| Hotspot | Turkish | English |
| --- | --- | --- |
| Natural cove | Yarım daire biçimindeki korunaklı koy, buranın yüzyıllar boyunca liman olarak kullanılmasını sağladı. | The sheltered semicircular cove allowed this place to function as a harbor for centuries. |
| Breakwaters | Bugünkü dalgakıranların daha eski liman duvarı kalıntılarının üzerinde yer aldığı düşünülür. | Today's breakwaters are thought to stand on the remains of earlier harbor walls. |
| Historic entrance | Bir zamanlar girişin iki yanında kuleler bulunuyor ve aralarındaki zincir limanı kapatabiliyordu. | Towers once stood on both sides of the entrance, with a chain capable of closing the harbor. |
| Living marina | Antik liman ortadan kaybolmadı; işlevini değiştirerek modern yat marinası olarak yaşamaya devam etti. | The ancient harbor did not disappear; it changed function and continues as a modern yacht marina. |

### AI 3D production prompt

```text
Create a lightweight mobile-ready GLB vignette of Antalya's present-day Old Marina in Kaleiçi. Build a readable semicircular harbor basin with stylized deep-blue water, two restrained breakwater edges, surviving wall fragments, a small dock, two low-detail local-style boats, a few separate masts, and simplified cliff or old-town edge masses. The composition must work as a premium stylized heritage diorama and support sunset and blue-hour lighting from the app. Separate the harbor basin, breakwaters, wall fragments, docks, boats, and masts into named meshes. Add the specified hotspot and focus empty nodes, including transforms marking the historical entrance without reconstructing vanished towers or chain. Do not build a full city, luxury superyachts, modern branded boats, fantasy fortifications, people, signs, baked lighting, cameras, or UI markers.
```

### Camera choreography

- Default: elevated three-quarter view reading the semicircular basin.
- `breakwaters`: lower the view so the breakwater becomes a leading line.
- `historic_entrance`: frame the two entrance sides and show an app-only dotted chain overlay if desired.
- `living_marina`: settle near water level for reflections and mast rhythm.

## 7. Application content contract

The application keeps content separate from GLB geometry:

```ts
type LandmarkHotspot = {
  id: string;
  hotspotNode: string;
  focusNode: string;
  focusMeshes: string[];
  title: { tr: string; en: string };
  description: { tr: string; en: string };
};

type LandmarkStory = {
  id: string;
  modelPath: string;
  arrival: { tr: string; en: string };
  stories: {
    quick: { tr: string; en: string };
    history: { tr: string; en: string };
    photo: { tr: string; en: string };
  };
  hotspots: LandmarkHotspot[];
  nextStopIds: string[];
};
```

If a hotspot node is absent, the app logs the missing node in development and hides that marker in production. The rest of the landmark remains usable. If a GLB fails to load, the page displays an approved poster image with the same text content.

## 8. Production workflow

For each asset:

1. Collect at least three current reference images: front or hero view, side or three-quarter view, and close material/detail view.
2. Lock the present-day silhouette and visible condition.
3. Generate or model a first-pass asset using the approved prompt.
4. Verify major proportions before adding surface detail.
5. Split the approved storytelling meshes and add hotspot/focus empties.
6. Export GLB using the global naming and scale standard.
7. Run glTF validation and inspect in the actual React Three Fiber viewer.
8. Check every hotspot at mobile portrait size.
9. Optimize geometry and textures without renaming nodes.
10. Revalidate after optimization.

## 9. Acceptance criteria

An asset is accepted only if:

- its silhouette is recognizable against approved references;
- every story claim maps to a visible mesh or deliberate contextual focus point;
- all required mesh, hotspot, and focus node names match this document exactly;
- no unsupported historical reconstruction is presented as current reality;
- Turkish and English copy describe the same fact and action;
- the GLB passes validation without errors;
- file size, triangle count, and material count stay within the assigned budget;
- the default camera shows the complete subject without clipping;
- hotspot markers remain aligned after model rotation and scaling;
- the experience still works with motion reduction enabled;
- an image fallback exists before the asset is used in the demo.

## 10. Source policy

Primary factual sources for this MVP are:

- [Antalya Metropolitan Municipality - Kaleiçi cultural inventory](https://www.antalya.bel.tr/tr/kaleici)
- [Antalya Provincial Directorate of Culture and Tourism - Kaleiçi](https://antalya.ktb.gov.tr/TR-67575/kaleici.html)
- [Antalya Provincial Directorate of Culture and Tourism - Faith Tourism](https://antalya.ktb.gov.tr/TR-68451/inanc-turizmi.html)
- [Muratpaşa Municipality-branded Kaleiçi map](https://kaleicioldtown.com/Uploads/turkishMap.pdf)
- [Akdeniz University survey thesis - Hıdırlık Tower](https://avesis.akdeniz.edu.tr/yonetilen-tez/92bee2f0-71b2-4b2b-898d-cf84c6c23d01/hidirlik-kulesi-antalyada-bir-anit-mezar-arkeolojisi-rolove-restitusyon-restorasyon-projeleri)
- [Istanbul University thesis source - Hadrian's Gate height anchor](https://nek.istanbul.edu.tr/ekos/TEZ/24525.pdf)

When sources disagree, copy uses cautious wording such as "is thought to have been" and avoids precise claims that are not necessary for the experience. Model production follows approved current photographs for visible form; narrative sources do not authorize speculative reconstruction.

## 11. Mandatory 3D Gen prompt schema

Every asset request sent to 3D Gen must use this structure. Values come from the landmark brief and the asset-specific requirements in Section 12.

```text
ASSET:
[Asset name, route role, and story purpose]

REFERANSLAR:
1. Ana form ve silüet: [attached current reference]
2. Ön yüz detayları: [attached current reference]
3. Yan profil ve kalınlık: [attached current reference]
4. Malzeme ve renk: [attached close reference]
5. Açık/kapalı veya güncel durum: [attached current-condition reference]

ÖLÇÜ:
Durum: VERIFIED / REFERENCE_CALIBRATED / VIGNETTE_TARGET
Genişlik:
Derinlik:
Yükseklik:
Doğrulanmış anchor:
1 Blender Unit = 1 metre
Blender Z-up kullanılacak; root Three.js için elle döndürülmeyecek.

BİREBİR KORU:
- [recognizable silhouette]
- [story-critical architectural part]
- [story-critical material/color relationship]

DEĞİŞTİRİLEBİLİR:
- [non-story micro detail that may be simplified]
- [environment detail that may be reduced]

MODÜLER PARÇALAR:
- <asset_id>_root
- mesh_<story_part>
- hotspot_<story_key> (Empty)
- focus_<story_key> (Empty)
- pivot_<part>_<motion> only when a real runtime motion is required
- optional_<detail> only when explicitly approved

HAREKETLER:
- Landmark varsayılan olarak statik olacak.
- GLB içine keyframe animasyon ekleme.
- Varsa runtime hareketini ve local ekseni açıkça yaz.
- Hareketli mesh ilgili pivotun child'ı olacak.

MATERYALLER:
- Her materyalin adı, ana rengi, metallic ve roughness hedefi yazılacak.
- Stone/brick metallic = 0.
- Şeffaflık yalnızca zorunluysa kullanılacak.
- Hotspot rengi veya glow GLB materyali olmayacak; uygulama render edecek.

THREE.JS KURALLARI:
- Blender Light, kamera, floor veya background ekleme.
- hotspot_* ve focus_* noktalarını Empty node olarak oluştur.
- Pivotlar gerçek hareket ekseninde ve local transform ile çalışacak.
- Tüm hareketli parçalar ilgili pivotun child'ı olacak.
- Root world origin'de olacak; scale 1/1/1, rotation 0/0/0 ve transformlar temiz olacak.
- Uygulamanın değiştireceği proxy materyalleri açıkça isimlendir.
- Anlamlı mesh ve material isimleri kullan; .001 benzeri suffix bırakma.

OPTİMİZASYON:
- Hedef maksimum triangle: [asset budget]
- Texture çözünürlüğü: [1K/2K]
- Tekrar eden parçaları modüler veya instance-friendly tut.
- Görünmeyen iç geometri oluşturma.
- Küçük detayları normal/roughness dokusuna taşı.

EXPORT:
- glTF 2.0 binary GLB
- Texture'lar embedded
- Kamera, ışık, floor ve background yok
- Node ve material isimlerini koru
- Ben "hazır" demeden export alma

ONAY KAPILARI:
1. Referans kilidi
2. Ölçülü blockout ve bounding box
3. Modüler parça ve node hiyerarşisi
4. Materyal görünümü
5. GLB export

KESİNLİKLE YAPMA:
- Havada duran çizgi veya desteksiz dekorasyon
- Referansta olmayan tarihsel rekonstrüksiyon
- Tüm yapıyı tek parça mesh yapma
- Gereksiz wireframe veya aşırı küçük geometri
- Görünmeyen iç mekân üretme
- Story Bible'da karşılığı olmayan hotspot veya hareket ekleme
- Root'u Three.js Y-up için elle 90 derece çevirme
```

The words inside square brackets describe the category of value required. They are replaced by the approved asset data when a production request is created; they are not permission for 3D Gen to improvise.

## 12. Asset-specific 3D Gen requirements

### 12.1 `hadrian-gate.glb`

**Asset role:** hero model and the common threshold for all three routes.

**Reference pack:** current full-front view, front ornament/column close-up, three-quarter side showing passage depth, warm stone material close-up, and current open-passage condition. The attached images must all represent the same current restoration state.

**Dimensions:** `REFERENCE_CALIBRATED`. Use the published approximate height of 8 m as the vertical anchor; derive width and depth from approved multi-view references and record the final numeric bounding box at blockout approval. [Istanbul University thesis source](https://nek.istanbul.edu.tr/ekos/TEZ/24525.pdf)

**Preserve exactly:** three-arch rhythm; column spacing; passage depth; two framing towers; relationship between arch openings and upper stone mass.

**May simplify:** micro chips and stains; unseen rear wall detail; tiny carved ornament that does not affect the front silhouette.

**Required hierarchy:** all nodes in the Hadrian story map, with arches kept separate and columns grouped by front/back facade. No moving parts.

**Materials:** warm stone `#C8AC7E`, metallic `0`, roughness `0.72-0.88`; deep crevice stone `#6F6255`, metallic `0`, roughness `0.85`. No transparent material.

**Optimization:** maximum 150k triangles; 2K hero atlas allowed; maximum six materials.

**Open/closed state:** passages visibly open; no gate leaf, door pivot, or invented closing mechanism.

### 12.2 `hesapci-street.glb`

**Asset role:** reusable atmosphere vignette and visual transition between landmarks.

**Reference pack:** approved Hesapçı/Kaleiçi street hero view, facade close-up, street side-depth reference, stone/timber/roof material sheet, and a current unobstructed daytime street condition.

**Dimensions:** `VIGNETTE_TARGET`. Envelope: 24 m width, 18 m depth, 12 m maximum height. This is a bounded storytelling scene, not a claim about the full real street.

**Preserve exactly:** clear curving walking line; two or three house rhythm; warm lower masonry; projecting upper floors; terracotta roof silhouette.

**May simplify:** number of windows; courtyard depth; plants, pots, and lamps; unseen rear faces of houses.

**Required hierarchy:** street base, paving, each house, timber upper volume, bay windows, balconies, roofs, and all story hotspot/focus nodes. No moving doors or shutters in P0.

**Materials:** paving stone `#9A8873`, roughness `0.9`; warm plaster/stone `#C8AC7E`, roughness `0.8`; timber `#5A3C2A`, roughness `0.78`; terracotta `#A9573F`, roughness `0.82`; window glass uses opaque dark reflection, not alpha blending.

**Optimization:** maximum 60k triangles; 1K atlas; maximum four materials.

**Open/closed state:** exterior street only; interiors remain closed and are not modeled.

### 12.3 `kesik-minare.glb`

**Asset role:** the history route's main multi-period storytelling asset.

**Reference pack:** current post-restoration full exterior, main facade/arched openings, three-quarter profile including the minaret, stone-layer close-up, and current restored roof/minaret condition. Pre-restoration and post-restoration images must never be mixed in one form brief.

**Dimensions:** `REFERENCE_CALIBRATED`. Overall width, depth, and height must be derived from one approved current-condition reference set or a measured drawing. The numeric bounding box is mandatory at blockout approval; no guessed dimensions may enter the final prompt.

**Preserve exactly:** present-day silhouette; minaret relationship to the main mass; arched openings; visible masonry transitions; courtyard edge used by the story.

**May simplify:** number of individual stones; unseen roof surfaces; minor courtyard objects; non-story interior structure.

**Required hierarchy:** main mass, masonry layer mesh, arched openings, minaret shaft/balcony/cap, courtyard, display stones, and all story hotspot/focus nodes. No doors, worship animation, or historical-state morph.

**Materials:** main limestone `#BFA57D`, metallic `0`, roughness `0.82`; darker aged stone `#786A5B`, metallic `0`, roughness `0.9`; roof/wood accents reference-matched.

**Optimization:** maximum 80k triangles; 2K only if the masonry atlas remains legible, otherwise 1K; maximum four materials.

**Open/closed state:** exterior-only model; visitor access and interior state are outside GLB scope.

### 12.4 `hidirlik-tower.glb`

**Asset role:** Quick route finale and Photo route golden-hour landmark.

**Reference pack:** current sea-facing hero view, entrance/fasces detail, side profile showing square-to-circular transition, weathered stone close-up, and current exterior condition.

**Dimensions:** `VERIFIED` for the principal plan anchors: lower podium approximately 17.20 x 17.30 m and upper circular drum approximately 7.95 m in diameter. Overall height remains `REFERENCE_CALIBRATED` from the same approved reference set and must be recorded at blockout approval. [Akdeniz University survey thesis](https://avesis.akdeniz.edu.tr/yonetilen-tez/92bee2f0-71b2-4b2b-898d-cf84c6c23d01/hidirlik-kulesi-antalyada-bir-anit-mezar-arkeolojisi-rolove-restitusyon-restorasyon-projeleri)

**Preserve exactly:** square podium; centered circular drum; entrance orientation; fasces relief zone; heavy, compact silhouette.

**May simplify:** individual stone count; vegetation in joints; unseen interior corridor; surrounding archaeological detail outside the story frame.

**Required hierarchy:** square podium, circular drum, entrance, entrance corridor hint, fasces relief mesh, restrained wall fragments, ground edge, and all story hotspot/focus nodes. Static asset; no rotating tower or opening door.

**Materials:** weathered limestone `#A98F6D`, metallic `0`, roughness `0.88`; deep joint tone `#62564A`, metallic `0`, roughness `0.95`.

**Optimization:** maximum 80k triangles; 1K material set with optional 2K normal map; maximum four materials.

**Open/closed state:** exterior-only; no explorable interior.

### 12.5 `yivli-minaret.glb`

**Asset role:** History and Culture route finale and Seljuk visual signature.

**Reference pack:** full-height current hero view, fluted-shaft close-up, side profile and base transition, brick/turquoise tile material close-up, and current balcony/cap condition.

**Dimensions:** `VERIFIED` height anchor of 38 m. Base width and depth are `REFERENCE_CALIBRATED` from the approved current references; the numeric blockout bounding box is mandatory before export. [Antalya Metropolitan Municipality inventory](https://www.antalya.bel.tr/tr/kaleici)

**Preserve exactly:** tall slender silhouette; vertical flute count and rhythm as seen in references; square base transition; restrained blue/turquoise tile placement; balcony and cap proportions.

**May simplify:** individual brick geometry; tiny balcony ornament; unseen stair interior; surrounding complex beyond a minimal base cue.

**Required hierarchy:** stone base, fluted shaft, tile accents, balcony, upper shaft, conical cap, and all story hotspot/focus nodes. No internal stair geometry or moving parts.

**Materials:** brick `#A9573F`, metallic `0`, roughness `0.78`; stone base `#9B866B`, metallic `0`, roughness `0.86`; tile accent `#2E8B8B`, metallic `0`, roughness `0.48`.

**Optimization:** maximum 80k triangles; 2K vertical atlas allowed; maximum four materials. Flutes must be geometry; individual bricks should be normal/roughness detail.

**Open/closed state:** exterior-only; balcony and stair access are not modeled.

### 12.6 `old-marina.glb`

**Asset role:** Photo and Sunset route finale and living-harbor vignette.

**Reference pack:** elevated current harbor view, breakwater detail, side/depth view of basin and cliff edge, water/wall/boat material sheet, and current open-marina condition.

**Dimensions:** `VIGNETTE_TARGET`. Envelope: 36 m width, 30 m depth, 10 m maximum built height. This is a representative harbor slice, not a scale model of the complete 110 m entrance.

**Preserve exactly:** readable semicircular basin; two-sided entrance; breakwater leading lines; wall-to-water relationship; small-boat rather than luxury-marina character.

**May simplify:** number and type of boats; dock furniture; distant buildings; water geometry density; cliff detail outside the camera frame.

**Required hierarchy:** harbor basin, `mesh_water_proxy`, both breakwaters, wall fragments, docks, `pivot_boat_01_bob > mesh_boat_01`, `pivot_boat_02_bob > mesh_boat_02`, masts, and all story hotspot/focus nodes.

**Runtime motion:** no baked GLB animation. Author each boat pivot at the boat's waterline center in Blender. After loading, the app may apply a subtle Three.js local Y translation for bob, local X rotation for pitch, and local Z rotation for roll. The app replaces `mat_water_proxy` with a runtime water material. Masts remain children of their corresponding boat.

**Materials:** water proxy `#176B87`, metallic `0`, roughness `0.35`, opaque; warm wall stone `#A98F6D`, roughness `0.88`; wood dock/boats `#6A4934`, roughness `0.75`; off-white boat accent `#D8D1C2`, roughness `0.7`.

**Optimization:** maximum 60k triangles; 1K atlas; maximum four materials. Water is one low-density plane; no simulated wave geometry.

**Open/closed state:** open harbor condition; no moving bridge, gate, or reconstructed historical chain.

## 13. Reference and export approval rule

The structured prompt is considered production-ready only when all five references are attached and the dimension status is explicit. 3D Gen may create a blockout before all numeric dimensions are known, but it may not add materials, finalize topology, or export a GLB until the blockout bounding box and node hierarchy are approved.

This rule prevents a visually attractive but unusable single-mesh result and keeps the story, geometry, pivots, and Three.js runtime contract aligned.
