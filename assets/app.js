function render() {
    const db = JSON.parse(localStorage.getItem('zovex_db')) || [];
    const grid = document.getElementById('movieGrid');
    grid.innerHTML = db.map(i => `
        <div class="card" onclick="openPlayer('${i.data}')">
            <img src="${i.poster}">
            <p>${i.name}</p>
        </div>`).join('');
}

function openPlayer(link) {
    document.getElementById('videoFrame').innerHTML = `<iframe src="${link}" allowfullscreen></iframe>`;
    document.getElementById('videoModal').style.display = 'flex';
}

function closePlayer() {
    document.getElementById('videoModal').style.display = 'none';
    document.getElementById('videoFrame').innerHTML = '';
}

document.getElementById('mainSearch').addEventListener('input', (e) => {
    if(e.target.value.toUpperCase() === 'ADMIN') {
        // הנתיב המדויק לתיקייה שלך ב-GitHub למניעת 404
        window.location.href = 'README.mdassets/index.html';
    }
});
window.onload = render;
