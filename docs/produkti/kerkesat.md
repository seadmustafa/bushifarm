# Kërkesat e produktit

> **Statusi:** propozim për miratim. Kodet (p.sh. `PAS-02`) përdoren edhe te detyrat, testet dhe commit-et.

**Prioriteti:** `D` duhet patjetër, `R` rekomandohet, `M` mund të presë. **Etapa** lidhet me [planin e punës](etapat.md).

## Harta e moduleve

```mermaid
mindmap
  root((BushiFarm))
    Publiku
      Kryefaqja
      Vicat
      Pasaporta
      Kamera live
      Kontakti
    Sallat
      Planifikuesi
      Ofertat
      Rezervimet
      Dorëzimet
    Ferma
      Tufa
      Shëndeti
      Kërkesat
      Kamerat
      Përmbajtja
    E ardhmja
      Parashikimi
      Kamera me AI
      Sensorët
```

## Faqja publike

| Kodi | Kërkesa | Prioriteti | Etapa |
| --- | --- | :---: | :---: |
| `PUB-01` | Kryefaqja shpjegon ofertën dhe të çon te vicat, kamera dhe kërkesa për ofertë | D | M1 |
| `PUB-02` | Lista e vicave filtrohet sipas mënyrës së shitjes, racës, peshës dhe disponueshmërisë | D | M1 |
| `PUB-03` | Çdo faqe ekziston në shqip, anglisht dhe italisht, me adresë të vetën | D | M1 |
| `PUB-04` | Kontakti ka formular, telefon, WhatsApp dhe orarin e vizitave | D | M1 |
| `PUB-05` | Formulari i ofertës merr datën, të ftuarit, mënyrën dhe kontaktin | D | M1 |
| `PUB-06` | Certifikatat dhe siguria ushqimore kanë faqen e tyre | R | M1 |
| `PUB-07` | Galeria dhe vlerësimet e klientëve | M | M2 |
| `PUB-08` | Vizita në fermë caktohet në orare të lira | R | M2 |

## Pasaporta e vicit

| Kodi | Kërkesa | Prioriteti | Etapa |
| --- | --- | :---: | :---: |
| `PAS-01` | Kërkimi me numër matrikulli hap pasaportën | D | M1 |
| `PAS-02` | Pasaporta tregon racën, gjininë, moshën, peshën me datë dhe gjendjen | D | M1 |
| `PAS-03` | Numri që nuk ekziston jep një mesazh të qartë, pa humbur atë që u shkrua | D | M1 |
| `PAS-04` | Kurba e rritjes ndërtohet nga peshimet reale | D | M2 |
| `PAS-05` | Pesha parashikohet për një datë të zgjedhur, me kufijtë e pasigurisë | R | M2 |
| `PAS-06` | Blerësi me rezervim sheh kartelën e plotë dhe dokumentet | D | M3 |
| `PAS-07` | Kodi QR hap pasaportën nga tavolina ose paketimi | R | M3 |

## Kamera live

| Kodi | Kërkesa | Prioriteti | Etapa |
| --- | --- | :---: | :---: |
| `KAM-01` | Një kamerë publike transmeton brenda orarit të caktuar | D | M1 |
| `KAM-02` | Stafi i fik të gjitha kamerat publike me një veprim | D | M1 |
| `KAM-03` | Jashtë orarit ose kur bie lidhja, faqja shpjegon pse nuk ka pamje | D | M1 |
| `KAM-04` | Stafi zgjedh cilat kamera janë publike | D | M1 |
| `KAM-05` | Matrikulli në pamje hap pasaportën e vicit | R | M4 |
| `KAM-06` | Salla merr një link privat për vicat e rezervuar | R | M3 |

`KAM-05` paraqitet në maket si drejtim i produktit. Në pamje reale kërkon njohje automatike të matrikullit, prandaj qëndron te M4. Deri atëherë, stafi shënon me dorë cilët vica janë në çdo zonë.

## Shitjet te sallat

| Kodi | Kërkesa | Prioriteti | Etapa |
| --- | --- | :---: | :---: |
| `SHI-01` | Çdo kërkesë shfaqet te tabela e shitjeve me datë, sasi dhe kontakt | D | M1 |
| `SHI-02` | Planifikuesi sugjeron vica konkretë sipas datës, të ftuarve dhe menysë | D | M3 |
| `SHI-03` | Kërkesa i mban vicat përkohësisht, pastaj i liron vetë | D | M3 |
| `SHI-04` | Oferta dërgohet me çmim, afat dhe kushte | D | M3 |
| `SHI-05` | Kapari shënohet si i marrë dhe e konfirmon rezervimin | D | M3 |
| `SHI-06` | Salla sheh rezervimet, dokumentet dhe porositë e saj në portal | D | M3 |
| `SHI-07` | Dorëzimi ka datë, orë, marrës dhe dokumente | D | M3 |
| `SHI-08` | Porosia e kaluar përsëritet me një datë të re | M | M3 |

