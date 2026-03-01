function loadMovies() {
    const movieGrid = document.getElementById('movieGrid');
    const db = JSON.parse(localStorage.getItem('zovex_db')) || [];
    
    if (db.length === 0) {
        movieGrid.innerHTML = '<p style="text-align:center; width:100%; color:#555;">אין תוכן להצגה. הקלד ADMIN בחיפוש להוספה.</p>';
        return;
    }

    movieGrid.innerHTML = db.map(item => `
        <div class="card" onclick="openPlayer('${item.data}', '${item.name}')">
            <img src="${item.poster}" onerror="this.src='https://via.placeholder.com/240x350?text=No+Image'">
            <div class="card-info">
                <p class="card-title">${item.name}</p>
            </div>
        </div>
    `).join('');
}

function openPlayer(link, title) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('videoFrame').innerHTML = `<iframe src="${link}" allowfullscreen></iframe>`;
    document.getElementById('videoModal').style.display = 'flex';
}

function closePlayer() {
    document.getElementById('videoModal').style.display = 'none';
    document.getElementById('videoFrame').innerHTML = '';
}

document.getElementById('mainSearch').addEventListener('input', (e) => {
    // מפנה לתיקיית הניהול לפי השם שקיים אצלך ב-GitHub
    if(e.target.value.toUpperCase() === 'ADMIN') location.href = 'README.mdassets/index.html';
});

window.onload = loadMovies;
