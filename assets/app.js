window.onload = () => { refreshSite(); initSearch(); };

// פונקציית החיפוש
function initSearch() {
    document.getElementById('mainSearch').addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        refreshSite(term);
    });
}

function refreshSite(filterTerm = "") {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const grid = document.getElementById('movieGrid');
    
    // סינון וייחודיות
    let filtered = db.filter(m => (m.type === 'movie' || m.type === 'series'));
    
    if (filterTerm) {
        filtered = filtered.filter(m => m.name.toLowerCase().includes(filterTerm));
    }

    const unique = [];
    const map = new Map();
    filtered.forEach(item => {
        if (!map.has(item.name)) { map.set(item.name, true); unique.push(item); }
    });

    if (unique.length === 0) {
        grid.innerHTML = `<p style="text-align:center; padding:50px; width:100%; grid-column: 1/-1;">${filterTerm ? 'לא נמצאו תוצאות' : 'המחסן ריק.. תתחילו להעלות!'}</p>`;
        return;
    }

    grid.innerHTML = unique.map(m => `
        <div class="card" onclick='openDetails(${JSON.stringify(m.name)})'>
            <img src="${m.poster}" onerror="this.src='https://via.placeholder.com/150x220?text=No+Image'">
            <div class="card-info">${m.name}</div>
        </div>
    `).join('');
}

function openDetails(name) {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const items = db.filter(m => m.name === name);
    const first = items[0];

    document.getElementById('pageImg').src = first.poster;
    document.getElementById('pageTitle').innerText = first.name;
    document.getElementById('pageDesc').innerText = first.description || "";
    
    const controls = document.getElementById('seriesControls');
    const list = document.getElementById('episodesList');
    controls.innerHTML = ""; list.innerHTML = "";

    if (first.type === 'series') {
        const seasons = [...new Set(items.map(i => i.season))].sort((a,b) => a-b);
        controls.innerHTML = `
            <p style="font-weight:bold; margin-bottom:5px;">בחר עונה:</p>
            <select id="seasonSelect" onchange='loadEpisodes(${JSON.stringify(name)})'>
                ${seasons.map(s => `<option value="${s}">עונה ${s}</option>`).join('')}
            </select>`;
        loadEpisodes(name);
    } else {
        controls.innerHTML = `<button class="play-btn" onclick="playVideo('${first.link}')">▶ צפייה ישירה</button>`;
    }
    document.getElementById('moviePage').style.display = 'block';
}

function loadEpisodes(name) {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const season = document.getElementById('seasonSelect').value;
    const episodes = db.filter(m => m.name === name && m.season === season).sort((a,b) => a.episode - b.episode);
    
    document.getElementById('episodesList').innerHTML = episodes.map(e => `
        <div class="episode-row" onclick="playVideo('${e.link}')">
            <span class="episode-play-icon">▶</span>
            <span class="episode-name">פרק ${e.episode}: ${e.name}</span>
        </div>`).join('');
}

function playVideo(link) {
    const container = document.getElementById('playerContainer');
    let url = link;
    if (link.includes('drive.google.com')) url = link.replace('/view', '/preview');
    
    container.innerHTML = `<iframe src="${url}" width="100%" height="100%" frameborder="0" allowfullscreen allow="autoplay"></iframe>`;
    document.getElementById('videoModal').style.display = 'flex';
}

function closePage() { document.getElementById('moviePage').style.display = 'none'; }
function closePlayer() { document.getElementById('videoModal').style.display = 'none'; document.getElementById('playerContainer').innerHTML = ''; }
