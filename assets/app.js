let currentFilter = 'הכל';

function render() {
    const row = document.getElementById('contentRow');
    const catBar = document.getElementById('categoriesBar');
    
    // רענון קטגוריות - מציג רק אם יש
    catBar.innerHTML = CATS.length > 0 ? `<button class="cat-btn ${currentFilter==='הכל'?'active':''}" onclick="setFilter('הכל')">הכל</button>` : '';
    CATS.forEach(c => {
        catBar.innerHTML += `<button class="cat-btn ${currentFilter===c?'active':''}" onclick="setFilter('${c}')">${c}</button>`;
    });

    row.innerHTML = '';
    const filtered = DB.filter(i => currentFilter === 'הכל' || i.category === currentFilter);
    
    if(filtered.length === 0) {
        row.innerHTML = '<p style="grid-column:1/-1; text-align:center; color:#999; margin-top:50px;">אין תוכן להצגה. היכנס לניהול (ADMIN) כדי להוסיף.</p>';
    }

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `<img src="${item.poster}"><div class="card-title">${item.name}</div>`;
        card.onclick = () => openPlayer(item);
        row.appendChild(card);
    });
}

function setFilter(c) { currentFilter = c; render(); }

function openPlayer(item) {
    document.getElementById('displayTitle').innerText = item.name;
    const vArea = document.getElementById('videoContainer');
    const epList = document.getElementById('episodesList');
    epList.innerHTML = '';

    if (item.type === 'movie') {
        vArea.innerHTML = `<iframe src="${formatUrl(item.data)}" allowfullscreen></iframe>`;
    } else {
        vArea.innerHTML = `<div style="height:100%; display:flex; align-items:center; justify-content:center; color:#fff; background:#000;">בחר פרק</div>`;
        item.data.split('\n').forEach(line => {
            if(!line.includes('|')) return;
            const [n, url] = line.split('|');
            const div = document.createElement('div');
            div.style = "padding:15px; border-bottom:1px solid #eee; cursor:pointer;";
            div.innerHTML = `▶ ${n}`;
            div.onclick = () => vArea.innerHTML = `<iframe src="${formatUrl(url)}" allowfullscreen></iframe>`;
            epList.appendChild(div);
        });
    }
    document.getElementById('playerOverlay').style.display = 'block';
}

function formatUrl(url) {
    return url.includes('drive.google.com') ? url.replace('/view', '/preview') : url;
}

function closePlayer() { 
    document.getElementById('playerOverlay').style.display = 'none'; 
    document.getElementById('videoContainer').innerHTML = ''; 
}

document.getElementById('searchBar').addEventListener('input', (e) => {
    if(e.target.value.toUpperCase() === 'ADMIN') {
        e.target.value = '';
        document.getElementById('adminOverlay').style.display = 'flex';
        updateAdminUI();
    }
});

window.onload = render;
