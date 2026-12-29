![Inxhinieria](../images/grafika/baneri-inxhinieria.png)

# Frontend

> **Statusi:** rekomandim. Shembujt tregojnë drejtimin, jo kod ekzistues.

## Struktura e projektit

```text
bushifarm/
├─ src/
│  ├─ app/
│  │  ├─ [locale]/            faqja publike në sq, en, it
│  │  │  ├─ page.tsx          kryefaqja
│  │  │  ├─ calves/           lista dhe pasaporta
│  │  │  ├─ live/             kamera
│  │  │  └─ venues/           planifikuesi
│  │  ├─ admin/               paneli i fermës
│  │  ├─ portal/              portali i sallave
│  │  └─ api/v1/
│  ├─ modules/                herd, health, planning, sales, cameras, content, identity
│  ├─ ui/                     komponentët e sistemit të dizajnit
│  └─ messages/               sq.json, en.json, it.json
├─ e2e/                       testet Playwright
└─ docs/
```

Dosja mban emrin anglisht. Adresa që sheh vizitori përkthehet, për shembull `/sq/vicat` dhe `/it/vitelli`.

## Si ngarkohet secila faqe

| Faqja | Mënyra | Freskimi |
| --- | --- | --- |
| Kryefaqja, Rreth nesh, Kontakt | Statike | Kur ndryshon përmbajtja |
| Vicat, Pasaporta | Nga serveri, me ruajtje të përkohshme | Kur ndryshon vici |
| Disponueshmëria | Gjithmonë e freskët | Në çdo hapje dhe para rezervimit |
| Kamera | Faqe statike, video në shfletues | E vazhdueshme |
| Paneli dhe portali | Nga serveri, pa ruajtje | Në çdo hapje |

## Ku jeton gjendja

```mermaid
flowchart LR
  U["Adresa e faqes"] -->|filtrat, data, të ftuarit| S["Komponent në server"]
  S -->|të dhënat| C["Komponent në shfletues"]
  C -->|zgjedhja e përkohshme| C
  C -->|veprim| A["Funksion në server"]
  A -->|rifreskim| S
```

Filtrat dhe planifikuesi e mbajnë gjendjen te adresa. Kështu menaxheri i sallës ia dërgon kuzhinës llogaritjen me një lidhje.

## Komponentët

| Komponenti | Ku përdoret | Kujdes |
| --- | --- | --- |
| `EarTag` | Kudo | Teksti lexohet nga lexuesi i ekranit si "Matrikulli 0412" |
| `HealthBadge` | Lista, pasaporta, paneli | Merr vetëm tri vlera |
| `CalfCard` | Kryefaqja, lista | E gjitha është një lidhje e vetme |
| `GrowthChart` | Pasaporta | SVG, me tabelë alternative |
| `EventPlanner` | Për sallat | Llogaritja vjen nga `modules/planning` |
| `LivePlayer` | Kamera | Ngarkohet vetëm kur duhet, me katër gjendje |
| `HerdBoard` | Përmbledhja | Navigohet me tastierë |

## Planifikuesi si funksion i pastër

```ts
export type Candidate = { tag: string; expectedKg: number };
export type Assumptions = { kgPerGuest: number; reserve: number; yield: number };

export function meatNeededKg(guests: number, a: Assumptions): number {
  return Math.round(guests * a.kgPerGuest * (1 + a.reserve));
}

export function liveKgNeeded(meatKg: number, a: Assumptions): number {
  return Math.round(meatKg / a.yield);
}

/** Numri më i vogël i vicave, pastaj teprica më e vogël. */
export function pickCalves(
  candidates: Candidate[],
  needKg: number,
): Candidate[] | null {
  const sorted = [...candidates].sort((a, b) => b.expectedKg - a.expectedKg);

  for (let size = 1; size <= sorted.length; size++) {
    const heaviest = sorted.slice(0, size).reduce((s, c) => s + c.expectedKg, 0);
    if (heaviest < needKg) continue;
    return bestOfSize(sorted, size, needKg);
  }
  return null;
}

function bestOfSize(sorted: Candidate[], size: number, need: number) {
  let best: Candidate[] | null = null;
  let bestTotal = Infinity;

  const visit = (start: number, chosen: Candidate[], total: number) => {
    if (chosen.length === size) {
      if (total >= need && total < bestTotal) {
        best = [...chosen];
        bestTotal = total;
      }
      return;
    }
    if (total >= bestTotal) return;
    for (let i = start; i <= sorted.length - (size - chosen.length); i++) {
      visit(i + 1, [...chosen, sorted[i]], total + sorted[i].expectedKg);
    }
  };

  visit(0, [], 0);
  return best;
}
```

Për evente shumë të mëdha numri i kombinimeve rritet shpejt. Kur duhen më shumë se pesë vica, kjo zëvendësohet me programim dinamik sipas kilogramëve.

## Pa internet, në stallë

```mermaid
stateDiagram-v2
  direction LR
  state "Në telefon" as Local
  state "Duke u dërguar" as Sending
  state "E ruajtur" as Saved
  state "Kërkon kontroll" as Review
  [*] --> Local: peshim i ri
  Local --> Sending: kthehet lidhja
  Sending --> Saved: serveri e pranon
  Sending --> Local: lidhja bie
  Sending --> Review: konflikt ose peshë e pazakontë
  Review --> Saved: stafi konfirmon
```

Çdo peshim merr një identifikues unik në telefon, që dërgimi i përsëritur të mos krijojë dy regjistrime.

## Buxheti i shpejtësisë

| Çfarë | Kufiri |
| --- | --- |
| JavaScript në faqet publike | 150 KB të kompresuar |
| Fotoja kryesore | 120 KB, AVIF ose WebP |
| Fontet | 2 familje, vetëm peshat që përdoren, nga serveri ynë |
| LCP në telefon | Nën 2,5 s |

**Vazhdo me:** [Cilësia](cilesia.md)
