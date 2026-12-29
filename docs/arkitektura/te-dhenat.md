# Modeli i të dhënave

> **Statusi:** rekomandim. Emrat në kod janë në anglisht. Përkthimi është te [fjalorthi](../fjalorthi.md).

## Diagrami

```mermaid
erDiagram
  CALF ||--o{ WEIGHING : "peshohet"
  CALF ||--o{ HEALTH_EVENT : "ka"
  CALF ||--o{ PHOTO : "ka"
  CALF ||--o{ RESERVATION : "rezervohet"
  LOCATION ||--o{ CALF : "strehon"
  LOCATION ||--o{ CAMERA : "shihet nga"
  CUSTOMER ||--o{ REQUEST : "dërgon"
  REQUEST ||--o{ QUOTE : "merr"
  REQUEST ||--o{ RESERVATION : "përfshin"
  REQUEST ||--o{ PAYMENT : "paguhet me"
  REQUEST ||--o| DELIVERY : "mbyllet me"
  APP_USER ||--o{ AUDIT_LOG : "kryen"

  CALF {
    uuid id PK
    text tag_number UK "matrikulli"
    text breed
    text sex
    date born_on
    text health_status "healthy, watch, blocked"
    date blocked_until
    text sale_mode "live, meat, both"
    boolean is_public
  }
  WEIGHING {
    uuid id PK
    uuid calf_id FK
    numeric weight_kg
    timestamptz measured_at
    uuid recorded_by FK
  }
  HEALTH_EVENT {
    uuid id PK
    uuid calf_id FK
    text kind "vaccine, treatment, visit"
    date happened_on
    date withdrawal_until
    text notes
  }
  REQUEST {
    uuid id PK
    uuid customer_id FK
    date event_on
    int guests
    text menu_role
    text sale_mode
    text status
  }
  RESERVATION {
    uuid id PK
    uuid calf_id FK
    uuid request_id FK
    text status "held, reserved, released, delivered"
    timestamptz hold_expires_at
  }
  QUOTE {
    uuid id PK
    uuid request_id FK
    numeric amount
    char currency
    date valid_until
  }
```

## Rezervimi pa përplasje

Kjo është pjesa më e rëndësishme e bazës. Rregulli `R-02` zbatohet nga vetë PostgreSQL.

```sql
create table calf (
  id            uuid primary key default gen_random_uuid(),
  tag_number    text not null unique check (tag_number ~ '^[0-9]{4,}$'),
  health_status text not null default 'healthy'
                check (health_status in ('healthy', 'watch', 'blocked')),
  blocked_until date,
  check ((health_status = 'blocked') = (blocked_until is not null))
);

create table reservation (
  id              uuid primary key default gen_random_uuid(),
  calf_id         uuid not null references calf (id),
  request_id      uuid not null,
  status          text not null
                  check (status in ('held', 'reserved', 'released', 'delivered')),
  hold_expires_at timestamptz,
  check (status <> 'held' or hold_expires_at is not null)
);

-- Një vic ka më së shumti një rezervim që nuk është liruar.
create unique index one_active_reservation_per_calf
  on reservation (calf_id)
  where status <> 'released';
```

Kur dy kërkesa vijnë njëkohësisht, e dyta merr gabim uniciteti. Aplikacioni e kthen në "Ky vic sapo u rezervua" dhe ofron alternativa.

```mermaid
sequenceDiagram
  participant A as Salla A
  participant B as Salla B
  participant S as Aplikacioni
  participant D as PostgreSQL
  par Në të njëjtën kohë
    A->>S: Rezervo 0412
  and
    B->>S: Rezervo 0412
  end
  S->>D: Shto mbajtjen për A
  D-->>S: U ruajt
  S->>D: Shto mbajtjen për B
  D-->>S: Shkelje uniciteti
  S-->>A: Vici mbahet 48 orë
  S-->>B: Sapo u rezervua, ja tre të ngjashëm
```

Numri i matrikullit këtu ndjek formatin e maketeve. Formati zyrtar duhet konfirmuar para ndërtimit.

## Lirimi i mbajtjeve të skaduara

```sql
update reservation
   set status = 'released'
 where status = 'held'
   and hold_expires_at <= now();
```

Kjo ekzekutohet çdo minutë nga punët në sfond. Edhe rezervimi i ri e lëshon së pari këtë për vicin përkatës, që një mbajtje e skaduar të mos pengojë askënd.

## Parashikimi i peshës

Shtimi në ditë nuk ruhet. Ai llogaritet nga peshimet, që të mos ketë dy të vërteta.

| Të dhënat | Sjellja |
| --- | --- |
| Dy ose më shumë peshime, me të paktën 14 ditë midis tyre | Parashikim linear |
| Një peshim i vetëm | Shfaqet pesha, pa parashikim |
| Peshimi i fundit më i vjetër se 30 ditë | Shfaqet me paralajmërim dhe nuk hyn te planifikuesi |

Rritja reale nuk është përherë lineare, prandaj sa më e largët data, aq më i gjerë duhet të jetë intervali që shfaqet. Kufijtë 14 dhe 30 ditë janë propozim.

## Sa ruhen të dhënat

| Të dhënat | Afati | Arsyeja |
| --- | --- | --- |
| Vici, shëndeti, dorëzimi | Të paktën 3 vjet pas dorëzimit | [Gjurmueshmëria](../produkti/rregullat-e-biznesit.md#gjurmueshmëria-dhe-ligji) |
| Kërkesat e pakonfirmuara | 12 muaj, pastaj fshihet kontakti | Minimizimi i të dhënave |
| Regjistri i ndryshimeve | 3 vjet | Llogaridhënia |
| Videoja | Nuk ruhet te shërbimi publik | Privatësia dhe kostoja |

Afatet përfundimtare i konfirmon një jurist.

**Vazhdo me:** [API](api.md)
