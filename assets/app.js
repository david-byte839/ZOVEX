function render() {
    const row = document.getElementById('contentRow');
    row.innerHTML = '';
    DB.forEach(item => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `<img src="${item.poster}"><div class="card-title">${item.name}</div>`;
        card.onclick = () => openPlayer(item);
        row.appendChild(card);
    });
}

function openPlayer(item) {
    const vArea = document.getElementById('videoContainer');
    const epList = document.getElementById('episodesList');
    document.getElementById('displayTitle').innerText = item.name;
    document.getElementById('displayDesc').innerText = item.desc;
    document.getElementById('displayPoster').src = item.poster;
    epList.innerHTML = '';

    if (item.type === 'movie') {
        vArea.innerHTML = `<iframe src="${item.data}" allowfullscreen></iframe>`;
        epList.style.display = 'none';
    } else {
        vArea.innerHTML = `<div style="height:100%; display:flex; align-items:center; justify-content:center; color:#fff;">בחר פרק</div>`;
        epList.style.display = 'flex';
        item.data.split('\n').forEach((line, index) => {
            const [n, url] = line.split('|');
            const div = document.createElement('div');
            div.className = 'episode-row';
            div.innerHTML = `<span class="ep-icon">▶</span><span class="ep-name">${n}</span><span class="ep-num">${index+1}</span>`;
            div.onclick = () => vArea.innerHTML = `<iframe src="${url}" allowfullscreen></iframe>`;
            epList.appendChild(div);
        });
    }
    document.getElementById('playerOverlay').style.display = 'block';
}

function closePlayer() { document.getElementById('playerOverlay').style.display = 'none'; document.getElementById('videoContainer').innerHTML = ''; }

document.getElementById('searchBar').addEventListener('input', (e) => {
    if(e.target.value === 'ADMIN123') document.getElementById('adminOverlay').style.display = 'flex';
    // כאן אפשר להוסיף לוגיקת חיפוש רגילה
});

window.onload = render;
