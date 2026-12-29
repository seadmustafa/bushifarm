# Kamera live

> **Statusi:** rekomandim. Duhet provuar me internetin dhe kamerat reale të fermës para çdo blerjeje.

## Rruga e videos

```mermaid
flowchart LR
  subgraph F["Ferma, rrjet i mbyllur"]
    C1["Kullota"]
    C2["Stalla"]
    C3["Zona e ushqimit"]
    G["Mini kompjuter<br/>MediaMTX"]
    C1 -->|RTSP| G
    C2 -->|RTSP| G
    C3 -->|RTSP| G
  end
  D["Shërbimi i shpërndarjes"]
  A["BushiFarm"]
  V["Vizitorët"]
  G ==>|një rrjedhë për kamerë publike| D
  D ==>|HLS| V
  A -->|adresa dhe orari| V
  A -->|fikje| D
  A -->|fikje| G
```

Ferma dërgon videon vetëm një herë. Shpërndarjen te shumë vizitorë e bën shërbimi i jashtëm, prandaj interneti i fermës nuk rëndohet kur shtohen shikuesit.

## Pse këto zgjedhje

| Nevoja | Zgjedhja | Arsyeja |
| --- | --- | --- |
| Lidhja me kamera të markave të ndryshme | RTSP | E mbështesin shumica e kamerave IP |
| Përkthimi i protokolleve në fermë | [MediaMTX](https://cdn.jsdelivr.net/gh/bluenviron/mediamtx@main/README.md) | Merr RTSP dhe nxjerr RTMP, SRT, HLS ose WebRTC |
| Shikimi në çdo telefon | HLS | Funksionon në shfletues pa instalim. Vonesa prej disa sekondash është e pranueshme. |
| Shpërndarja | Shërbim si Cloudflare Stream | Paguhet sipas minutave të shikuara |

## Fikja

```mermaid
sequenceDiagram
  actor P as Pronari
  participant A as BushiFarm
  participant D as Shpërndarja
  participant G as Porta në fermë
  participant V as Vizitori
  P->>A: Fiki të gjitha menjëherë
  A->>A: Shënon kamerat si jo publike
  par
    A->>D: Ndalo pamjen
  and
    A->>G: Ndalo dërgimin
  end
  A-->>V: "Kamera është fikur për momentin"
  A-->>P: Konfirmim me orën
```

Fikja punon në dy vende, që një dështim i vetëm të mos e lërë kamerën ndezur.

## Gjendjet që sheh vizitori

| Gjendja | Çfarë shfaqet |
| --- | --- |
| Live | Pamja dhe ora |
| Jashtë orarit | "Vicat pushojnë. Kthehuni në orën 07:00." |
| Pa lidhje | "Lidhja me fermën u ndërpre", me kohën e pamjes së fundit |
| E fikur nga stafi | "Kamera është fikur për momentin" |

## Interneti i fermës

Vlerat janë orientuese për kodim H.264 dhe varen nga kamera dhe lëvizja.

| Kamera publike | Cilësia | Ngarkimi i këshilluar |
| :---: | --- | --- |
| 1 | 720p | Të paktën 5 Mbps të lira |
| 1 | 1080p | Të paktën 8 Mbps të lira |
| 3 | 720p | Të paktën 12 Mbps të lira |

## Kostoja e shpërndarjes

Llogaritur me [çmimet e Cloudflare Stream](https://developers.cloudflare.com/stream/pricing): 1 dollar për 1000 minuta të shikuara dhe 5 dollarë për 1000 minuta të ruajtura. Dërgimi i videos nuk paguhet.

| Skenari në muaj | Llogaritja | Kostoja |
| --- | --- | ---: |
| 1000 vizitorë nga 3 minuta | 3000 minuta | $3 |
| 5000 vizitorë nga 4 minuta | 20 000 minuta | $20 |
| Regjistrim i 3 kamerave, 12 orë në ditë, 30 ditë | 64 800 minuta të ruajtura | $324 |

> [!WARNING]
> **Regjistrimi kushton më shumë se shikimi.** Sipas [dokumentacionit](https://developers.cloudflare.com/stream/stream-live/), transmetimet live regjistrohen automatikisht. Para zgjedhjes së shërbimit duhet provuar si fshihen ose shmangen regjistrimet.

## Privatësia

- Këndi kap vicat dhe hapësirën e tyre, jo hyrjet, shtëpinë, targat ose vendet e pushimit.
- Punëtorët njoftohen me shkrim dhe zona ka tabelë.
- Zëri fiket që në kamerë.
- Orari publik shmang orët kur punohet më shumë pranë vicave, aty ku është e mundur.

**Vazhdo me:** [Siguria dhe privatësia](siguria.md)
