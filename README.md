# ⚽ Calcio News

Un sito web moderno e interattivo per pubblicare e leggere notizie di calcio!

## Caratteristiche

✨ **Frontend moderno** - Design elegante e responsive
📰 **Gestione notizie** - Pubblica, leggi ed elimina notizie facilmente
🏆 **Categorie** - Serie A, Serie B, Coppa Italia, Champions League, Nazionale, Mercato
🎨 **UI/UX intuitiva** - Interfaccia user-friendly
💾 **Database locale** - Notizie salvate in file JSON
📱 **Responsive** - Funziona su desktop, tablet e mobile

## Installazione

### Prerequisiti
- Node.js 14+ e npm installati

### Step 1: Installazione dipendenze
```bash
cd calcio-news
npm install
```

### Step 2: Avvia il server
```bash
npm start
```

Oppure per la modalità sviluppo:
```bash
npm run dev
```

### Step 3: Apri il browser
Vai su: **http://localhost:3000**

## Struttura Progetto

```
calcio-news/
├── public/
│   ├── index.html          # Pagina principale
│   ├── style.css           # Stili CSS
│   └── script.js           # JavaScript frontend
├── server/
│   ├── server.js           # Server Express.js
│   └── news.json           # Database notizie
├── package.json            # Dipendenze progetto
└── README.md               # Questo file
```

## API Endpoints

### GET `/api/news`
Ottiene tutte le notizie

**Risposta:**
```json
[
  {
    "id": 1,
    "title": "Titolo notizia",
    "author": "Nome autore",
    "category": "Serie A",
    "content": "Contenuto della notizia",
    "imageUrl": "https://...",
    "date": "10/04/2026"
  }
]
```

### POST `/api/news`
Crea una nuova notizia

**Body richiesto:**
```json
{
  "title": "Titolo notizia",
  "author": "Nome autore",
  "category": "Serie A",
  "content": "Contenuto della notizia",
  "imageUrl": "https://..." (opzionale)
}
```

### DELETE `/api/news/:id`
Elimina una notizia per ID

### PUT `/api/news/:id`
Aggiorna una notizia esistente

## Funzionalità

### 📝 Pubblica una Notizia
1. Compila il modulo nella sezione "Pubblica una Nuova Notizia"
2. Inserisci titolo, autore, categoria e contenuto
3. Aggiungi un URL immagine (opzionale)
4. Clicca "Pubblica Notizia"

### 🔍 Filtra le Notizie
- Clicca sui pulsanti di filtro per vedere notizie per categoria
- Puoi filtrare per: Tutte, Serie A, Champions League, Mercato

### ❌ Elimina una Notizia
- Clicca il pulsante "Elimina" su una notizia per cancellarla

## Categorie Disponibili

- 🇮🇹 Serie A
- 🏅 Serie B
- 🏆 Coppa Italia
- 🌍 Champions League
- 🎫 Nazionale
- 💼 Mercato

## Personalizzazione

### Cambiare i Colori
Modifica le variabili CSS in `public/style.css`:

```css
:root {
    --primary-color: #1a472a;        /* Verde principale */
    --secondary-color: #2d5a3d;      /* Verde secondario */
    --accent-color: #ffd700;         /* Oro */
    --text-color: #333;
}
```

### Aggiungere Nuove Categorie
In `public/index.html`, aggiungi opzioni nel select:

```html
<option value="Nuova Categoria">Nuova Categoria</option>
```

## Browser Supportati

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### Il server non si avvia
```bash
# Verifica che Node.js sia installato
node --version

# Verifica che la porta 3000 sia libera
# Se occupata, modifica PORT in server/server.js
```

### "Cannot find module 'express'"
```bash
# Reinstalla le dipendenze
npm install
```

### Le notizie non si salvano
Verifica che la cartella `server/` sia scrivibile

## Prossime Migliorie

- 🔐 Autenticazione utenti
- 💬 Sezione commenti
- ⭐ Sistema di valutazioni
- 🔔 Notifiche in tempo reale
- 🌐 Multi-lingua
- 📲 Avatar utenti
- 🔍 Ricerca avanzata

## Licenza

MIT

## Contatti

Per problemi o suggerimenti, apri un issue!

---

⚽ **Buon divertimento con Calcio News!** ⚽
