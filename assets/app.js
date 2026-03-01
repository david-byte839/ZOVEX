window.onload = () => {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    renderSoon(db);
    renderGrid(db.filter(m => m.status !== 'soon'));
};

function renderGrid(data) {
    const grid = document.getElementById('movieGrid');
    grid.innerHTML = data.map(m => `
        <div class="card" onclick="openPlayer('${m.id}')">
            <img src="${m.poster}">
            <div class="card-info">${m.name}</div>
        </div>`).join('');
}

function openPlayer(id) {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const item = db.find(m => m.id == id);
    if(!item) return;

    let videoHtml = '';
    const link = item.link;

    // אם זה קוד הטמעה (iframe) - השתמש בו כמו שהוא
    if(link.includes('<iframe')) {
        videoHtml = link.replace(/width="\d+"/, 'width="100%"').replace(/height="\d+"/, 'height="400"');
    } 
    // אם זה גוגל דרייב - הפוך אותו אוטומטית להטמעה
    else if(link.includes('drive.google.com')) {
        let embedLink = link.replace('/view', '/preview').replace('?usp=sharing', '');
        videoHtml = `<iframe src="${embedLink}" width="100%" height="400" frameborder="0" allow="autoplay" allowfullscreen></iframe>`;
    }
    // אם זה יוטיוב
    else if(link.includes('youtube.com') || link.includes('youtu.be')) {
        let ytId = link.split('v=')[1] || link.split('/').pop();
        videoHtml = `<iframe src="https://www.youtube.com/embed/${ytId}" width="100%" height="400" frameborder="0" allowfullscreen></iframe>`;
    }
    // קישור ישיר רגיל
    else {
        videoHtml = `<video src="${link}" controls width="100%" height="400"></video>`;
    }

    document.getElementById('playerContainer').innerHTML = videoHtml;
    document.getElementById('playingTitle').innerText = item.name;
    document.getElementById('videoModal').style.display = 'flex';
}

function closePlayer() {
    document.getElementById('videoModal').style.display = 'none';
    document.getElementById('playerContainer').innerHTML = ''; // מפסיק את הווידאו בסגירה
}

// שאר הפונקציות (סינון וחיפוש)
function renderSoon(db) {
    const soon = db.filter(m => m.status === 'soon');
    document.getElementById('soonList').innerHTML = soon.map(m => `
        <div class="soon-item"><img src="${m.poster}"><span>${m.name}</span></div>`).join('');
}

window.filterCat = (cat) => {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    renderGrid(cat === 'all' ? db.filter(m => m.status !== 'soon') : db.filter(m => m.category === cat));
};

document.getElementById('mainSearch').addEventListener('input', (e) => {
    if (e.target.value === '1995') window.location.href = 'admin/index.html';
});
