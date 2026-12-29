# Përmbajtja dhe gjuhët

> **Statusi:** propozim për miratim.

## Zëri

BushiFarm flet si një fermer që e njeh punën: qetë, saktë dhe pa zbukurime.

| Shkruajmë | Nuk shkruajmë |
| --- | --- |
| "Vici ka marrë mjekim. Shitja hapet më 31 dhjetor." | "Statusi: karantinë aktive" |
| "Rreth 198 kg mish për 600 të ftuar" | "Zgjidhja ideale për çdo event!" |
| "Na duhet emri dhe telefoni që t'ju kthejmë përgjigje." | "Fushë e detyrueshme" |

**Rregulla**

- Salla trajtohet me "ju".
- Butoni thotë çfarë ndodh: "Kërko ofertë", jo "Dërgo".
- Pesha shkruhet gjithmonë me datën e matjes.
- Nuk përdoren premtime shëndetësore për mishin, si "më i shëndetshmi".

## Gjuhët

| | Shqip | Anglisht | Italisht |
| --- | --- | --- | --- |
| Roli | Burimi, e parazgjedhur | Përkthim | Përkthim |
| Adresa | `/sq/vicat` | `/en/calves` | `/it/vitelli` |
| Data | 17 mars 2027 | 17 March 2027 | 17 marzo 2027 |
| Numri | 1,12 kg | 1.12 kg | 1,12 kg |

Kur vjen një vizitor pa gjuhë të zgjedhur, hapet shqipja. Gjuha nuk ndryshohet vetvetiu sipas vendndodhjes.

```mermaid
flowchart LR
  A["Shkruhet shqipja"] --> B["Përkthehet"] --> C{"Të tria gati?"}
  C -->|Po| D["Publikohet"]
  C -->|Jo| E["Stafi paralajmërohet"] --> F["Publikohet me shqipen në vend të përkthimit"]
```

## Fjalët që përdorim

| Shqip | Anglisht | Italisht |
| --- | --- | --- |
| Vic, vica | Calf, calves | Vitello, vitelli |
| Matrikull | Ear tag | Marca auricolare |
| Pasaporta e vicit | Calf passport | Passaporto del vitello |
| I shëndetshëm | Healthy | In salute |
| Në vëzhgim | Under watch | In osservazione |
| Bllokuar për shitje | Blocked from sale | Vendita bloccata |
| Periudhë pritjeje | Waiting period | Tempo di attesa |
| Kapar | Deposit | Caparra |

## Kërkimi në internet (SEO)

- Çdo faqe ka titull dhe përshkrim të vetin në secilën gjuhë, me lidhje `hreflang`.
- Pasaportat publike kanë parapamje për WhatsApp me foto, matrikull dhe peshë.
- Vici i dorëzuar mban një faqe të thjeshtë, që kodi QR i dasmës të mos çojë te një gabim.

**Vazhdo me:** [Arkitektura](../arkitektura/pamja-e-pergjithshme.md)
