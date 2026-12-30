![Dizajni](../images/grafika/baneri-dizajni.png)

# Sistemi i dizajnit

> **Statusi:** versioni i parë, në pritje të komenteve. Vlerat janë ato që përdorin [maketet](ekranet.md).

## Ideja

**Matrikulli i verdhë është produkti.** Çdo vic ka një të tillë në vesh, prandaj ai është logoja, butoni kryesor, etiketa në kamerë dhe çelësi që hap pasaportën. Asgjë tjetër në faqe nuk e përdor atë formë.

## Ngjyrat

![Paleta](../images/grafika/paleta.png)

### Kontrasti

Raportet janë llogaritur me formulën e WCAG. Kufiri AA është 4,5 për tekstin dhe 3 për kufijtë e fushave.

| Teksti | Sfondi | Raporti | AA |
| --- | --- | :---: | :---: |
| Boja `#16211B` | E bardhë | 16,6 | ✅ |
| Teksti dytësor `#4D5B53` | E bardhë | 7,2 | ✅ |
| E bardhë | E gjelbër e thellë `#12402F` | 11,7 | ✅ |
| Boja | Matrikulli `#FFD02E` | 11,3 | ✅ |
| Boja | Rozë `#F0B9A8` | 9,6 | ✅ |
| I shëndetshëm `#17603A` | `#D9F0E0` | 6,3 | ✅ |
| Në vëzhgim `#9A3F0D` | `#FFE8D6` | 5,7 | ✅ |
| Bllokuar `#8A1F3D` | `#FBE0E7` | 7,2 | ✅ |
| Kufiri i fushës `#7D8B83` | E bardhë | 3,6 | ✅ |
| Matrikulli `#FFD02E` | E bardhë | 1,5 | ❌ |

E verdha nuk përdoret kurrë si tekst ose ikonë mbi të bardhë. Mbi të vendoset gjithmonë teksti i errët.

## Tipografia

![Tipografia](../images/grafika/tipografia.png)

| Roli | Fonti | Madhësia | Rreshti |
| --- | --- | --- | :---: |
| Titulli i seksionit | Familjen Grotesk 700 | 30 deri 48 px, sipas ekranit | 1,05 |
| Titulli i kartës | Familjen Grotesk 700 | 21 px | 1,2 |
| Teksti | Instrument Sans 400 | 17 px | 1,5 |
| Etiketa e fushës | Instrument Sans 600 | 15 px | 1,5 |
| Butoni | Instrument Sans 600 | 16 px | 1,5 |

Titujt shkruhen si fjali të zakonshme, jo me shkronja të mëdha.

## Komponentët

![Komponentët](../images/grafika/komponentet.png)

| Komponenti | Rregulli |
| --- | --- |
| **Butoni i verdhë** | Veprimi kryesor mbi sfond të errët. Një i vetëm për pamje. |
| **Butoni i gjelbër** | Veprimi kryesor mbi sfond të çelur |
| **Butoni me kufi** | Veprimi dytësor |
| **Gjendja** | Pikë, ngjyrë dhe tekst bashkë. Ngjyra vetëm nuk mjafton. |
| **Matrikulli** | I verdhë i lirë, blu i rezervuar, portokalli në vëzhgim, rozë i bllokuar |
| **Fusha** | Etiketa sipër, gabimi poshtë, 48 px e lartë |
| **Karta e vicit** | E gjitha hap pasaportën |

## Hapësira dhe forma

| Elementi | Vlera |
| --- | --- |
| Gjerësia maksimale e përmbajtjes | 1240 px |
| Rrezja e butonave dhe fushave | 12 px |
| Rrezja e kartave | 20 px |
| Hapësira midis kartave | 20 px |
| Hapësira vertikale e seksionit | 48 deri 88 px, sipas ekranit |
| Lartësia minimale e prekjes | 44 px, 48 px për butonat |

## Tokenët

```css
:root {
  --tag: #ffd02e;
  --deep: #12402f;
  --grass: #2b7a4b;
  --sky: #d3eaf1;
  --pink: #f0b9a8;
  --ink: #16211b;
  --mute: #4d5b53;
  --soft: #eef5f0;
  --line: #d5ddd7;

  --ok: #17603a;       --ok-bg: #d9f0e0;
  --watch: #9a3f0d;    --watch-bg: #ffe8d6;
  --blocked: #8a1f3d;  --blocked-bg: #fbe0e7;

  --radius-control: 12px;
  --radius-card: 20px;
}
```

## Lëvizja

Faqja nuk ka animacione dekorative. Fotot qëndrojnë të palëvizshme dhe e vetmja lëvizje është videoja e kamerës. Çdo kalim që shtohet më vonë fiket kur përdoruesi ka zgjedhur "zvogëlo lëvizjen" në pajisje.

## Aksesueshmëria

- [ ] Çdo veprim kryhet vetëm me tastierë dhe fokusi shihet qartë
- [ ] Kurba e rritjes ka edhe një tabelë me të njëjtat shifra
- [ ] Kamera ka përshkrim me tekst dhe nuk luan zë vetvetiu
- [ ] Rrëshqitësit kanë edhe fushë ku shkruhet numri
- [ ] `lang` ndryshon sipas gjuhës së faqes
- [ ] Teksti zmadhohet deri në 200% pa humbur përmbajtje

## Fotot

![Tre vica në stallë me matrikuj në vesh](../images/foto/kryefaqja.jpg)

- Përdoren vetëm foto reale, jo vizatime.
- Matrikulli i verdhë vendoset mbi foto, poshtë majtas, që numri të lexohet gjithmonë.
- Sfondi i fotos nuk mbulohet me tekst. Titulli qëndron pranë saj, mbi ngjyrë të plotë.
- Çdo foto ka përshkrim me tekst në tri gjuhët.
- Fotot e tanishme janë shembuj falas. [Burimi dhe licenca e secilës](fotot.md) mbahen të shënuara.

Fotoja e vicit në fermë bëhet në lartësinë e syve, me kokën dhe matrikullin në qendër, me dritë dite dhe pa njerëz në sfond.

**Vazhdo me:** [Udhëzuesi i ekraneve](ekranet.md)
