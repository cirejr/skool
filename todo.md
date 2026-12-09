# Skool — TODO

## Backend (à implémenter côté API)

Toutes les routes ci-dessous sont protégées par le middleware JWT existant (`/api/admin/*`).

### 1. Lister les prospects

`GET /api/admin/prospects`

```json
{
  "data": [
    {
      "id": "uuid",
      "first_name": "Awa",
      "last_name": "Diop",
      "email": "awa@example.com",
      "phone": "+221771234567",
      "created_at": "2026-12-06T10:00:00.000Z",
      "registration_count": 1,
      "formations": ["Web dev"]
    }
  ]
}
```

- Trier par `created_at DESC`.
- `registration_count` et `formations` = agrégat via `LEFT JOIN registrations / formations`
  (`COUNT(r.id)`, `array_remove(array_agg(f.title), NULL)`).

### 2. Lister les formations

`GET /api/admin/formations` → `{ "data": [{ "id": 1, "title": "Web dev", "price": 50000, "registration_count": 3 }] }`

### 3. Convertir des prospects en inscriptions (bulk)

`POST /api/admin/registrations/bulk`

```json
{
  "prospect_ids": ["uuid1", "uuid2"],
  "formation_id": 1,
  "status": "interested"
}
```

- Statut : `interested | confirmed | paid` (défaut front : `interested`).
- Ignorer les doublons grâce à `ON CONFLICT (prospect_id, formation_id) DO NOTHING`.
- Ignorer les IDs de prospects inexistants.
- Réponse : `{ "data": { "created": 2, "skipped": 0 } }`.

### 4. Lister les inscriptions

`GET /api/admin/registrations` → lignes jointes :

```json
{
  "data": [
    {
      "id": 12,
      "prospect_id": "uuid",
      "first_name": "Awa",
      "last_name": "Diop",
      "email": "awa@example.com",
      "phone": "+221771234567",
      "formation_id": 1,
      "formation_title": "Web dev",
      "price": 50000,
      "status": "interested",
      "created_at": "...",
      "updated_at": null
    }
  ]
}
```

### 5. Changer le statut d'une inscription

`PATCH /api/admin/registrations/:id/status` — body `{ "status": "confirmed" }` → `{ "data": <registration> }`.

### 6. CRUD formations (pour la page Formations)

- `POST /api/admin/formations` — `{ "title": "Excel", "price": 25000 }`
- `PATCH /api/admin/formations/:id` — `{ "title"?: string, "price"?: number }`
- `DELETE /api/admin/formations/:id` — refuser avec `409` si des inscriptions existent.

### 7. Déploiement

- CORS : autoriser l'origine du front via une variable `WEB_ORIGIN` (`hono/cors`).
- En dev, le proxy Vite `/api → http://localhost:8000` évite le CORS.

---

## Frontend

- [x] Socle : `styles.css`, proxy Vite, root route, redirection `/`, Toaster, session JWT.
- [x] Page `/login` + garde des routes `/admin`.
- [x] Shell admin avec la sidebar existante (liens réels, déconnexion, thème).
- [x] Page publique `/register`.
- [x] Tableau des prospects basé sur `data-table.tsx` : recherche, filtre non convertis, tri, pagination, sélection, fiche détail.
- [x] Barre d'action + drawer de conversion en masse (branché sur `POST /api/admin/registrations/bulk`).
- [x] Page `/admin/registrations` (tableau, recherche, tri, pagination, changement de statut).
- [x] Page `/admin/formations` (CRUD via drawer, garde `409` à la suppression).
- [x] Vue d'ensemble `/admin` (stats, dernières inscriptions, répartition par formation).
- [x] Navigation complète : Vue d'ensemble, Prospects, Inscriptions, Formations, Page d'inscription.
- [ ] Export CSV (optionnel).

### Notes d'intégration

- Tant que les routes backend ne sont pas déployées, les pages affichent un état d'erreur avec un bouton « Réessayer ».
- Les montants sont formatés en FCFA dans `apps/web/src/lib/format.ts`.
- Les statuts sont traduits dans `apps/web/src/lib/types.ts` (`REGISTRATION_STATUS_LABELS`).
