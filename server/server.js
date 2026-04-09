const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

// Crea cartella uploads se non esiste
const uploadsDir = path.join(__dirname, '../public/uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configurazione Multer per upload immagini
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        const uniqueName = crypto.randomBytes(8).toString('hex') + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Solo file immagine sono permettiti'));
        }
    }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// File per salvare le notizie
const newsFile = path.join(__dirname, 'news.json');

// Carica notizie dal file
function loadNews() {
    try {
        if (fs.existsSync(newsFile)) {
            const data = fs.readFileSync(newsFile, 'utf8');
            return JSON.parse(data);
        }
    } catch (error) {
        console.error('Errore nel caricamento delle notizie:', error);
    }
    return [];
}

// Salva notizie nel file
function saveNews(news) {
    try {
        fs.writeFileSync(newsFile, JSON.stringify(news, null, 2));
    } catch (error) {
        console.error('Errore nel salvataggio delle notizie:', error);
    }
}

// GET - Ottieni tutte le notizie
app.get('/api/news', (req, res) => {
    const news = loadNews();
    res.json(news.reverse());
});

// GET - Ottieni una notizia per ID
app.get('/api/news/:id', (req, res) => {
    const news = loadNews();
    const item = news.find(n => n.id === parseInt(req.params.id));
    
    if (item) {
        res.json(item);
    } else {
        res.status(404).json({ message: 'Notizia non trovata' });
    }
});

// POST - Crea una nuova notizia con upload immagine
app.post('/api/news', upload.single('imageFile'), (req, res) => {
    const { title, author, category, content, imageUrl, date } = req.body;

    // Validazione
    if (!title || !author || !category || !content) {
        return res.status(400).json({ message: 'Campi obbligatori mancanti' });
    }

    const news = loadNews();
    
    let finalImageUrl = 'https://via.placeholder.com/400x300?text=Calcio+News';
    if (req.file) {
        finalImageUrl = `/uploads/${req.file.filename}`;
    } else if (imageUrl) {
        finalImageUrl = imageUrl;
    }

    const newNews = {
        id: Date.now(),
        title,
        author,
        category,
        content,
        imageUrl: finalImageUrl,
        date: date || new Date().toLocaleDateString('it-IT')
    };

    news.push(newNews);
    saveNews(news);

    res.status(201).json(newNews);
});

// PUT - Aggiorna una notizia
app.put('/api/news/:id', (req, res) => {
    const news = loadNews();
    const index = news.findIndex(n => n.id === parseInt(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: 'Notizia non trovata' });
    }

    const { title, author, category, content, imageUrl } = req.body;
    
    news[index] = {
        ...news[index],
        title: title || news[index].title,
        author: author || news[index].author,
        category: category || news[index].category,
        content: content || news[index].content,
        imageUrl: imageUrl || news[index].imageUrl
    };

    saveNews(news);
    res.json(news[index]);
});

// DELETE - Elimina una notizia
app.delete('/api/news/:id', (req, res) => {
    const news = loadNews();
    const index = news.findIndex(n => n.id === parseInt(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: 'Notizia non trovata' });
    }

    const deletedNews = news.splice(index, 1);
    saveNews(news);

    res.json({ message: 'Notizia eliminata', data: deletedNews[0] });
});

// Serve the index.html for root path
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`
    ⚽ Server Calcio News in ascolto su http://localhost:${PORT}
    ✓ Frontend: http://localhost:${PORT}
    ✓ API: http://localhost:${PORT}/api/news
    `);
});
