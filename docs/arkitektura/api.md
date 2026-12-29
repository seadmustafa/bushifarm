# API

> **Statusi:** rekomandim. Kontrata e plotë do të gjenerohet si OpenAPI nga kodi.

## Rregullat

- Baza është `/api/v1`, me JSON dhe data në formatin ISO 8601.
- Leximet publike nuk kërkojnë hyrje dhe kthejnë vetëm fushat publike.
- Kërkesat që krijojnë diçka pranojnë `Idempotency-Key`, që një klikim i dyfishtë të mos krijojë dy porosi.
- Gabimet ndjekin formatin `application/problem+json` (RFC 9457).

## Pikat e hyrjes

### Publike

| Metoda | Adresa | Qëllimi | Etapa |
| --- | --- | --- | :---: |
| `GET` | `/calves` | Lista me filtra dhe faqosje | M1 |
| `GET` | `/calves/{tag}` | Pasaporta publike | M1 |
| `GET` | `/cameras` | Kamerat publike dhe orari | M1 |
| `POST` | `/requests` | Kërkesë për ofertë | M1 |
| `POST` | `/plans` | Llogarit vicat për një event | M3 |

### Portali i sallave

| Metoda | Adresa | Qëllimi | Etapa |
| --- | --- | --- | :---: |
| `GET` | `/me/requests` | Kërkesat dhe rezervimet e mia | M3 |
| `POST` | `/requests/{id}/cancel` | Anulo | M3 |
| `GET` | `/me/calves/{tag}/record` | Kartela e plotë e vicit të rezervuar | M3 |

### Paneli i fermës

| Metoda | Adresa | Qëllimi | Etapa |
| --- | --- | --- | :---: |
| `POST` | `/admin/calves` | Shto vic | M1 |
| `POST` | `/admin/calves/{tag}/weighings` | Regjistro peshim | M1 |
| `POST` | `/admin/calves/{tag}/block` | Blloko deri në një datë | M1 |
| `POST` | `/admin/calves/{tag}/health-events` | Shto ngjarje në kartelë | M2 |
| `POST` | `/admin/requests/{id}/quote` | Dërgo ofertën | M3 |
| `POST` | `/admin/requests/{id}/deposit` | Shëno kaparin | M3 |
| `POST` | `/admin/cameras/shutdown` | Fiki të gjitha pamjet publike | M1 |

## Shembuj

**Pasaporta publike**

```http
GET /api/v1/calves/0412
```

```json
{
  "tag": "0412",
  "breed": "simmental",
  "sex": "male",
  "bornOn": "2026-05-04",
  "weight": { "kg": 300, "measuredAt": "2026-12-22" },
  "dailyGainKg": 1.12,
  "health": { "status": "healthy", "blockedUntil": null },
  "availability": "free",
  "saleMode": "both"
}
```

**Llogaritja e një eventi**

```http
POST /api/v1/plans
Content-Type: application/json
```

```json
{ "eventOn": "2027-05-15", "guests": 600, "menuRole": "main", "saleMode": "live" }
```

```json
{
  "meatNeededKg": 198,
  "liveWeightNeededKg": 495,
  "enough": true,
  "calves": [
    { "tag": "0405", "expectedKg": 286 },
    { "tag": "0406", "expectedKg": 279 }
  ],
  "assumptions": { "kgPerGuest": 0.3, "reserve": 0.1, "yield": 0.4 }
}
```

Të dhënat e shembullit janë të sajuara. Supozimet kthehen gjithmonë bashkë me rezultatin, që askush të mos e marrë shifrën si premtim.

**Vici është marrë ndërkohë**

```http
HTTP/1.1 409 Conflict
Content-Type: application/problem+json
```

```json
{
  "type": "https://bushifarm.example/errors/calf-already-reserved",
  "title": "Vici sapo u rezervua",
  "status": 409,
  "tag": "0412",
  "alternatives": ["0403", "0409"]
}
```

## Kodet e gabimeve

| Kodi | Kur | Çfarë sheh përdoruesi |
| :---: | --- | --- |
| 400 | Të dhëna të pavlefshme | Fusha dhe arsyeja |
| 401 | Nuk ka hyrë | Faqja e hyrjes |
| 403 | Roli nuk lejon | "Nuk keni qasje këtu" |
| 404 | Nuk ekziston ose nuk është publik | E njëjta përgjigje për të dyja |
| 409 | Vici u mor ose është i bllokuar | Arsyeja dhe alternativat |
| 429 | Shumë kërkesa | "Provoni pas pak" |

**Vazhdo me:** [Kamera live](kamera-live.md)
