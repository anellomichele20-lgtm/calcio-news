// Array per immagazzinare le notizie (in produzione usare un database)
let news = [];

// Carica notizie dal server all'avvio
document.addEventListener('DOMContentLoaded', () => {
    loadNews();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Preview immagine
    const imageFile = document.getElementById('imageFile');
    imageFile.addEventListener('change', handleImagePreview);

    // Form submit
    const form = document.getElementById('newsForm');
    form.addEventListener('submit', handleFormSubmit);

    // Modal close buttons
    const modal = document.getElementById('newsModal');
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    document.getElementById('closeModalBtn').addEventListener('click', closeModal);
    
    // Chiudi modal cliccando fuori
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            displayNews(filter);
        });
    });

    // Smooth scroll per link navbar
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#add-news') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// Anteprima immagine
function handleImagePreview(e) {
    const file = e.target.files[0];
    const previewContainer = document.getElementById('imagePreviewContainer');
    const preview = document.getElementById('imagePreview');

    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            preview.src = event.target.result;
            previewContainer.style.display = 'flex';
        };
        reader.readAsDataURL(file);
    } else {
        previewContainer.style.display = 'none';
    }
}

// Handle Form Submit
async function handleFormSubmit(e) {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', document.getElementById('title').value);
    formData.append('author', document.getElementById('author').value);
    formData.append('category', document.getElementById('category').value);
    formData.append('content', document.getElementById('content').value);
    
    const imageFile = document.getElementById('imageFile').files[0];
    if (imageFile) {
        formData.append('imageFile', imageFile);
    } else {
        formData.append('imageUrl', document.getElementById('imageUrl').value);
    }

    try {
        const response = await fetch('http://localhost:3000/api/news', {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            const newNews = await response.json();
            news.unshift(newNews);
            document.getElementById('newsForm').reset();
            document.getElementById('imagePreviewContainer').style.display = 'none';
            displayNews('all');
            
            document.getElementById('news').scrollIntoView({ behavior: 'smooth' });
            showNotification('✓ Notizia pubblicata con successo!', 'success');
            return;
        }
    } catch (error) {
        console.log('Tentativo salvataggio offline');
    }

    const newsItem = {
        id: Date.now(),
        title: document.getElementById('title').value,
        author: document.getElementById('author').value,
        category: document.getElementById('category').value,
        content: document.getElementById('content').value,
        imageUrl: document.getElementById('imageUrl').value || 'https://via.placeholder.com/400x300?text=Calcio+News',
        date: new Date().toLocaleDateString('it-IT')
    };

    try {
        const response = await fetch('http://localhost:3000/api/news', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newsItem)
        });

        if (response.ok) {
            news.push(newsItem);
            document.getElementById('newsForm').reset();
            displayNews('all');
            
            // Scroll a news section
            document.getElementById('news').scrollIntoView({ behavior: 'smooth' });
            
            // Mostra messaggio di successo
            showNotification('✓ Notizia pubblicata con successo!', 'success');
        }
    } catch (error) {
        console.log('Offline mode: salvando localmente');
        news.push(newsItem);
        document.getElementById('newsForm').reset();
        displayNews('all');
        document.getElementById('news').scrollIntoView({ behavior: 'smooth' });
        showNotification('✓ Notizia pubblicata!', 'success');
    }
}

// Load News dal server
async function loadNews() {
    try {
        const response = await fetch('http://localhost:3000/api/news');
        if (response.ok) {
            news = await response.json();
        }
    } catch (error) {
        console.log('Server non disponibile, caricando notizie demo');
        loadDemoNews();
    }
    displayNews('all');
}

