let currentContent = null;
window.onload = () => { refreshSite(); };

function refreshSite() {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const grid = document.getElementById('movieGrid');
    if(!grid) return;

    // בקרוב
    const soonMovies = db.filter(m => m.type === 'soon');
    const soonSection = document.getElementById('soonSection');
    if(soonSection) {
        if(soonMovies.length > 0) {
            soonSection.style.display = 'block';
            document.getElementById('soonList').innerHTML = soonMovies.map(m => `<div class="soon-card"><img src="${m.poster}"></div>`).join('');
        } else { soonSection.style.display = 'none'; }
    }

    const mainContent = db.filter(m => m.type === 'movie' || m.type === 'series');
    const uniqueContent = [];
    const map = new Map();
    mainContent.forEach(item => {
        if (!map.has(item.name)) { map.set(item.name, true); uniqueContent.push(item); }
    });

    grid.innerHTML = uniqueContent.map(m => `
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
    const oldControls = document.getElementById('seriesControls');
    if(oldControls) oldControls.remove();
    const oldBtn = detailsDiv.querySelector('.play-btn');
    if(oldBtn) oldBtn.remove();

    if (currentContent.type === 'series') {
        const seasons = [...new Set(items.map(i => i.season))].sort((a,b) => a-b);
        detailsDiv.insertAdjacentHTML('beforeend', `
            <div id="seriesControls">
                <p style="font-weight:bold; margin: 15px 0 5px 0;">בחר עונה:</p>
                <select id="seasonSelect" onchange="loadEpisodes('${name}')" style="width:100%; padding:12px; border-radius:15px; border:1px solid #ddd; background:white; font-family:'Heebo';">
                    ${seasons.map(s => `<option value="${s}">עונה ${s}</option>`).join('')}
                </select>
                <div id="episodesList"></div>
            </div>`);
        loadEpisodes(name);
    } else {
        detailsDiv.insertAdjacentHTML('beforeend', `<button class="play-btn" onclick="playVideo('${currentContent.link}')">▶ צפייה ישירה</button>`);
    }
    document.getElementById('moviePage').style.display = 'block';
}

function loadEpisodes(name) {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const selectedSeason = document.getElementById('seasonSelect').value;
    const episodes = db.filter(m => m.name === name && m.season === selectedSeason).sort((a,b) => a.episode - b.episode);
    
    document.getElementById('episodesList').innerHTML = episodes.map(e => `
        <div class="episode-row" onclick="playVideo('${e.link}')">
            <span class="episode-play-icon">▶</span>
            <span class="episode-number">פרק ${e.episode}:</span>
            <span class="episode-name">${e.name}</span>
        </div>
    `).join('');
}

function playVideo(link) {
    const container = document.getElementById('playerContainer');
    let url = link;
    if (link.includes('drive.google.com')) url = link.replace('/view', '/preview');
    if (link.includes('dailymotion.com')) url = `https://www.dailymotion.com/embed/video/${link.split('/').pop()}?autoplay=1`;
    
    if (link.startsWith('v') && !link.includes('http')) {
        const rid = "rumble_" + link;
        container.innerHTML = `<div id="${rid}"></div>`;
        !function(r,u,m,b,l,e){r._Rumble=b,r[b]||(r[b]=function(){(r[b]._=r[b]._||[]).push(arguments);if(r[b]._.length==1){l=u.createElement(m),e=u.getElementsByTagName(m)[0],l.async=1,l.src="https://rumble.com/embedJS/u4oqpwm"+(arguments[1].video?'.'+arguments[1].video:'')+"/?url="+encodeURIComponent(location.href)+"&args="+encodeURIComponent(JSON.stringify([].slice.apply(arguments))),e.parentNode.insertBefore(l,e)}})}(window, document, "script", "Rumble");
        window.Rumble("play", {"video": link, "div": rid});
    } else {
        container.innerHTML = `<iframe src="${url}" width="100%" height="100%" frameborder="0" allowfullscreen allow="autoplay"></iframe>`;
    }
    document.getElementById('videoModal').style.display = 'flex';
}

function closePage() { document.getElementById('moviePage').style.display = 'none'; }
function closePlayer() { document.getElementById('videoModal').style.display = 'none'; document.getElementById('playerContainer').innerHTML = ''; }
