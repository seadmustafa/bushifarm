# Etapat e punës

> **Statusi:** propozim për miratim. Nuk ka data, sepse ende nuk dihen ekipi dhe buxheti.

![Etapat M1 deri M4](../images/grafika/etapat.png)

## Varësitë

```mermaid
flowchart TB
  A["Vendimet dhe materialet"] --> M1
  subgraph M1["M1 Lansimi"]
    a1["Baza teknike"] --> a2["Tufa dhe admin bazë"] --> a3["Faqet publike dhe pasaporta"]
    a1 --> a4["Kamera live"]
  end
  subgraph M2["M2 Puna në fermë"]
    b1["Kartela dhe peshimet"] --> b2["Kujtesat"]
    b1 --> b3["Ekrani i punëtorit"]
  end
  subgraph M3["M3 Shitja te sallat"]
    c1["Planifikuesi"] --> c2["Rezervimet dhe kaparet"] --> c3["Portali dhe dorëzimet"]
  end
  subgraph M4["M4 Ferma e zgjuar"]
    d1["Parashikimi"]
    d2["Kamera me AI"]
  end
  M1 --> M2 --> M3 --> M4
```

M3 vjen pas M2 për një arsye: planifikuesi premton pesha të ardhshme, prandaj i duhen disa muaj peshime të sakta.

## M1, Lansimi

**Rezultati:** një sallë gjen fermën, sheh vicat dhe kamerën, dhe dërgon një kërkesë që ferma e trajton në panel.

| Përfshin | Gati kur |
| --- | --- |
| Faqet publike në tri gjuhë | Shqipja dhe italishtja janë lexuar nga folës amtarë |
| Lista e vicave dhe pasaporta bazë | Të gjithë vicat realë janë në sistem, me peshë dhe foto |
| Një kamerë live | Transmeton 7 ditë pa ndërhyrje, fikja provohet |
| Kontakti dhe formulari i ofertës | Kërkesa arrin në panel dhe me email |
| Admin bazë | Pronari shton një vic dhe ndryshon një tekst pa ndihmë |

## M2, Puna në fermë

**Rezultati:** fletorja zëvendësohet nga telefoni.

| Përfshin | Gati kur |
| --- | --- |
| Kartela shëndetësore dhe kujtesat | Veterineri e përdor gjatë një vizite të vërtetë |
| Peshimet dhe kurba e rritjes | Çdo vic ka të paktën 4 peshime |
| Ekrani i punëtorit | Një peshim regjistrohet nën 20 sekonda, edhe pa internet |
| Rolet | Çdo rol kontrollohet me teste automatike |

## M3, Shitja te sallat

**Rezultati:** salla rezervon vetë dhe asnjë vic nuk shitet dy herë.

| Përfshin | Gati kur |
| --- | --- |
| Planifikuesi i eventit | Shifrat janë miratuar nga ferma dhe nga të paktën dy kuzhina |
| Rezervimet, ofertat dhe kaparet | Kërkesat e njëkohshme testohen pa konflikt |
| Portali i sallave | Dy salla pilot kryejnë një porosi të plotë |
| Dorëzimet dhe QR | Kodi hap pasaportën nga telefoni i një të ftuari |

## M4, Ferma e zgjuar

**Rezultati:** sistemi paralajmëron para se të lindë problemi.

Fillon vetëm kur ka të dhëna të mjaftueshme. Çdo pjesë nis si provë e vogël me një pyetje të qartë, për shembull: "A e dallon kamera vicin që nuk ha, para se ta vërejë punëtori?"

## Rreziqet

| Rreziku | Gjasa | Ndikimi | Masa |
| --- | :---: | :---: | --- |
| Peshimet nuk bëhen rregullisht | E lartë | I lartë | Ekran i shpejtë, kujtesa, pesha tregon gjithmonë datën |
| Interneti në fermë është i dobët | E mesme | I lartë | Matja e shpejtësisë para blerjes së kamerave, cilësi e përshtatshme, mesazh rezervë |
| Kamera kap punëtorë ose detaje sigurie | E mesme | I lartë | Kënd i zgjedhur me kujdes, orar, fikje e menjëhershme |
| Publiku e keqkupton gjendjen shëndetësore | E mesme | I mesëm | Tri gjendje me shpjegim të thjeshtë |
| Planifikuesi premton më shumë se ferma | E mesme | I lartë | Oferta konfirmohet gjithmonë nga njeriu |
| Përmbajtja nuk është gati | E lartë | I mesëm | Lista e materialeve te [pyetjet e hapura](pyetje-te-hapura.md) |

**Vazhdo me:** [Matja e suksesit](matja.md)
