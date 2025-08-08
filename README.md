# Story App — Final Starter (Vercel-ready)

Pronto per deploy su **Vercel**. Include:
- Struttura 4 atti con blocchi da 5’
- Editor scena con checklist
- **Movie search automatica** (TMDB, inglese: titoli + anno)

## Deploy (5 minuti)

1) **GitHub**
- Crea repo → `Add file` → `Upload files` → carica TUTTI i file e cartelle (contenuto della cartella, non la cartella stessa).
- `Commit changes`.

2) **Neon (Postgres)**
- Crea progetto → `Connect` → `Connection String` → copia `postgresql://...`

3) **Vercel**
- `Add New Project` → Importa il repo da GitHub → **Deploy**.
- Poi `Settings → Environment Variables`:
  - `DATABASE_URL` = (incolla la stringa di Neon)
  - `TMDB_API_KEY` = (chiave TMDB v3)
- `Redeploy`

4) **Apri l’URL** (es: `https://story-app-final.vercel.app`)

## Simulazioni schermate

### Neon → Connection String
```
[ Connect ]
[ Connection String ]  ->  postgresql://user:pass@ep-xxx/.../neondb
```

### Vercel → Env Vars
```
Name: DATABASE_URL      Value: postgresql://user:pass@...
Name: TMDB_API_KEY      Value: <la tua chiave>
[ Add ]
[ Redeploy ]
```

## Sviluppo locale (opzionale)
```bash
npm i
cp .env.example .env
# compila .env con DATABASE_URL e TMDB_API_KEY
npx prisma db push
npm run dev
```

Apri: http://localhost:3000
