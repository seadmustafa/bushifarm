# Cilësia dhe testet

> **Statusi:** rekomandim.

## Ku vendoset përpjekja

| Niveli | Mjeti | Çfarë mbulon |
| --- | --- | --- |
| Njësi | Vitest | Planifikuesi, parashikimi, periudha e pritjes |
| Integrim | Vitest me PostgreSQL të vërtetë | Rezervimi i njëkohshëm, afatet, lejet |
| Nga fillimi në fund | Playwright | Pesë rrugëtimet më poshtë |
| Aksesueshmëri | axe brenda Playwright | Çdo faqe, në tri gjuhë |
| Pamje | Krahasim fotosh | Komponentët dhe ekranet kryesore |

## Pesë rrugëtimet që nuk lejohen të prishen

1. Vizitori kërkon `0412` dhe sheh pasaportën.
2. Salla dërgon një kërkesë dhe ajo shfaqet në panel.
3. Stafi bllokon një vic dhe ai nuk mund të rezervohet më.
4. Dy salla kërkojnë të njëjtin vic dhe vetëm njëra e merr.
5. Pronari i fik kamerat dhe publiku nuk sheh më asgjë.

## Rastet kufitare

| Fusha | Rastet |
| --- | --- |
| Datat | Data e sotme, e kaluar, ndërrimi i orës, viti i brishtë |
| Mbajtja | Skadon në sekondën kur vjen oferta |
| Pesha | Kufijtë 30 dhe 700 kg, rënie peshe, dy peshime në një ditë |
| Pritja | Mbaron një ditë para, në ditën e dhe një ditë pas dorëzimit |
| Gjuhët | Teksti italian më i gjatë, përkthim që mungon |
| Planifikuesi | Zero vica të lirë, asnjë kombinim i mjaftueshëm |

## Kontrolli para bashkimit

```mermaid
flowchart LR
  A["Pull request"] --> B["Tipet dhe rregullat e kodit"]
  A --> C["Testet e njësisë"]
  A --> D["Testet me bazë"]
  A --> E["Playwright dhe axe"]
  B --> F{"Gjithçka kalon?"}
  C --> F
  D --> F
  E --> F
  F -->|Po| G["Rishikim nga një person"] --> H["Bashkohet në main"]
  F -->|Jo| A
```

## Kur quhet gati një detyrë

- [ ] Kodi i kërkesës (p.sh. `PAS-02`) shënohet te pull request-i
- [ ] Kriteret e pranimit kanë test
- [ ] Tekstet ekzistojnë në tri gjuhë
- [ ] Punon me tastierë dhe në telefon 360 px
- [ ] Gjendjet bosh, gabim dhe në pritje janë të dizajnuara
- [ ] Dokumentacioni është përditësuar

**Vazhdo me:** [Operimi](operimi.md)
