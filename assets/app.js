// ═══════════════════════════════
// ZOVEX – app.js
// לוגיקת דף הבית
// ═══════════════════════════════

function buildPlayerUrl(player, id) {
    if (PLAYERS[player]) return PLAYERS[player](id);
    return id; // אם זה embed ישיר
}

function createMovieCard(movie) {
    const a = document.createElement('a');
    a.className = 'movie-card';
    a.href = `player.html?type=movie&id=${movie.id}`;
    a.innerHTML = `
        <img src="${movie.poster || 'assets/no-poster.png'}" 
             width="155" height="230" loading="lazy" alt="${movie.name}">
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
             width="155" height="230" loading="lazy" alt="${leak.name}">
        <div class="leak-badge">LEAK</div>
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
             width="155" height="230" loading="lazy" alt="${series.name}">
        <div class="card-title">${series.name}</div>
        <div class="card-meta">סדרה</div>
    `;
    return a;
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

// חיפוש
document.getElementById('searchBar').addEventListener('input', function() {
    const q = this.value.toLowerCase();

    // בדיקת סיסמת אדמין
    if (this.value === 'ZOVEX_ADMIN_2026') {
        this.value = '';
        document.getElementById('adminOverlay').style.display = 'flex';
        return;
    }

    const moviesRow = document.getElementById('moviesRow');
    const seriesRow = document.getElementById('seriesRow');
    moviesRow.innerHTML = '';
    seriesRow.innerHTML = '';

    MOVIES.filter(m => m.name.toLowerCase().includes(q))
          .forEach(m => moviesRow.appendChild(createMovieCard(m)));
    SERIES.filter(s => s.name.toLowerCase().includes(q))
          .forEach(s => seriesRow.appendChild(createSeriesCard(s)));
});

// כפתור תמיכה
const sBtn = document.getElementById('sBtn');
const sMenu = document.getElementById('sMenu');
sBtn.addEventListener('click', () => {
    sMenu.style.display = sMenu.style.display === 'flex' ? 'none' : 'flex';
});
document.addEventListener('click', (e) => {
    if (!sBtn.contains(e.target) && !sMenu.contains(e.target)) {
        sMenu.style.display = 'none';
    }
});

// טעינה
renderAll();
