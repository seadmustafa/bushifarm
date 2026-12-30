<p align="center">
  <img src="docs/images/grafika/baneri.png" alt="BushiFarm: vica të zgjedhur për festën tuaj">
</p>

<p align="center">
  <b>Salla rezervon vica realë për një datë reale dhe i ndjek me matrikull e kamerë live, deri në dorëzim.</b>
</p>

<p align="center">
  <a href="docs/README.md">Dokumentacioni</a> ·
  <a href="docs/dizajni/ekranet.md">Ekranet</a> ·
  <a href="docs/arkitektura/pamja-e-pergjithshme.md">Arkitektura</a> ·
  <a href="docs/produkti/etapat.md">Etapat</a> ·
  <a href="docs/produkti/pyetje-te-hapura.md">Pyetje të hapura</a>
</p>

---

## Çfarë është BushiFarm

Platformë për një fermë që rrit vica në Shqipëri dhe i shet, të gjallë ose si mish, kryesisht te sallat e dasmave dhe bizneset e eventeve. Faqja është në shqip, anglisht dhe italisht.

> [!NOTE]
> **Gjendja:** planifikim dhe dizajn. Repo-ja ka dokumentacionin dhe maketet, ende jo kodin e aplikacionit. Të dhënat janë shembuj, ndërsa fotot e vicave janë [foto falas nga Unsplash](docs/dizajni/fotot.md), jo nga ferma.

## Pamja e produktit

![Gjashtë ekrane: kryefaqja, pasaporta, kamera live, planifikuesi, rreth nesh dhe paneli i fermës](docs/images/grafika/ekranet.png)

## Si funksionon

![Planifikon, verifikon, rezervon, ndjek](docs/images/grafika/rrugetimi.png)

## Çfarë e bën ndryshe

| | |
| --- | --- |
| 📅 **Planifikuesi i eventit** | Data, të ftuarit dhe menyja kthehen në vica konkretë |
| 🏷️ **Pasaporta e vicit** | Çdo matrikull hap peshën, moshën dhe shëndetin |
| 📈 **Parashikimi i rritjes** | Sa do të peshojë vici ditën e dasmës |
| 🎥 **Kamera live** | Ferma shihet tani, me matrikujt në pamje |
| 🛡️ **Bllokimi pas mjekimit** | Vici në periudhë pritjeje nuk mund të shitet |

## Ekranet

<table>
  <tr>
    <td width="33%"><a href="docs/dizajni/ekranet.md#pasaporta-e-vicit"><img src="docs/images/gjendjet/pasaporta-e-bllokuar.png" alt="Pasaporta e vicit"></a><br><b>Pasaporta e vicit</b></td>
    <td width="33%"><a href="docs/dizajni/ekranet.md#për-sallat"><img src="docs/images/gjendjet/planifikuesi-formulari.png" alt="Planifikuesi"></a><br><b>Planifikuesi për sallat</b></td>
    <td width="33%"><a href="docs/dizajni/ekranet.md#kamera-live"><img src="docs/images/gjendjet/kamera-stalla.png" alt="Kamera live"></a><br><b>Kamera live</b></td>
  </tr>
  <tr>
    <td><a href="docs/dizajni/ekranet.md#përmbledhje"><img src="docs/images/sq/admin-permbledhje.png" alt="Përmbledhja"></a><br><b>Tufa me një shikim</b></td>
    <td><a href="docs/dizajni/ekranet.md#kërkesat"><img src="docs/images/gjendjet/admin-kerkesa-levizur.png" alt="Kërkesat"></a><br><b>Kërkesat nga sallat</b></td>
    <td><a href="docs/dizajni/ekranet.md#kamerat-dhe-faqja"><img src="docs/images/sq/admin-kamerat.png" alt="Kamerat"></a><br><b>Kontrolli i kamerave</b></td>
  </tr>
</table>

![Pesë ekrane në telefon](docs/images/grafika/telefonat.png)

[Udhëzuesi i ekraneve](docs/dizajni/ekranet.md) · [Galeria në tri gjuhë](docs/dizajni/galeria.md) · [Sistemi i dizajnit](docs/dizajni/sistemi-i-dizajnit.md) · [Burimi i fotove](docs/dizajni/fotot.md)

## Arkitektura e rekomanduar

```mermaid
flowchart LR
  subgraph F["Ferma"]
    C["Kamerat"] --> G["Porta e videos"]
  end
  G ==> D["Shpërndarja e videos"] ==> U
  U["Vizitorët, sallat, ekipi"] <--> A["Aplikacioni web<br/>Next.js"]
  A <--> B[("PostgreSQL")]
  A <--> S[("Foto dhe dokumente")]
  classDef main fill:#12402f,color:#ffffff,stroke:#12402f
  class A main
```

Një aplikacion i vetëm me module, një bazë të dhënash dhe një rrugë e veçantë për videon. Arsyet dhe alternativat janë te [Teknologjia](docs/arkitektura/teknologjia.md).

## Etapat

![M1 deri M4](docs/images/grafika/etapat.png)

## Ku të vazhdosh

| Nëse je... | Fillo me |
| --- | --- |
| **Pronar ose vendimmarrës** | [Vizioni](docs/produkti/vizioni.md) dhe [pyetjet që presin vendim](docs/produkti/pyetje-te-hapura.md) |
| **Dizajner** | [Sistemi i dizajnit](docs/dizajni/sistemi-i-dizajnit.md) |
| **Zhvillues** | [Kërkesat](docs/produkti/kerkesat.md) dhe [arkitektura](docs/arkitektura/pamja-e-pergjithshme.md) |

E gjithë përmbajtja është te **[docs](docs/README.md)**.
