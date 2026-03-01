let currentFilter = null;

function render(filter = null) {
    currentFilter = filter;
    const row = document.getElementById('contentRow');
    const catBar = document.getElementById('categoriesBar');
    row.innerHTML = '';
    
    // סרגל קטגוריות
    catBar.innerHTML = `<button class="cat-btn ${!filter?'active':''}" onclick="render(null)">🌟 הכל</button>`;
    CATS.forEach(c => {
        catBar.innerHTML += `<button class="cat-btn ${filter===c?'active':''}" onclick="render('${c}')">${c}</button>`;
    });

    // כרטיסיות תוכן
    const filtered = DB.filter(i => !filter || i.category === filter);
    if(filtered.length === 0) row.innerHTML = '<p style="padding:20px; color:#888;">אין תוכן בקטגוריה זו עדיין...</p>';
    
    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `<img src="${item.poster}"><div class="card-title">${item.name}</div>`;
        card.onclick = () => openPlayer(item);
        row.appendChild(card);
    });
}

function getEmbedUrl(input) {
    if (input.includes('<iframe')) return input;
    // זיהוי Google Drive
    if (input.includes('drive.google.com')) {
        return `<iframe src="${input.replace('/view', '/preview')}" frameborder="0" allowfullscreen></iframe>`;
    }
    // לינק רגיל הופך ל-iframe
    return `<iframe src="${input}" frameborder="0" allowfullscreen></iframe>`;
}

function openPlayer(item) {
    const vArea = document.getElementById('videoContainer');
    document.getElementById('displayTitle').innerText = item.name;
    document.getElementById('displayDesc').innerText = item.desc;
    document.getElementById('displayPoster').src = item.poster;
    const epList = document.getElementById('episodesList');
    epList.innerHTML = '';

    if (item.type === 'movie') {
        vArea.innerHTML = getEmbedUrl(item.data);
        epList.style.display = 'none';
    } else {
        vArea.innerHTML = `<div style="height:100%; display:flex; align-items:center; justify-content:center; color:#fff; font-weight:bold;">בחר פרק מהרשימה</div>`;
        epList.style.display = 'flex';
        item.data.split('\n').forEach((line, index) => {
            if(!line.includes('|')) return;
            const [n, url] = line.split('|');
            const div = document.createElement('div');
            div.className = 'episode-row';
            div.innerHTML = `<span class="ep-icon">▶</span><span class="ep-name">${n}</span>`;
            div.onclick = () => {
                vArea.innerHTML = getEmbedUrl(url);
                document.getElementById('playerOverlay').scrollTo({top: 0, behavior: 'smooth'});
            };
            epList.appendChild(div);
        });
    }
    document.getElementById('playerOverlay').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closePlayer() { 
    document.getElementById('playerOverlay').style.display = 'none'; 
    document.getElementById('videoContainer').innerHTML = ''; 
    document.body.style.overflow = 'auto';
}

// קוד סודי לפתיחת אדמין בחיפוש
document.getElementById('searchBar').addEventListener('input', (e) => {
    if(e.target.value === 'ADMIN123') {
        e.target.value = '';
        document.getElementById('adminOverlay').style.display = 'flex';
        updateAdminCats();
    }
    // חיפוש רגיל
    const term = e.target.value.toLowerCase();
    if(term.length > 0) {
        const filtered = DB.filter(i => i.name.toLowerCase().includes(term));
        renderSearch(filtered);
    } else {
        render(currentFilter);
    }
});

function renderSearch(data) {
    const row = document.getElementById('contentRow');
    row.innerHTML = '';
    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `<img src="${item.poster}"><div class="card-title">${item.name}</div>`;
        card.onclick = () => openPlayer(item);
        row.appendChild(card);
    });
}

window.onload = () => render();
