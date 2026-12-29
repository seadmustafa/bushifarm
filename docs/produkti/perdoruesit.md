# Përdoruesit dhe rrugëtimet

> **Statusi:** profilet janë hipoteza pune, jo rezultat kërkimi. Nuk përshkruajnë njerëz realë.

## Kush e përdor

```mermaid
flowchart LR
  subgraph J["Jashtë fermës"]
    S["Menaxheri i sallës"]
    K["Shefi i kuzhinës"]
    F["Çifti dhe të ftuarit"]
  end
  subgraph P["BushiFarm"]
    W["Faqja publike"]
    O["Portali i sallave"]
    A["Paneli i fermës"]
  end
  subgraph B["Brenda fermës"]
    R["Pronari"]
    U["Punëtori"]
    V["Veterineri"]
    T["Shitjet"]
  end
  S --> W
  S --> O
  K --> O
  F --> W
  R --> A
  U --> A
  V --> A
  T --> A
```

### Blerësit

| Profili | Qëllimi | Pengesa kryesore | Çfarë i ofrojmë |
| --- | --- | --- | --- |
| **Menaxheri i sallës** | Të mbyllë menynë dhe furnizimin për çdo datë | Pasiguria për sasinë dhe datën | Planifikuesi, rezervimi, një kontakt i vetëm |
| **Shefi i kuzhinës** | Mish i mjaftueshëm dhe i porcionuar siç duhet | Rendimenti ndryshon nga vici në vic | Pesha e parashikuar, matrikulli në çdo paketim |
| **Çifti dhe të ftuarit** | Të kenë besim te ushqimi | Informacioni mungon ose është reklamë | Pasaporta dhe kamera, pa regjistrim |

### Ekipi i fermës

| Profili | Qëllimi | Ku punon | Çfarë i ofrojmë |
| --- | --- | --- | --- |
| **Pronari** | Të shohë gjendjen dhe të vendosë shpejt | Telefon dhe kompjuter | Përmbledhja, raportet, kontrolli i kamerave |
| **Punëtori** | Të shënojë peshën dhe vëzhgimet pa vonesë | Telefon, në stallë, shpesh me rrjet të dobët | Skanim i matrikullit, butona të mëdhenj, ruajtje pa internet |
| **Veterineri** | Kartelë e saktë dhe periudha pritjeje e respektuar | Telefon, gjatë vizitës | Historia, mjekimet, bllokimi automatik |
| **Shitjet** | Asnjë kërkesë pa përgjigje, asnjë vic i shitur dy herë | Kompjuter dhe telefon | Tabela e kërkesave, ofertat, kaparet |

## Rrugëtimi i sallës

```mermaid
journey
  title Nga data e dasmës te dorëzimi
  section Zbulon
    Hap faqen: 3: Salla
    Sheh kamerën dhe një pasaportë: 5: Salla
  section Planifikon
    Jep datën dhe të ftuarit: 5: Salla
    Dërgon kërkesën: 4: Salla
  section Konfirmon
    Merr ofertën: 4: Salla, Ferma
    Paguan kaparin: 3: Salla
  section Ndjek
    Sheh peshën dhe kamerën: 5: Salla
  section Merr
    Pranon dorëzimin me dokumente: 5: Salla, Ferma
```

Shifrat tregojnë sa i këndshëm pritet të jetë hapi, nga 1 deri 5. Dy pikat më të dobëta janë përshtypja e parë dhe pagesa e kaparit, prandaj aty duhet qartësi: çfarë ndodh me kaparin, kur kthehet dhe kush e konfirmon.

## Dita e punëtorit

```mermaid
sequenceDiagram
  actor U as Punëtori
  participant T as Telefoni
  participant S as BushiFarm
  actor R as Pronari
  U->>T: Skanon matrikullin 0412
  T->>U: Hap kartelën e vicit
  U->>T: Shkruan peshën 300 kg
  T->>S: Ruan peshimin
  S->>S: Rillogarit shtimin në ditë
  S-->>U: "U ruajt", me ndryshimin nga hera e fundit
  opt Pesha ka rënë ose ndryshimi është i pazakontë
    S-->>R: Njoftim për kontroll
  end
```

**Vazhdo me:** [Kërkesat](kerkesat.md)
