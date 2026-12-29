# Matja e suksesit

> **Statusi:** propozim. Synimet vendosen pas muajit të parë, kur të ketë shifra reale për krahasim.

## Treguesi kryesor

**Vicat e rezervuar për një datë eventi, çdo muaj.** E bashkon vlerën për sallën (siguri) me vlerën për fermën (shitje e planifikuar).

```mermaid
flowchart TB
  N["Vica të rezervuar për event"]
  N --> A["Kërkesa të reja"]
  N --> B["Kërkesa që konfirmohen"]
  N --> C["Vica gati në datë"]
  A --> A1["Vizita te 'Për sallat'"]
  A --> A2["Pasaporta të hapura"]
  B --> B1["Koha deri te oferta"]
  B --> B2["Kërkesa të skaduara"]
  C --> C1["Peshime në kohë"]
  C --> C2["Saktësia e parashikimit"]
```

## Treguesit

| Treguesi | Si llogaritet | Etapa |
| --- | --- | :---: |
| Konvertimi në kërkesë | Kërkesa ÷ vizitorë te "Për sallat" | M1 |
| Koha deri te përgjigjja | Mediana nga kërkesa te përgjigjja e parë | M1 |
| Koha në punë e kamerës | Minuta me pamje ÷ minuta të planifikuara | M1 |
| Peshime në kohë | Vica të peshuar në 14 ditët e fundit ÷ gjithë vicat | M2 |
| Saktësia e parashikimit | Gabimi mesatar në % ndaj peshës reale në dorëzim | M3 |
| Konfirmimi | Rezervime ÷ oferta të dërguara | M3 |
| Porosi të përsëritura | Salla me dy ose më shumë porosi ÷ gjithë sallat | M3 |

## Ngjarjet që maten

| Ngjarja | Kur ndodh | Të dhënat |
| --- | --- | --- |
| `passport_viewed` | Hapet një pasaportë | burimi: kërkim, listë, kamerë, QR |
| `camera_started` | Fillon pamja live | kamera |
| `plan_calculated` | Planifikuesi jep rezultat | intervali i të ftuarve, menyja, a mjaftojnë vicat |
| `request_submitted` | Dërgohet kërkesa | mënyra, ditët deri në event |

Emri, telefoni dhe mesazhi nuk hyjnë kurrë te matjet.

**Vazhdo me:** [Pyetje të hapura](pyetje-te-hapura.md)
