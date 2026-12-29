# Teknologjia

> **Statusi:** rekomandim për miratim. Versionet janë kontrolluar në npm më 29 dhjetor 2026 dhe rishikohen kur nis kodi.

## Zgjedhja

| Shtresa | Rekomandimi | Pse |
| --- | --- | --- |
| Gjuha | TypeScript 7 | Një gjuhë për ndërfaqen dhe serverin |
| Aplikacioni | Next.js 16, React 19 | Faqe të shpejta në tri gjuhë, panel dhe API në një projekt |
| Stili | Tailwind CSS 4 me [tokenët tanë](../dizajni/sistemi-i-dizajnit.md#tokenët) | Dizajn i njëtrajtshëm |
| Përkthimet | next-intl 4 | Adresa dhe formate sipas gjuhës |
| Baza | PostgreSQL | Transaksione dhe kufizime të forta |
| Qasja te baza | Drizzle ORM | Afër SQL-së, me tipe. Është ende para versionit 1.0. |
| Kontrolli i të dhënave | Zod 4 | I njëjti rregull në formular dhe në server |
| Hyrja | Better Auth | Përdoruesit mbeten në bazën tonë |
| Punët në sfond | pg-boss | Përdor PostgreSQL, pa shërbim shtesë |
| Video | MediaMTX dhe shërbim shpërndarjeje | Shih [Kamera live](kamera-live.md) |
| Testet | Vitest, Playwright | Shih [Cilësia](../inxhinieria/cilesia.md) |
| Ekzekutimi | Node.js 26 LTS në kontejner | [Mbështetje deri në prill 2029](https://nodejs.org/en/blog/announcements/evolving-the-nodejs-release-schedule) |

Para se të nisë kodi, duhet provuar që mjetet e tjera të projektit punojnë me TypeScript 7. Nëse jo, përdoret versioni i mëparshëm që mbështetet.

## Vendimet kryesore

Çdo vendim ndjek të njëjtën formë: problemi, zgjedhja, çmimi që paguajmë.

### V-01: Një aplikacion me module, jo mikroshërbime

- **Problemi:** ka disa fusha të ndryshme (tufa, shitja, përmbajtja), por ekip dhe ngarkesë të vogël.
- **Zgjedhja:** një aplikacion me kufij të qartë midis moduleve.
- **Çmimi:** kufijtë duhen mbrojtur me rregulla dhe rishikim kodi, sepse rrjeti nuk i imponon.
- **Rishikohet kur:** dy ekipe punojnë njëkohësisht ose një modul kërkon burime shumë të ndryshme.

### V-02: Next.js për gjithçka, jo server i veçantë

| | Next.js i plotë | Spring Boot dhe React |
| --- | --- | --- |
| Projekte për t'u mbajtur | 1 | 2 |
| Gjuhë | TypeScript | Java dhe TypeScript |
| Shpejtësia deri te M1 | Më e lartë | Më e ulët |
| Faqe publike të shpejta | Të përfshira | Kërkojnë zgjidhje më vete |
| Rregulla të ndërlikuara biznesi | Mjaftueshëm | Shumë mirë |

- **Zgjedhja:** Next.js i plotë.
- **Çmimi:** logjika e biznesit duhet mbajtur me disiplinë jashtë faqeve.
- **Alternativa e vlefshme:** nëse ekipi që do ta mbajë është më i fortë në Java, Spring Boot me PostgreSQL është zgjedhje po aq e shëndoshë. Modeli i të dhënave dhe API-ja në këtë dokumentacion vlejnë për të dyja.

### V-03: PostgreSQL mbron rezervimin

- **Problemi:** dy salla mund të kërkojnë të njëjtin vic në të njëjtën sekondë.
- **Zgjedhja:** indeks unik i pjesshëm në bazë, jo vetëm kontroll në kod.
- **Çmimi:** kodi duhet ta kthejë gabimin e bazës në një mesazh të kuptueshëm.

### V-04: Kontejner, jo funksione të shkëputura

- **Problemi:** afatet 48-orëshe dhe kujtesat kërkojnë një proces që punon gjithmonë.
- **Zgjedhja:** dy procese nga i njëjti kod, aplikacioni dhe punët në sfond.
- **Çmimi:** paguhet një server i vogël edhe kur nuk ka vizitorë.

### V-05: Kapari me transfertë në fillim

- **Problemi:** pagesa me kartë kërkon marrëveshje me një bankë dhe integrim të veçantë.
- **Zgjedhja:** te M3 kapari paguhet me transfertë dhe shitjet e shënojnë. Karta shtohet kur numri i porosive e justifikon.
- **Çmimi:** një hap me dorë për çdo porosi.
- **Shënim:** bankat në Shqipëri ofrojnë POS virtual, për shembull [Credins](https://www.bankacredins.com/business/ecommerce), për biznese të regjistruara me llogari në bankë.

### V-06: Faqe web që punon pa internet, jo aplikacion në dyqan

- **Problemi:** në stallë rrjeti mund të mungojë.
- **Zgjedhja:** ekrani i punëtorit instalohet nga shfletuesi dhe i ruan peshimet derisa të kthehet lidhja.
- **Çmimi:** skanimi dhe njoftimet duhen provuar në telefonat që përdor ekipi.

**Vazhdo me:** [Modeli i të dhënave](te-dhenat.md)
