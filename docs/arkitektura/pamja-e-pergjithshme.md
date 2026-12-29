![Arkitektura](../images/grafika/baneri-arkitektura.png)

# Pamja e përgjithshme e arkitekturës

> **Statusi:** rekomandim për miratim. Asgjë nuk është ndërtuar ende.

## Përmbledhje

Një aplikacion i vetëm, i ndarë në module të qarta, me një bazë të dhënash. Vetëm video ka rrugën e vet, sepse ka nevoja krejt të tjera. Për një fermë me rreth 30 vica kjo është zgjidhja më e lirë për t'u ndërtuar, kuptuar dhe mbajtur.

## Konteksti

```mermaid
flowchart TB
  V["Vizitori dhe i ftuari"]
  S["Salla"]
  E["Ekipi i fermës"]
  B(["<b>BushiFarm</b><br/>Faqja, portali dhe paneli"])
  C["Kamerat në fermë"]
  M["Shërbimi i email-it"]
  W["WhatsApp"]
  P["Banka<br/>transfertë, më vonë kartë"]
  V -->|sheh vicat dhe kamerën| B
  S -->|rezervon dhe ndjek| B
  E -->|menaxhon| B
  C -->|video| B
  B -->|njoftime| M
  B -->|lidhje për bisedë| W
  S -.->|paguan kaparin| P
  classDef main fill:#12402f,color:#ffffff,stroke:#12402f
  class B main
```

## Pjesët e sistemit

```mermaid
flowchart TB
  subgraph Pajisja["Pajisja e përdoruesit"]
    UI["Shfletuesi"]
  end
  subgraph EU["Serveri, në një rajon evropian"]
    APP["Aplikacioni web<br/>Next.js"]
    JOB["Punët në sfond<br/>afatet, kujtesat, email-et"]
    DB[("PostgreSQL")]
    OBJ[("Ruajtja e skedarëve<br/>foto, dokumente")]
  end
  subgraph Ferma["Rrjeti i fermës"]
    CAM["Kamerat"]
    GW["Porta e videos<br/>MediaMTX"]
  end
  CDN["Shpërndarja e videos"]
  UI -->|HTTPS| APP
  UI -->|HLS| CDN
  APP --> DB
  APP --> OBJ
  JOB --> DB
  CAM -->|RTSP, vetëm brenda rrjetit| GW
  GW -->|një rrjedhë dalëse| CDN
  APP -->|ndez dhe fik| CDN
  classDef main fill:#12402f,color:#ffffff,stroke:#12402f
  class APP main
```

Kamerat nuk kanë asnjë portë të hapur nga interneti. Lidhja niset gjithmonë nga ferma drejt jashtë.

## Modulet

| Moduli | Përgjegjësia | Nuk i takon |
| --- | --- | --- |
| `herd` | Vicat, peshimet, fotot, vendndodhja | Shitja |
| `health` | Ngjarjet, periudhat e pritjes, gjendja | Çmimi |
| `planning` | Llogaritja dhe sugjerimi i vicave | Ruajtja e rezervimit |
| `sales` | Klientët, kërkesat, ofertat, rezervimet, dorëzimet | Vendimet veterinare |
| `cameras` | Orari, dukshmëria, lidhjet private | Përpunimi i videos |
| `content` | Tekstet dhe përkthimet | Të dhënat e vicave |
| `identity` | Përdoruesit, rolet, regjistri i ndryshimeve | |

```mermaid
flowchart LR
  planning --> herd
  planning --> health
  sales --> planning
  sales --> herd
  sales --> health
  cameras --> herd
  herd --> identity
  health --> herd
```

Modulet flasin vetëm nëpërmjet funksioneve publike të njëri-tjetrit. Asnjëri nuk lexon drejtpërdrejt tabelat e tjetrit.

## Parimet

| Parimi | Si duket në praktikë |
| --- | --- |
| Rregullat kritike i mbron baza | Vici nuk rezervohet dy herë, edhe nëse kodi ka gabim |
| Funksione të pastra për llogaritjet | Planifikuesi testohet pa bazë dhe pa faqe |
| Dështimi izolohet | Kur bie kamera, faqja dhe rezervimet punojnë |
| Zëvendësueshmëri | Videoja, email-i dhe skedarët kanë ndërfaqe të vetën |

**Vazhdo me:** [Teknologjia](teknologjia.md)
