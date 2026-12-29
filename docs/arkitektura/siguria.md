# Siguria dhe privatësia

> **Statusi:** rekomandim. Pjesa ligjore nuk është këshillë juridike dhe duhet konfirmuar nga një jurist.

## Kush sheh dhe ndryshon çfarë

| | Publiku | Salla | Punëtori | Veterineri | Shitjet | Pronari |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| Pasaporta publike | 👁 | 👁 | 👁 | 👁 | 👁 | ✏️ |
| Peshimet | | 👁 ¹ | ✏️ | ✏️ | 👁 | ✏️ |
| Kartela e plotë | | 👁 ¹ | 👁 | ✏️ | 👁 ² | ✏️ |
| Bllokimi i shitjes | | | | ✏️ | | ✏️ |
| Kërkesat dhe ofertat | | 👁 ¹ | | | ✏️ | ✏️ |
| Kamerat dhe orari | | | | | | ✏️ |
| Fikja e kamerave | | | ✏️ | ✏️ | ✏️ | ✏️ |
| Përmbajtja e faqes | | | | | ✏️ | ✏️ |
| Përdoruesit dhe raportet | | | | | | ✏️ |

👁 sheh, ✏️ ndryshon. ¹ Vetëm për rezervimet e veta. ² Vetëm gjendjen dhe datën e bllokimit.

Fikja e kamerave u jepet të gjithë punonjësve me qëllim: kush ndodhet në stallë duhet ta ndalë pamjen vetë. Ndezjen e bën vetëm pronari.

## Rreziqet kryesore

| Rreziku | Mbrojtja |
| --- | --- |
| Dikush hyn te kamerat nga interneti | Asnjë portë e hapur, fjalëkalim i ri për çdo kamerë, rrjet i ndarë |
| Fjalëkalim i vjedhur i stafit | Verifikim me dy hapa për pronarin dhe shitjet, kufizim i provave |
| Një sallë sheh porositë e një tjetre | Kontrolli i pronësisë në server për çdo kërkesë, me teste |
| Vic i bllokuar rezervohet | Kontroll brenda të njëjtit transaksion me rezervimin |
| Robotë te formularët | Kufizim i kërkesave dhe fushë e fshehtë, pa e lodhur përdoruesin |
| Skedarë të rrezikshëm | Vetëm tipe të lejuara, foto të ripërpunuara, pa vendndodhje GPS |
| Humbje të dhënash | Kopje automatike dhe rikthim i provuar |

## Rezervimi i sigurt

```mermaid
flowchart TB
  A["Kërkesë për rezervim"] --> B{"Të dhënat janë të vlefshme?"}
  B -->|Jo| X1["400"]
  B -->|Po| C["Fillon transaksioni<br/>kyçet rreshti i vicit"]
  C --> D{"Vici është i bllokuar?"}
  D -->|Po| X2["409 me datën e hapjes"]
  D -->|Jo| E["Lirohet mbajtja e skaduar"]
  E --> F{"Baza e pranon?"}
  F -->|Jo| X3["409 me alternativa"]
  F -->|Po| G["Ruhet dhe regjistrohet autori"]
```

## Të dhënat personale

Shqipëria ka [ligjin 124/2024](https://kpmg.com/al/en/insights/2025/02/new-law-on--personal-data-protection-.html), në fuqi nga 31 janari 2025, të harmonizuar me GDPR. Sipas përmbledhjes së KPMG, shkeljet njoftohen te Komisioneri brenda 72 orëve dhe privatësia duhet të përfshihet që në projektim.

| Të dhënat | Qëllimi | Kush i sheh |
| --- | --- | --- |
| Emri, telefoni, salla | Përgjigjja ndaj kërkesës | Shitjet, pronari |
| Data dhe madhësia e eventit | Planifikimi | Shitjet, pronari |
| Pamja e punëtorëve në kamerë | Nuk kërkohet, duhet shmangur | Askush |
| Veprimet në panel | Llogaridhënia | Pronari |

**Para lansimit**

- [ ] Politika e privatësisë në tri gjuhë
- [ ] Njoftim me shkrim për punëtorët dhe tabela te kamerat
- [ ] Vlerësim nëse kamera publike kërkon analizë ndikimi (DPIA)
- [ ] Marrëveshje me çdo shërbim që përpunon të dhëna
- [ ] Mënyrë e qartë për kërkesat për qasje ose fshirje
- [ ] Matje pa cookie ose me pëlqim të vërtetë

## Rregulla për këtë repo

Repo-ja është publike. Këtu nuk vendosen fjalëkalime, adresa kamerash, kontakte klientësh, kartela reale ose foto njerëzish pa leje.

**Vazhdo me:** [Frontend](../inxhinieria/frontend.md)
