# Maketet UI

> **Statusi:** versioni i parë, 22 dhjetor 2026, në pritje të komenteve.

**[Hap maketet e klikueshme](https://claude.ai/artifact/ThffoDFH7Xu4WxrZS8WxP9)** (lidhja hapet vetëm për ata që kanë qasje)

Janë 11 ekrane, secili në shqip, anglisht dhe italisht. Janë dizajn, jo aplikacion: formularët nuk dërgojnë asgjë.

**[Shiko fotot e të gjitha ekraneve](ekranet.md)** në tri gjuhët

![Kryefaqja e BushiFarm](images/sq/kryefaqja.png)

## Faqja publike

| Ekrani | Çfarë tregon |
| --- | --- |
| [Kryefaqja](images/sq/kryefaqja.png) | Ideja, kërkimi i matrikullit, rritja deri në ditën e dasmës, kamera, vica gati për rezervim |
| [Vicat](images/sq/vicat.png) | Lista me filtra: i gjallë ose mish, raca, pesha minimale, vetëm të lirë |
| [Pasaporta e vicit](images/sq/pasaporta.png) | Të dhënat, pesha e parashikuar sipas datës, kurba e rritjes, historia shëndetësore |
| [Kamera live](images/sq/kamera-live.png) | Kullota, stalla dhe zona e ushqimit, me matrikuj që hapin pasaportën |
| [Për sallat](images/sq/per-sallat.png) | Planifikuesi: data, të ftuarit dhe menyja japin vicat e sugjeruar dhe kërkesën për ofertë |
| [Rreth nesh](images/sq/rreth-nesh.png) | Ferma, një ditë pune, premtimet, njerëzit |
| [Kontakt](images/sq/kontakt.png) | Kontaktet, vizitat, formulari, pyetjet e shpeshta |

## Paneli i administrimit

| Ekrani | Çfarë tregon |
| --- | --- |
| [Përmbledhje](images/sq/admin-permbledhje.png) | Gjendja e tufës, punët e ditës, eventet që vijnë |
| [Vicat](images/sq/admin-vicat.png) | Lista dhe kartela: pesha e re, gjendja, ditët e pritjes, shfaqja publike |
| [Kërkesat](images/sq/admin-kerkesat.png) | Kërkesat nga sallat, nga e reja te dorëzimi |
| [Kamerat dhe faqja](images/sq/admin-kamerat.png) | Kamerat publike, orari, fikja e menjëhershme, teksti i kryefaqes në tri gjuhë |

## Pamja

- Matrikulli i verdhë i veshit është shenja dalluese.
- Ngjyrat janë e gjelbër e thellë, blu qielli dhe rozë.
- Shkronjat janë Familjen Grotesk për titujt dhe Instrument Sans për tekstin.
- Vicat janë të ilustruar derisa të ketë foto të vërteta.

## Të dhënat janë shembuj

Vicat, peshat, sallat, eventet, datat dhe oraret në makete janë të sajuara. Edhe llogaritja e planifikuesit mbështetet në supozime që ferma duhet t'i korrigjojë:

| Supozimi | Vlera në maket |
| --- | --- |
| Mish për të ftuar, vici si pjatë kryesore | 0,30 kg |
| Mish për të ftuar, bashkë me mish tjetër | 0,18 kg |
| Mish për të ftuar, vetëm meze | 0,10 kg |
| Rezervë shtesë | 10% |
| Mish i gatshëm nga pesha e gjallë | 40% |
| Mbajtja e vicave pas kërkesës | 48 orë |

**Shembull:** për 600 të ftuar me viçin si pjatë kryesore, 600 × 0,30 × 1,10 = 198 kg mish, pra rreth 495 kg peshë e gjallë.

## Kodi burim

Skedarët që i krijojnë maketet janë te [ui-mockups-source](ui-mockups-source/README.md).
