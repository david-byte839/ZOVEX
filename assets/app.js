let currentMovie = null;

window.onload = () => {
    refreshSite();
};

function refreshSite() {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    
    // טיפול ב"בקרוב"
    const soonMovies = db.filter(m => m.status === 'soon');
    const soonSection = document.getElementById('soonSection');
    if (soonMovies.length > 0) {
        soonSection.style.display = 'block';
        document.getElementById('soonList').innerHTML = soonMovies.map(m => `
            <div class="soon-card">
                <div class="soon-badge">בקרוב</div>
                <img src="${m.poster}">
                <span>${m.name}</span>
            </div>`).join('');
    } else {
        soonSection.style.display = 'none';
    }

    // טיפול בגריד רגיל
    renderGrid(db.filter(m => m.status !== 'soon'));
}

function renderGrid(data) {
    const grid = document.getElementById('movieGrid');
    grid.innerHTML = data.map(m => `
        <div class="card" onclick="showDescription('${m.id}')">
            <img src="${m.poster}">
            <div class="card-info">${m.name}</div>
        </div>`).join('');
}

function showDescription(id) {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    currentMovie = db.find(m => m.id == id);
    document.getElementById('pageImg').src = currentMovie.poster;
    document.getElementById('pageTitle').innerText = currentMovie.name;
    document.getElementById('pageDesc').innerText = currentMovie.description || "אין תיאור.";
    document.getElementById('moviePage').style.display = 'block';
}

function closePage() { document.getElementById('moviePage').style.display = 'none'; }

function openPlayer() {
    let videoHtml = '';
    const link = currentMovie.link;
    if(link.includes('drive.google.com')) {
        let embed = link.replace('/view', '/preview').split('?')[0];
        videoHtml = `<iframe src="${embed}" width="100%" height="100%" frameborder="0" allowfullscreen></iframe>`;
    } else {
        videoHtml = `<iframe src="${link}" width="100%" height="100%" frameborder="0" allowfullscreen></iframe>`;
    }
    document.getElementById('playerContainer').innerHTML = videoHtml;
    document.getElementById('videoModal').style.display = 'flex';
}

function closePlayer() {
    document.getElementById('videoModal').style.display = 'none';
    document.getElementById('playerContainer').innerHTML = '';
}

// הגנה כפולה
document.getElementById('mainSearch').addEventListener('input', (e) => {
    if(e.target.value === 'ZOVEX_ADMIN_2026') {
        setTimeout(() => {
            let p = prompt("סיסמה:");
            if(p === 'Zvx@Master99') window.location.href = 'admin/index.html';
            else e.target.value = '';
        }, 100);
    }
});
