const movieGrid = document.getElementById('movieGrid');
const videoModal = document.getElementById('videoModal');

function loadMovies() {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    if (db.length === 0) {
        movieGrid.innerHTML = '<p class="empty">אין סרטים להצגה. היכנס למערכת הניהול להוספה.</p>';
        return;
    }
    movieGrid.innerHTML = db.map((item, index) => `
        <div class="card" onclick="openPlayer('${item.link}', '${item.name}')">
            <img src="${item.poster}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/200x300?text=No+Image'">
            <div class="card-info">
                <p class="card-title">${item.name}</p>
            </div>
        </div>
    `).join('');
}

function openPlayer(link, title) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('videoFrame').innerHTML = `<iframe src="${link}" allowfullscreen></iframe>`;
    videoModal.style.display = 'flex';
}

function closePlayer() {
    videoModal.style.display = 'none';
    document.getElementById('videoFrame').innerHTML = '';
}

document.getElementById('mainSearch').addEventListener('input', (e) => {
    if(e.target.value.toUpperCase() === 'ADMIN') location.href = 'admin/index.html';
});

window.onload = loadMovies;