## Ferma

| Kodi | Kërkesa | Prioriteti | Etapa |
| --- | --- | :---: | :---: |
| `FER-01` | Stafi shton dhe ndryshon vica, me matrikull unik | D | M1 |
| `FER-02` | Stafi regjistron një peshim me datë | D | M1 |
| `FER-03` | Vici bllokohet për shitje deri në datën që cakton veterineri | D | M1 |
| `FER-04` | Kartela ruan vaksina, mjekime, vizita dhe periudha pritjeje | D | M2 |
| `FER-05` | Kujtesat njoftojnë për vaksina dhe kontrolle | D | M2 |
| `FER-06` | Punëtori punon nga telefoni, edhe pa internet | R | M2 |
| `FER-07` | Rolet kufizojnë çfarë sheh dhe ndryshon secili | D | M2 |
| `FER-08` | Tekstet dhe fotot ndryshohen pa programues, në tri gjuhë | D | M1 |
| `FER-09` | Raporti tregon koston dhe fitimin për vic | R | M3 |

Te M1 ka vetëm dy nivele qasjeje: pronar dhe staf. Rolet e plota vijnë me `FER-07`.

## Ferma e zgjuar

| Kodi | Kërkesa | Prioriteti | Etapa |
| --- | --- | :---: | :---: |
| `ZGJ-01` | Parashikimi i rritjes merr parasysh racën, moshën dhe ushqimin | M | M4 |
| `ZGJ-02` | Kamera sinjalizon vicin që nuk ha ose nuk lëviz si zakonisht | M | M4 |
| `ZGJ-03` | Sensorët matin temperaturën dhe lagështinë në stallë | M | M4 |
| `ZGJ-04` | Kërkesa parashikohet sipas sezonit të dasmave | M | M4 |

## Kriteret e pranimit

Këto janë rastet që vendosin nëse produkti është i besueshëm.

**`PAS-01`, kërkimi i matrikullit**
- *Duke pasur* vicin `0412` në faqen publike, *kur* shkruaj `0412` ose `AL 0412`, *atëherë* hapet pasaporta e tij.
- *Kur* shkruaj një numër që nuk ekziston, *atëherë* shoh një shpjegim dhe numri mbetet në fushë.
- *Kur* vici ekziston por nuk është publik, *atëherë* përgjigjja është e njëjtë si për numrin që nuk ekziston.

**`FER-03`, bllokimi pas mjekimit**
- *Duke pasur* një vic me pritje deri më 5 janar, *kur* dikush provon ta rezervojë më 4 janar, *atëherë* sistemi e refuzon dhe tregon datën.
- *Kur* kalon data, *atëherë* bllokimi hiqet vetë.
- *Kur* bllokohet një vic i rezervuar, *atëherë* shitjet njoftohen menjëherë.

**`SHI-03`, mbajtja e përkohshme**
- *Kur* dy salla kërkojnë të njëjtin vic në të njëjtin çast, *atëherë* vetëm njëra e merr dhe tjetra sheh alternativa.
- *Kur* afati mbaron pa ofertë, *atëherë* vicat lirohen dhe salla njoftohet.

**`KAM-02`, fikja e menjëhershme**
- *Kur* stafi shtyp "Fiki të gjitha menjëherë", *atëherë* pamja publike ndalet brenda 10 sekondave, edhe për ata që po e shohin.

## Kërkesat e cilësisë

| Fusha | Synimi |
| --- | --- |
| Shpejtësia | LCP nën 2,5 s dhe INP nën 200 ms, në 75% të vizitave nga telefoni |
| Aksesueshmëria | WCAG 2.2, niveli AA |
| Disponueshmëria | 99,5% në muaj për faqen publike |
| Rikuperimi | Humbja maksimale e të dhënave 1 orë, rikthimi brenda 4 orëve |
| Pajisjet | Dy versionet e fundit të Chrome, Safari, Edge dhe Firefox, nga 360 px |

**Vazhdo me:** [Rregullat e biznesit](rregullat-e-biznesit.md)
