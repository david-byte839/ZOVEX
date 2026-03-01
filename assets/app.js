const grid = document.getElementById('movieGrid');

function render() {
    const db = JSON.parse(localStorage.getItem('zovex_db')) || [];
    if(db.length === 0) {
        grid.innerHTML = '<p style="grid-column:1/-1; text-align:center; color:#999;">אין תוכן זמין.</p>';
        return;
    }
    grid.innerHTML = db.map(item => `
        <div class="card" onclick="openPlayer('${item.data}', '${item.name}')">
            <img src="${item.poster}">
            <div class="card-info">${item.name}</div>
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

// קוד כניסה סודי לניהול - ללא רמז למשתמש
document.getElementById('mainSearch').addEventListener('input', (e) => {
    if(e.target.value.toUpperCase() === 'ADMIN') {
        // תיקון נתיב: הולך לתיקייה README.mdassets כפי שמופיע ב-GitHub שלך
        window.location.href = 'README.mdassets/index.html';
    }
});

window.onload = render;
