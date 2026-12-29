# Rregullat e biznesit

> **Statusi:** propozim. Vlerat me shenjën ⚙️ janë supozime dhe duhet të jenë cilësime në panel, jo të fiksuara në kod.

## Gjendja e vicit

Vici ka dy gjendje të pavarura: **shëndetin** dhe **shitjen**. Kështu një vic i rezervuar mund të jetë njëkohësisht në vëzhgim, pa humbur asnjërin informacion.

```mermaid
stateDiagram-v2
  direction LR
  state "Shëndeti" as SH {
    direction LR
    [*] --> Healthy
    state "I shëndetshëm" as Healthy
    state "Në vëzhgim" as Watch
    state "Bllokuar për shitje" as Blocked
    Healthy --> Watch: shenjë shqetësuese
    Watch --> Healthy: kontroll pa problem
    Watch --> Blocked: mjekim
    Healthy --> Blocked: mjekim
    Blocked --> Healthy: mbaron pritja
  }
```

```mermaid
stateDiagram-v2
  direction LR
  state "Shitja" as SA {
    direction LR
    [*] --> Free
    state "I lirë" as Free
    state "I mbajtur" as Held
    state "I rezervuar" as Reserved
    state "I dorëzuar" as Delivered
    Free --> Held: kërkesë e re
    Held --> Free: afati mbaron
    Held --> Reserved: kapari u mor
    Reserved --> Free: anulim
    Reserved --> Delivered: dorëzim
    Delivered --> [*]
  }
```

## Rregullat

| Kodi | Rregulli | Pse |
| --- | --- | --- |
| `R-01` | Vici i bllokuar nuk mbahet, nuk ofrohet dhe nuk dorëzohet | Siguria ushqimore |
| `R-02` | Një vic ka më së shumti një mbajtje ose rezervim aktiv | Nuk shitet dy herë |
| `R-03` | Kërkesa e mban vicin 48 orë ⚙️, pastaj ai lirohet vetë | Tufa nuk ngrin nga kërkesa pa përgjigje |
| `R-04` | Vetëm marrja e kaparit e kthen mbajtjen në rezervim | Të dyja palët kanë angazhim |
| `R-05` | Matrikulli nuk ripërdoret, as pas dorëzimit | Gjurmueshmëria |
| `R-06` | Publiku sheh gjendjen e thjeshtë, blerësi sheh kartelën e plotë | Transparencë pa keqkuptime |
| `R-07` | Kamera publike punon vetëm brenda orarit ⚙️ dhe me leje aktive | Privatësia e punëtorëve |
| `R-08` | Peshimi pranohet nga 30 deri 700 kg ⚙️. Ndryshimi i pazakontë kërkon konfirmim | Gabimet e shtypjes |
| `R-09` | Teksti publikohet kur ka shqipen. Kur mungon përkthimi, stafi paralajmërohet dhe shfaqet shqipja | Faqja nuk mbetet bosh |
| `R-10` | Çdo ndryshim i shëndetit, peshës dhe rezervimit ruan autorin dhe kohën | Llogaridhënia |

## Rrjedha e kërkesës

```mermaid
stateDiagram-v2
  direction LR
  state "E re" as New
  state "Oferta u dërgua" as Quoted
  state "Konfirmuar" as Confirmed
  state "Dorëzuar" as Delivered
  state "Skaduar" as Expired
  state "Anuluar" as Cancelled
  [*] --> New
  New --> Quoted: ferma dërgon ofertën
  Quoted --> Confirmed: kapari u mor
  Confirmed --> Delivered: dorëzimi u krye
  New --> Expired: 48 orë pa ofertë
  Quoted --> Expired: oferta skadon
  New --> Cancelled
  Quoted --> Cancelled
  Confirmed --> Cancelled
  Delivered --> [*]
```

**Rekomandim:** kur dërgohet oferta, mbajtja të zgjatet deri në afatin e ofertës. Përndryshe vici mund të lirohet ndërsa salla po vendos.

