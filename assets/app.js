let currentMovie = null;
window.onload = () => { refreshSite(); };

function refreshSite() {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const soonMovies = db.filter(m => m.status === 'soon');
    const soonSection = document.getElementById('soonSection');
    if (soonMovies.length > 0) {
        soonSection.style.display = 'block';
        document.getElementById('soonList').innerHTML = soonMovies.map(m => `
            <div class="soon-card">
                <img src="${m.poster}">
                <span style="display:block;margin-top:5px;font-size:12px;">${m.name}</span>
            </div>`).join('');
    } else { if(soonSection) soonSection.style.display = 'none'; }

    const activeMovies = db.filter(m => m.status !== 'soon');
    const grid = document.getElementById('movieGrid');
    if(grid) grid.innerHTML = activeMovies.map(m => `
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
    document.getElementById('pageDesc').innerText = currentMovie.description || "";
    document.getElementById('moviePage').style.display = 'block';
}

function closePage() { document.getElementById('moviePage').style.display = 'none'; }

function openPlayer() {
    let link = currentMovie.link;
    let embed = link.includes('drive.google.com') ? link.replace('/view', '/preview').split('?')[0] : link;
    document.getElementById('playerContainer').innerHTML = `<iframe src="${embed}" width="100%" height="100%" frameborder="0" allowfullscreen></iframe>`;
    document.getElementById('videoModal').style.display = 'flex';
}

function closePlayer() {
    document.getElementById('videoModal').style.display = 'none';
    document.getElementById('playerContainer').innerHTML = '';
}

document.getElementById('mainSearch').addEventListener('input', (e) => {
    if(e.target.value === 'ZOVEX_ADMIN_2026') {
        let p = prompt("הזן סיסמת מנהל:");
        if(p === 'Zvx@Master99') { 
            window.location.href = 'admin/index.html';
        } else {
            alert("סיסמה שגויה");
            e.target.value = '';
        }
    }
});
