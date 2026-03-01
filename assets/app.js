const movieGrid = document.getElementById('movieGrid');
const videoModal = document.getElementById('videoModal');

function loadMovies() {
    const db = JSON.parse(localStorage.getItem('zovex_db')) || [];
    if (db.length === 0) {
        movieGrid.innerHTML = '<p style="width:100%; text-align:center; color:#555;">אין תוכן זמין כרגע.</p>';
        return;
    }
    movieGrid.innerHTML = db.map(item => `
        <div class="card" onclick="openPlayer('${item.data}', '${item.name}')">
            <img src="${item.poster}" alt="${item.name}">
            <div class="card-info">${item.name}</div>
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

// קוד כניסה סודי (ללא רמז למשתמש)
document.getElementById('mainSearch').addEventListener('input', (e) => {
    const val = e.target.value.toUpperCase();
    // רק כשמקלידים ADMIN זה עובר לדף (הנתיב תוקן למבנה ה-GitHub שלך)
    if (val === 'ADMIN') {
        location.href = './README.mdassets/index.html'; 
    }
});

window.onload = loadMovies;