## Llogaritja e planifikuesit

![Shembull i llogaritjes për 600 të ftuar](../images/grafika/llogaritja.png)

```text
mishi i nevojshëm  = të ftuar × kg për person × (1 + rezerva)
pesha e gjallë     = mishi i nevojshëm ÷ rendimenti
pesha e parashikuar = pesha e fundit + shtimi në ditë × ditët deri në event
```

| Parametri ⚙️ | Vlera në maket | Vërejtje |
| --- | :---: | --- |
| Viçi si pjatë kryesore | 0,30 kg | Të konfirmohet me 2 ose 3 kuzhina |
| Bashkë me mish tjetër | 0,18 kg | Të konfirmohet |
| Vetëm meze | 0,10 kg | Të konfirmohet |
| Rezerva | 10% | Vendim i fermës |
| Rendimenti nga pesha e gjallë | 40% | Shih shënimin më poshtë |
| Pesha e pranueshme në datën e eventit | 250 deri 470 kg | Vendim i fermës |

**Për rendimentin:** një udhëzues i [Universitetit të Maine](https://extension.umaine.edu/publications/1072e/) jep një shembull ku mishi pa kocka del rreth 44% e peshës së gjallë, për një dem të rritur me kullotë. Vlera 40% është pra e kujdesshme, por burimi nuk flet për vica. Shifra e vërtetë duhet nxjerrë nga therjet e vetë fermës.

### Zgjedhja e vicave

Pranohen vetëm vicat e lirë, të shëndetshëm, që shiten në mënyrën e kërkuar dhe që arrijnë peshën e pranueshme.

Nga të gjitha kombinimet që mjaftojnë, zgjidhet ai me numrin më të vogël të vicave, pastaj ai me tepricën më të vogël. Për 600 të ftuar, me tufën shembull, [maketi](../dizajni/ekranet.md#për-sallat) sugjeron dy vica me 286 dhe 279 kg, pra rreth 226 kg mish për 198 kg të nevojshme. Një vic i vetëm nuk mjafton, sepse do të duhej të peshonte 495 kg.

I njëjti algoritëm, si kod i lexueshëm, është te [Frontend](../inxhinieria/frontend.md#planifikuesi-si-funksion-i-pastër).

## Gjurmueshmëria dhe ligji

Këto pika ndikojnë te të dhënat që mban sistemi. **Nuk janë këshillë ligjore** dhe duhet t'i konfirmojë një jurist ose veterineri zyrtar.

| Tema | Çfarë kërkohet | Si e mbulon sistemi |
| --- | --- | --- |
| Gjurmueshmëria e ushqimit | [Ligji 9863/2008 "Për ushqimin"](https://aku.gov.al/wp-content/uploads/2016/06/LIGJI-I-USHQIMIT.pdf), neni 25: të dhëna për furnitorët dhe produktet, të ruajtura tri vjet | Matrikulli lidhet me blerësin, dorëzimin dhe dokumentet |
| Regjistri i kafshëve | [Urdhri 611/2024](https://leap.unep.org/en/countries/al/national-legislation/order-nr-611-dated-8-august-2024-determining-detailed-rules). Sipas [një raporti mediatik](https://scantv.al/english/lajme/shqiperia/regjister-digjital-per-bagetite-ne-shqiperi-urdhri-rregulla-te-r-i27194), lindjet, lëvizjet dhe ngordhjet njoftohen brenda 7 ditëve, me zbatim të pritur nga 11 korriku 2027 | Ngjarjet ruhen me datë dhe mund të eksportohen, me kujtesë para afatit |
| Të dhënat personale | [Ligji 124/2024](https://kpmg.com/al/en/insights/2025/02/new-law-on--personal-data-protection-.html), në fuqi nga 31 janari 2025 | Shih [Siguria dhe privatësia](../arkitektura/siguria.md) |

**Vazhdo me:** [Etapat e punës](etapat.md)
