# Operimi

> **Statusi:** rekomandim. Vlerat rishikohen kur të zgjidhet ofruesi.

## Mjediset

| Mjedisi | Qëllimi | Të dhënat |
| --- | --- | --- |
| Lokal | Zhvillimi | Shembuj |
| Provë | Kontrolli i çdo ndryshimi | Shembuj, kurrë kopje e të dhënave reale |
| Prodhimi | Klientët dhe ferma | Reale |

## Publikimi

```mermaid
flowchart TB
  A["main"] --> B["Ndërtohet kontejneri"] --> C["Mjedisi i provës"] --> D["Kontroll i shkurtër"]
  D --> E{"Miratohet?"}
  E -->|Po| F["Ndryshimet e bazës"] --> G["Prodhimi"] --> H{"Shëndeti në rregull?"}
  H -->|Jo| I["Kthim te versioni i mëparshëm"]
  E -->|Jo| A
```

Ndryshimet e bazës duhet të punojnë me versionin e ri dhe me atë të mëparshëm, që kthimi prapa të jetë gjithmonë i mundur.

## Çfarë vëzhgohet

| Sinjali | Alarmi | Kush njoftohet |
| --- | --- | --- |
| Faqja nuk përgjigjet | 2 minuta | Zhvilluesi |
| Kamera pa pamje brenda orarit | 5 minuta | Pronari |
| Punët në sfond janë ndalur | 5 minuta | Zhvilluesi |
| Kërkesë pa përgjigje | 24 orë | Shitjet |
| Kopja e bazës dështoi | Menjëherë | Zhvilluesi |

## Kopjet

- Bazë e të dhënave me rikthim në çdo çast për 7 ditë.
- Kopje ditore e ruajtur 30 ditë, në një vend tjetër nga serveri.
- Rikthimi provohet çdo tre muaj. Kopja e paprovuar nuk quhet kopje.

## Kur diçka prishet

| Problemi | Hapi i parë | Hapi i dytë |
| --- | --- | --- |
| Kamera nuk punon | Kontrollo rrymën dhe internetin në fermë | Rinise portën e videos |
| Kamera tregon diçka që nuk duhet | **Fiki të gjitha menjëherë** | Kontrollo këndin para se ta ndezësh |
| Vic i rezervuar gabimisht | Shitjet lirojnë rezervimin | Telefono sallën, shiko regjistrin |
| Vic i rezervuar u mjekua | Sistemi njofton shitjet | Ofro një vic tjetër ose datë tjetër |
| Rrjedhje e të dhënave personale | Mbyll qasjen dhe ruaj provat | Vlerëso njoftimin brenda 72 orëve |

## Kostoja mujore

Tani mund të llogaritet vetëm videoja, te [Kamera live](../arkitektura/kamera-live.md#kostoja-e-shpërndarjes). Serveri, baza, domeni dhe email-i vlerësohen pasi të miratohet [teknologjia](../arkitektura/teknologjia.md).

**Kthehu te:** [Përmbajtja e dokumentacionit](../README.md)
