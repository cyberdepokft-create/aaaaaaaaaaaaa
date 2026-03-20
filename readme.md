# Flotta Foglaló PWA + központi backend + AI chat

Ez a csomag úgy lett átdolgozva, hogy:
- a központi felhasználók és foglalások Netlify backenden fussanak,
- a frontend futhasson akár Netlify-n, akár GitHub Pages-en,
- az AI chat akkor is adjon legalább alap válaszokat, ha a távoli OpenAI kulcs hiányzik.

## Mi lett javítva?
- bekerült a központi backend URL beállítása a belépő képernyőre
- a frontend most tud külső Netlify backendhez csatlakozni
- a Netlify functionök CORS képesek, így GitHub Pages felől is hívhatók
- az AI chat kapott helyi tudásalapú tartalék választ
- a login és az admin felület most egyértelműen jelzi, ha csak helyi mód aktív

## Fontos működési módok

### 1. Teljes Netlify deploy
Ez a legjobb megoldás.
A frontend és a backend ugyanarról a domainről fut.
Ilyenkor a login, a felhasználókezelés és a foglalások minden eszközön központilag működnek.

### 2. Frontend GitHub Pages + backend Netlify
Ez is működik.
A belépő képernyőn a **Központi backend URL** mezőbe írd be a Netlify oldal teljes URL-jét, például:
`https://sajat-backend.netlify.app`

Ugyanezt az URL-t minden eszközön ugyanúgy add meg.

### 3. Helyi mód
Ha nincs elérhető központi backend, az app helyi módra válthat.
Ebben a módban a létrehozott felhasználók és foglalások csak azon az egy eszközön működnek.
Ez nem alkalmas több eszközös használatra.

## Kötelező Netlify beállítások
- Production branch: `main`
- Base directory: üres
- Build command: üres
- Publish directory: `.`
- Functions directory: `netlify/functions`

## Environment variables
Kötelező a távoli AI chathez:
- `OPENAI_API_KEY=...`

Opcionális:
- `OPENAI_MODEL=gpt-4o-mini`

## Gyors ellenőrzés deploy után
- `/api/fleet`
- `/api/chat`
- `/api/health`

Ha a frontend külön domainen fut, akkor ezek a backend domainjén legyenek elérhetők.

## Fő fájlok
- `index.html`
- `app.js`
- `app-config.js`
- `fleet-ai-knowledge.js`
- `netlify.toml`
- `netlify/functions/fleet.mjs`
- `netlify/functions/ai-chat.mjs`
- `netlify/functions/health.mjs`

## Helyi futtatás
```bash
npm install
npm run dev
```
