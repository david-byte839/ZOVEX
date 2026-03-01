// ═══════════════════════════════
// ZOVEX – app.js משופר
// לוגיקת דף הבית עם קטגוריות
// ═══════════════════════════════

let currentCategory = 'all'; // הקטגוריה הנוכחית

function buildPlayerUrl(player, id) {
    if (PLAYERS[player]) return PLAYERS[player](id);
    return id;
}

function createMovieCard(movie) {
    const a = document.createElement('a');
    a.className = 'movie-card';
    a.href = `player.html?type=movie&id=${movie.id}`;
    a.innerHTML = `
        <img src="${movie.poster || 'assets/no-poster.png'}" 
             width="180" height="270" loading="lazy" alt="${movie.name}">
        <div class="card-title">${movie.name}</div>
        <div class="card-meta">${movie.year || ''}</div>
    `;
    return a;
}

function createLeakCard(leak) {
    const a = document.createElement('a');
    a.className = 'leak-card';
    a.href = '#';
    a.innerHTML = `
        <img src="${leak.poster || 'assets/no-poster.png'}" 
             width="180" height="270" loading="lazy" alt="${leak.name}">
        <div class="leak-badge">🔥 LEAK</div>
        <div class="card-title">${leak.name}</div>
    `;
    return a;
}

function createSeriesCard(series) {
    const a = document.createElement('a');
    a.className = 'movie-card';
    a.href = `player.html?type=series&id=${series.id}`;
    a.innerHTML = `
        <img src="${series.poster || 'assets/no-poster.png'}" 
             width="180" height="270" loading="lazy" alt="${series.name}">
        <div class="card-title">${series.name}</div>
        <div class="card-meta">סדרה</div>
    `;
    return a;
}

// פונקציה להצגת תוכן לפי קטגוריה
function filterByCategory(category) {
    currentCategory = category;
    
    // עדכון הכפתורים
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // הצגת התוכן המתאים
    const moviesSection = document.getElementById('moviesSection');
    const seriesSection = document.getElementById('seriesSection');
    const leaksSection = document.getElementById('leaksSection');
    
    // הסתר הכל תחילה
    moviesSection.style.display = 'none';
    seriesSection.style.display = 'none';
    leaksSection.style.display = 'none';
    
    // הצג לפי קטגוריה
    if (category === 'all') {
        moviesSection.style.display = 'block';
        seriesSection.style.display = 'block';
        leaksSection.style.display = 'block';
    } else if (category === 'movies') {
        moviesSection.style.display = 'block';
    } else if (category === 'series') {
        seriesSection.style.display = 'block';
    } else if (category === 'leaks') {
        leaksSection.style.display = 'block';
    }
}

function renderAll() {
    const moviesRow = document.getElementById('moviesRow');
    const seriesRow = document.getElementById('seriesRow');
    const leaksRow = document.getElementById('leaksRow');

    moviesRow.innerHTML = '';
    seriesRow.innerHTML = '';
    leaksRow.innerHTML = '';

    MOVIES.forEach(m => moviesRow.appendChild(createMovieCard(m)));
    SERIES.forEach(s => seriesRow.appendChild(createSeriesCard(s)));
    LEAKS.forEach(l => leaksRow.appendChild(createLeakCard(l)));
}

// חיפוש משופר
document.getElementById('searchBar').addEventListener('input', function() {
    const q = this.value.toLowerCase();

    // בדיקת סיסמת אדמין - שלב 1
    if (this.value === 'ZOVEX_ADMIN_2026') {
        this.value = '';
        verifyAdminAccess(); // קורא לפונקציה שדורשת PIN
        return;
    }

    const moviesRow = document.getElementById('moviesRow');
    const seriesRow = document.getElementById('seriesRow');
    const leaksRow = document.getElementById('leaksRow');
    
    moviesRow.innerHTML = '';
    seriesRow.innerHTML = '';
    leaksRow.innerHTML = '';

    if (q === '') {
        renderAll();
        return;
    }

    // חיפוש בכל הקטגוריות
    MOVIES.filter(m => m.name.toLowerCase().includes(q))
          .forEach(m => moviesRow.appendChild(createMovieCard(m)));
    SERIES.filter(s => s.name.toLowerCase().includes(q))
          .forEach(s => seriesRow.appendChild(createSeriesCard(s)));
    LEAKS.filter(l => l.name.toLowerCase().includes(q))
          .forEach(l => leaksRow.appendChild(createLeakCard(l)));
    
    // הצג את כל הסקשנים כשמחפשים
    document.getElementById('moviesSection').style.display = 'block';
    document.getElementById('seriesSection').style.display = 'block';
    document.getElementById('leaksSection').style.display = 'block';
});

// כפתור תמיכה
const sBtn = document.getElementById('sBtn');
const sMenu = document.getElementById('sMenu');

if (sBtn && sMenu) {
    sBtn.addEventListener('click', () => {
        sMenu.style.display = sMenu.style.display === 'flex' ? 'none' : 'flex';
    });
    
    document.addEventListener('click', (e) => {
        if (!sBtn.contains(e.target) && !sMenu.contains(e.target)) {
            sMenu.style.display = 'none';
        }
    });
}

// טעינה ראשונית
document.addEventListener('DOMContentLoaded', function() {
    renderAll();
});
