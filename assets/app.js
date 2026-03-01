let currentContent = null;
window.onload = () => { refreshSite(); };

function refreshSite() {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const soonMovies = db.filter(m => m.type === 'soon');
    const soonSection = document.getElementById('soonSection');
    if (soonMovies.length > 0 && soonSection) {
        soonSection.style.display = 'block';
        document.getElementById('soonList').innerHTML = soonMovies.map(m => `<div class="soon-card"><img src="${m.poster}"></div>`).join('');
    }

    const mainContent = db.filter(m => m.type === 'movie' || m.type === 'series');
    const grid = document.getElementById('movieGrid');
    
    const uniqueContent = [];
    const map = new Map();
    for (const item of mainContent) {
        if (!map.has(item.name)) {
            map.set(item.name, true);
            uniqueContent.push(item);
        }
    }

    if(grid) grid.innerHTML = uniqueContent.map(m => `
        <div class="card" onclick="openDetails('${m.name}')">
            <img src="${m.poster}">
            <div class="card-info">${m.name}</div>
        </div>
    `).join('');
}

function openDetails(name) {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const items = db.filter(m => m.name === name);
    currentContent = items[0];

    document.getElementById('pageImg').src = currentContent.poster;
    document.getElementById('pageTitle').innerText = currentContent.name;
    document.getElementById('pageDesc').innerText = currentContent.description || "";
    
    const detailsDiv = document.querySelector('.details');
    const existingControls = document.getElementById('seriesControls');
    if(existingControls) existingControls.remove();
    const oldBtn = detailsDiv.querySelector('.play-btn');
    if(oldBtn) oldBtn.remove();

    if (currentContent.type === 'series') {
        const seasons = [...new Set(items.map(i => i.season))].sort((a, b) => a - b);
        let html = `
            <div id="seriesControls" style="margin-top:20px;">
                <select id="seasonSelect" onchange="loadEpisodes('${name}')" style="width:100%; padding:15px; border-radius:20px; font-weight:bold; font-size:18px; border:2px solid #ff3d00; background: white; color: #333;">
                    ${seasons.map(s => `<option value="${s}">עונה ${s}</option>`).join('')}
                </select>
                <div id="episodesList" style="display:grid; grid-template-columns: repeat(4, 1fr); gap:10px; margin-top:15px;"></div>
            </div>`;
        detailsDiv.insertAdjacentHTML('beforeend', html);
        loadEpisodes(name);
    } else {
        detailsDiv.insertAdjacentHTML('beforeend', `<button class="play-btn" onclick="playVideo(currentContent.link)">▶ צפייה ישירה</button>`);
    }

    document.getElementById('moviePage').style.display = 'block';
}

function loadEpisodes(name) {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const selectedSeason = document.getElementById('seasonSelect').value;
    const episodes = db.filter(m => m.name === name && m.season === selectedSeason).sort((a,b) => a.episode - b.episode);
    
    document.getElementById('episodesList').innerHTML = episodes.map(e => `
        <button onclick="playVideo('${e.link}')" style="padding:15px; background:#f0f0f0; border:none; border-radius:15px; font-weight:bold; font-size:16px;">${e.episode}</button>
    `).join('');
}

function playVideo(link) {
    const container = document.getElementById('playerContainer');
    container.innerHTML = ''; 
    let embedUrl = "";

    // תמיכה ב-Dailymotion
    if (link.includes('dailymotion.com')) {
        const videoId = link.split('/').pop();
        embedUrl = `https://www.dailymotion.com/embed/video/${videoId}?autoplay=1`;
        container.innerHTML = `<iframe src="${embedUrl}" width="100%" height="100%" frameborder="0" allowfullscreen allow="autoplay"></iframe>`;
    } 
    // תמיכה ב-Rumble
    else if (link.startsWith('v') && !link.includes('http')) {
        const rumbleDivId = "rumble_" + link;
        container.innerHTML = `<div id="${rumbleDivId}"></div>`;
        !function(r,u,m,b,l,e){r._Rumble=b,r[b]||(r[b]=function(){(r[b]._=r[b]._||[]).push(arguments);if(r[b]._.length==1){l=u.createElement(m),e=u.getElementsByTagName(m)[0],l.async=1,l.src="https://rumble.com/embedJS/u4oqpwm"+(arguments[1].video?'.'+arguments[1].video:'')+"/?url="+encodeURIComponent(location.href)+"&args="+encodeURIComponent(JSON.stringify([].slice.apply(arguments))),e.parentNode.insertBefore(l,e)}})}(window, document, "script", "Rumble");
        window.Rumble("play", {"video": link, "div": rumbleDivId});
    }
    // תמיכה ב-Google Drive
    else if (link.includes('drive.google.com')) {
        embedUrl = link.replace('/view', '/preview');
        container.innerHTML = `<iframe src="${embedUrl}" width="100%" height="100%" frameborder="0" allowfullscreen allow="autoplay"></iframe>`;
    }
    // קישור רגיל אחר
    else {
        container.innerHTML = `<iframe src="${link}" width="100%" height="100%" frameborder="0" allowfullscreen allow="autoplay"></iframe>`;
    }
    
    document.getElementById('videoModal').style.display = 'flex';
}

function closePage() { document.getElementById('moviePage').style.display = 'none'; }
function closePlayer() { 
    document.getElementById('videoModal').style.display = 'none'; 
    document.getElementById('playerContainer').innerHTML = ''; 
}

document.getElementById('mainSearch').addEventListener('input', (e) => {
    if(e.target.value === 'ZOVEX_ADMIN_2026') window.location.href = 'admin/index.html';
});