// Demo News per quando il server non è disponibile
function loadDemoNews() {
    news = [
        {
            id: 1,
            title: 'Inter campione d\'Italia 2024',
            author: 'Mario Rossi',
            category: 'Serie A',
            content: 'L\'Inter vince il diciannovesimo scudetto nella sua storia. Una stagione straordinaria con una difesa quasi impenetrabile.',
            imageUrl: 'https://via.placeholder.com/400x300?text=Inter',
            date: '10/04/2026'
        },
        {
            id: 2,
            title: 'Juventus ai quarti di Champions',
            author: 'Luigi Bianchi',
            category: 'Champions League',
            content: 'La Juventus conquista i quarti di finale della Champions League dopo una grande prestazione.',
            imageUrl: 'https://via.placeholder.com/400x300?text=Juventus',
            date: '09/04/2026'
        },
        {
            id: 3,
            title: 'Calciomercato: colpo del Milan',
            author: 'Anna Verdi',
            category: 'Mercato',
            content: 'Il Milan ufficializza l\'arrivo di un giovane talento dalla Serie A. A breve la presentazione ufficiale.',
            imageUrl: 'https://via.placeholder.com/400x300?text=Milan+Mercato',
            date: '08/04/2026'
        },
        {
            id: 4,
            title: 'Nazionale: convocati per le qualificazioni',
            author: 'Marco Neri',
            category: 'Nazionale',
            content: 'Il ct ha ufficializzato i convocati per le prossime partite di qualificazione al mondiale.',
            imageUrl: 'https://via.placeholder.com/400x300?text=Nazionale+Italiana',
            date: '07/04/2026'
        }
    ];
}

// Display News
function displayNews(filter = 'all') {
    const newsGrid = document.getElementById('newsGrid');
    newsGrid.innerHTML = '';

    let filteredNews = news;
    if (filter !== 'all') {
        filteredNews = news.filter(item => item.category === filter);
    }

    if (filteredNews.length === 0) {
        newsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 2rem;"><p style="color: #999; font-size: 1.2rem;">Nessuna notizia trovata</p></div>';
        return;
    }

    filteredNews.forEach(item => {
        const newsCard = createNewsCard(item);
        newsGrid.appendChild(newsCard);
    });
}

// Create News Card Element
function createNewsCard(item) {
    const card = document.createElement('div');
    card.className = 'news-card';
    card.style.cursor = 'pointer';
    
    const excerpt = item.content.substring(0, 100) + '...';

    card.innerHTML = `
        <img src="${item.imageUrl}" alt="${item.title}" class="news-image" onerror="this.src='https://via.placeholder.com/400x300?text=Calcio+News'">
        <div class="news-content">
            <span class="news-category">${item.category}</span>
            <h3 class="news-title">${item.title}</h3>
            <div class="news-meta">
                <strong>di ${item.author}</strong>
            </div>
            <p class="news-excerpt">${excerpt}</p>
            <div class="news-footer">
                <span class="news-date">${item.date}</span>
                <div style="display: flex; gap: 0.5rem;">
                    <button class="btn btn-read" onclick="openNews(${item.id}, event)">Leggi</button>
                    <button class="btn btn-delete" onclick="deleteNews(${item.id}, event)">Elimina</button>
                </div>
            </div>
        </div>
    `;

    // Apri notizia cliccando sulla card
    card.addEventListener('click', () => openNews(item.id));

    return card;
}

// Open News Detail
function openNews(id, event) {
    if (event) {
        event.stopPropagation();
    }
    
    const item = news.find(n => n.id === id);
    if (!item) return;

    document.getElementById('modalImage').src = item.imageUrl;
    document.getElementById('modalCategory').textContent = item.category;
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalAuthor').innerHTML = `<strong>Autore:</strong> ${item.author}`;
    document.getElementById('modalDate').innerHTML = `<strong>Data:</strong> ${item.date}`;
    document.getElementById('modalContent').textContent = item.content;

    document.getElementById('newsModal').style.display = 'flex';
}

// Close Modal
function closeModal() {
    document.getElementById('newsModal').style.display = 'none';
}

// Delete News
async function deleteNews(id, event) {
    if (event) {
        event.stopPropagation();
    }
    
    if (confirm('Sei sicuro di voler eliminare questa notizia?')) {
        try {
            const response = await fetch(`http://localhost:3000/api/news/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                news = news.filter(item => item.id !== id);
                displayNews('all');
                showNotification('✓ Notizia eliminata!', 'success');
            }
        } catch (error) {
            console.log('Elimando localmente');
            news = news.filter(item => item.id !== id);
            displayNews('all');
            showNotification('✓ Notizia eliminata!', 'success');
        }
    }
}

// Show Notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add CSS animation for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
