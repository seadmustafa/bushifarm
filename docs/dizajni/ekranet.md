# Udhëzuesi i ekraneve

> **Statusi:** maketet v2, me foto reale, 30 dhjetor 2026. Vicat, sallat, datat dhe peshat janë shembuj. Formularët nuk dërgojnë asgjë.

![Gjashtë ekrane: kryefaqja, pasaporta, kamera live, planifikuesi, rreth nesh dhe paneli i fermës](../images/grafika/ekranet.png)

**[Hap maketet e klikueshme](https://claude.ai/artifact/ThffoDFH7Xu4WxrZS8WxP9)** (kërkon qasje) · **[Galeria e plotë në tri gjuhë](galeria.md)**

## Harta e faqes

```mermaid
flowchart LR
  H["Kryefaqja"] --> V["Vicat"] --> P["Pasaporta"]
  H --> K["Kamera live"] --> P
  H --> P
  H --> S["Për sallat"]
  P -->|Rezervo| S
  S --> Q(["Kërkesa"])
  H --> R["Rreth nesh"]
  H --> C["Kontakt"]
  Q --> A
  subgraph AD["Paneli i fermës"]
    A["Kërkesat"]
    O["Përmbledhje"] --> A
    O --> AV["Vicat"]
    O --> AK["Kamerat dhe faqja"]
  end
  AV -. publikon .-> P
  AK -. publikon .-> K
```

## Në telefon

![Pesë ekrane në telefon](../images/grafika/telefonat.png)

Menuja zë tri rreshta në telefon. Në aplikacionin real rekomandohet një meny që hapet me buton, që përmbajtja të dalë më lart.

---

# Faqja publike

## Kryefaqja

**Detyra:** brenda pesë sekondave salla kupton se këtu rezervohet sipas datës.

<table><tr>
<td width="74%"><a href="../images/sq/kryefaqja.png"><img src="../images/sq/kryefaqja.png" alt="Kryefaqja, kompjuter"></a></td>
<td width="26%" valign="top"><a href="../images/telefon/kryefaqja.png"><img src="../images/telefon/kryefaqja.png" alt="Kryefaqja, telefon"></a></td>
</tr></table>

- Dy veprime të qarta: **Planifiko eventin** dhe **Shiko fermën live**.
- Kërkimi i matrikullit është menjëherë poshtë, për atë që ka një numër në dorë.
- Kurba nga 300 në 395 kg e shpjegon idenë pa fjalë teknike.

## Vicat

**Detyra:** gjej vicin e duhur dhe shiko nëse është i lirë.

<table><tr>
<td width="74%"><a href="../images/sq/vicat.png"><img src="../images/sq/vicat.png" alt="Vicat, kompjuter"></a></td>
<td width="26%" valign="top"><a href="../images/telefon/vicat.png"><img src="../images/telefon/vicat.png" alt="Vicat, telefon"></a></td>
</tr></table>

- Filtrat: mënyra e shitjes, raca, pesha minimale, vetëm të lirë.
- Renditja fillon nga më i rëndi.
- Vicat e bllokuar mbeten të dukshëm me arsyen. Fshehja do ta dobësonte besimin.

## Pasaporta e vicit

**Detyra:** provo se vici është ai që thotë ferma.

![Anatomia e pasaportës](../images/grafika/anatomia-pasaportes.png)

| # | Pjesa | Pse është aty |
| :---: | --- | --- |
| 1 | Kërkimi mbetet sipër | Kush kontrollon shumë vica nuk kthehet prapa |
| 2 | Matrikulli si titull | Njëjtë me atë në vesh, në kamerë dhe në paketim |
| 3 | Gjendja shëndetësore | Përgjigjja e parë që kërkon blerësi |
| 4 | Faktet | Gjashtë të dhëna, pa terma veterinarë |
| 5 | Dy veprime | Rezervo ose shiko në kamerë |
| 6 | Parashikimi | Data ndryshon, pesha ndryshon menjëherë |

| I bllokuar: data zëvendëson rezervimin | Numri nuk ekziston: teksti mbetet në fushë |
| --- | --- |
| <a href="../images/gjendjet/pasaporta-e-bllokuar.png"><img src="../images/gjendjet/pasaporta-e-bllokuar.png" width="400" alt="I bllokuar: data zëvendëson rezervimin"></a> | <a href="../images/gjendjet/pasaporta-nuk-gjendet.png"><img src="../images/gjendjet/pasaporta-nuk-gjendet.png" width="400" alt="Numri nuk ekziston: teksti mbetet në fushë"></a> |

## Kamera live

**Detyra:** shiko fermën tani dhe kalo te një vic konkret.

<table><tr>
<td width="74%"><a href="../images/sq/kamera-live.png"><img src="../images/sq/kamera-live.png" alt="Kamera live, kompjuter"></a></td>
<td width="26%" valign="top"><a href="../images/telefon/kamera-live.png"><img src="../images/telefon/kamera-live.png" alt="Kamera live, telefon"></a></td>
</tr></table>

- Etiketat e verdha hapin kartelën anash, pa e ndërprerë pamjen.
- Orari shkruhet qartë, që pamja e fikur natën të mos duket si defekt.
- Pamja është foto shembull dhe zëvendësohet nga videoja e kamerës. Njohja automatike e matrikullit në video është pjesë e etapës M4.

| Kamera e stallës |
| --- |
| <a href="../images/gjendjet/kamera-stalla.png"><img src="../images/gjendjet/kamera-stalla.png" width="400" alt="Kamera e stallës"></a> |

## Për sallat

**Detyra:** nga data dhe numri i të ftuarve te një kërkesë, pa telefonatë.

<table><tr>
<td width="74%"><a href="../images/sq/per-sallat.png"><img src="../images/sq/per-sallat.png" alt="Për sallat, kompjuter"></a></td>
<td width="26%" valign="top"><a href="../images/telefon/per-sallat.png"><img src="../images/telefon/per-sallat.png" alt="Për sallat, telefon"></a></td>
</tr></table>

- Rezultati ndryshon menjëherë, pa buton "Llogarit".
- Kontakti kërkohet vetëm pasi salla ka parë përgjigjen.
- Shënimi poshtë tregon supozimet. Formula është te [rregullat e biznesit](../produkti/rregullat-e-biznesit.md#llogaritja-e-planifikuesit).

| Dy fusha mjaftojnë | Konfirmimi tregon çfarë ndodh më pas |
| --- | --- |
| <a href="../images/gjendjet/planifikuesi-formulari.png"><img src="../images/gjendjet/planifikuesi-formulari.png" width="400" alt="Dy fusha mjaftojnë"></a> | <a href="../images/gjendjet/planifikuesi-derguar.png"><img src="../images/gjendjet/planifikuesi-derguar.png" width="400" alt="Konfirmimi tregon çfarë ndodh më pas"></a> |

## Rreth nesh

**Detyra:** trego njerëzit dhe punën prapa numrave.

<table><tr>
<td width="74%"><a href="../images/sq/rreth-nesh.png"><img src="../images/sq/rreth-nesh.png" alt="Rreth nesh, kompjuter"></a></td>
<td width="26%" valign="top"><a href="../images/telefon/rreth-nesh.png"><img src="../images/telefon/rreth-nesh.png" alt="Rreth nesh, telefon"></a></td>
</tr></table>

- Fotot e kullotës janë [shembuj](fotot.md). Kornizat me ngjyrë te "Njerëzit" presin fotot e njerëzve të fermës, sepse nuk vendosim fytyra të huaja si ekipin tuaj. Mungojnë edhe historia dhe emrat.

## Kontakt

**Detyra:** fol me fermën në mënyrën që preferon.

<table><tr>
<td width="74%"><a href="../images/sq/kontakt.png"><img src="../images/sq/kontakt.png" alt="Kontakt, kompjuter"></a></td>
<td width="26%" valign="top"><a href="../images/telefon/kontakt.png"><img src="../images/telefon/kontakt.png" alt="Kontakt, telefon"></a></td>
</tr></table>

- Tema zgjidhet e para, që kërkesa të shkojë te personi i duhur.
- Vetëm emri dhe telefoni janë të detyrueshëm.

| Gabimi tregon çfarë mungon |
| --- |
| <a href="../images/gjendjet/kontakt-gabim.png"><img src="../images/gjendjet/kontakt-gabim.png" width="400" alt="Gabimi tregon çfarë mungon"></a> |

---

# Paneli i fermës

## Përmbledhje

**Detyra:** çfarë duhet bërë sot.

<table><tr>
<td width="74%"><a href="../images/sq/admin-permbledhje.png"><img src="../images/sq/admin-permbledhje.png" alt="Përmbledhje, kompjuter"></a></td>
<td width="26%" valign="top"><a href="../images/telefon/admin-permbledhje.png"><img src="../images/telefon/admin-permbledhje.png" alt="Përmbledhje, telefon"></a></td>
</tr></table>

- E gjithë tufa shihet si matrikuj me ngjyrë, pa hapur asnjë listë.
- Detyrat e ditës kanë veprimin pranë.
- Eventet tregojnë sa vica janë caktuar nga sa duhen.

## Vicat

**Detyra:** përditëso një vic shpejt.

<table><tr>
<td width="74%"><a href="../images/sq/admin-vicat.png"><img src="../images/sq/admin-vicat.png" alt="Vicat, admin, kompjuter"></a></td>
<td width="26%" valign="top"><a href="../images/telefon/admin-vicat.png"><img src="../images/telefon/admin-vicat.png" alt="Vicat, admin, telefon"></a></td>
</tr></table>

| Bllokimi kërkon ditët e pritjes dhe tregon datën kur hapet shitja |
| --- |
| <a href="../images/gjendjet/admin-vic-bllokuar.png"><img src="../images/gjendjet/admin-vic-bllokuar.png" width="400" alt="Bllokimi kërkon ditët e pritjes dhe tregon datën kur hapet shitja"></a> |

## Kërkesat

**Detyra:** asnjë kërkesë pa përgjigje.

<table><tr>
<td width="74%"><a href="../images/sq/admin-kerkesat.png"><img src="../images/sq/admin-kerkesat.png" alt="Kërkesat, kompjuter"></a></td>
<td width="26%" valign="top"><a href="../images/telefon/admin-kerkesat.png"><img src="../images/telefon/admin-kerkesat.png" alt="Kërkesat, telefon"></a></td>
</tr></table>

| Kërkesa kalon te kolona tjetër dhe veprimi zhbëhet |
| --- |
| <a href="../images/gjendjet/admin-kerkesa-levizur.png"><img src="../images/gjendjet/admin-kerkesa-levizur.png" width="400" alt="Kërkesa kalon te kolona tjetër dhe veprimi zhbëhet"></a> |

## Kamerat dhe faqja

**Detyra:** vendos çfarë sheh publiku.

<table><tr>
<td width="74%"><a href="../images/sq/admin-kamerat.png"><img src="../images/sq/admin-kamerat.png" alt="Kamerat dhe faqja, kompjuter"></a></td>
<td width="26%" valign="top"><a href="../images/telefon/admin-kamerat.png"><img src="../images/telefon/admin-kamerat.png" alt="Kamerat dhe faqja, telefon"></a></td>
</tr></table>

| Një shtypje i fik të gjitha |
| --- |
| <a href="../images/gjendjet/admin-kamerat-fikur.png"><img src="../images/gjendjet/admin-kamerat-fikur.png" width="400" alt="Një shtypje i fik të gjitha"></a> |

---

# Çfarë mungon te maketet

| Mungesa | Etapa |
| --- | :---: |
| Kamera pa lidhje ose jashtë orarit | M1 |
| Certifikatat dhe siguria ushqimore | M1 |
| Hyrja e stafit dhe rikuperimi i fjalëkalimit | M1 |
| Kontrolli i të dhënave personale dhe politika e privatësisë | M1 |
| Ekrani i punëtorit në telefon, me skanim | M2 |
| Portali i sallave | M3 |

**Vazhdo me:** [Përmbajtja dhe gjuhët](permbajtja-dhe-gjuhet.md)
