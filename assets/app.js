let currentMovie = null;

window.onload = () => {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    renderGrid(db);
};

window.filterCat = (cat) => {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    renderGrid(cat === 'all' ? db : db.filter(m => m.category === cat));
};

function renderGrid(data) {
    const grid = document.getElementById('movieGrid');
    if(!grid) return;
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
    document.getElementById('pageDesc').innerText = currentMovie.description || "אין תיאור זמין לסרט זה.";
    document.getElementById('moviePage').style.display = 'block';
}

function closePage() { 
    document.getElementById('moviePage').style.display = 'none'; 
}

function openPlayer() {
    let videoHtml = '';
    const link = currentMovie.link;
    
    // זיהוי והמרה של גוגל דרייב
    if(link.includes('drive.google.com')) {
        let embed = link.replace('/view', '/preview').split('?')[0];
        videoHtml = `<iframe src="${embed}" width="100%" height="100%" frameborder="0" allowfullscreen></iframe>`;
    } 
    // זיהוי קוד הטמעה
    else if(link.includes('<iframe')) {
        videoHtml = link.replace(/width="[^"]+"/, 'width="100%"').replace(/height="[^"]+"/, 'height="100%"');
    } 
    // קישור וידאו רגיל
    else {
        videoHtml = `<video src="${link}" controls width="100%" height="100%"></video>`;
    }
    
    document.getElementById('playerContainer').innerHTML = videoHtml;
    document.getElementById('videoModal').style.display = 'flex';
}

function closePlayer() {
    document.getElementById('videoModal').style.display = 'none';
    document.getElementById('playerContainer').innerHTML = ''; // עוצר את הסרט
}

// === מערכת הגנה כפולה לניהול ===
document.getElementById('mainSearch').addEventListener('input', (e) => {
    if(e.target.value === 'ZOVEX_ADMIN_2026') {
        setTimeout(() => {
            let pass = prompt("הזן סיסמת מנהל:");
            if(pass === 'Zvx@Master99!') {
                window.location.href = 'admin/index.html';
            } else {
                alert("סיסמה שגויה! הגישה נדחתה.");
                e.target.value = '';
            }
        }, 100);
    }
});
