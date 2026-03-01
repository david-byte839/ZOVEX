let currentMovie = null;

window.onload = () => {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    renderGrid(db);
};

// פונקציית הרינדור המתוקנת
function renderGrid(data) {
    const grid = document.getElementById('movieGrid');
    if(!grid) return;
    
    if(data.length === 0) {
        grid.innerHTML = '<p style="text-align:center; width:100%; padding:20px;">עדיין אין סרטים באתר. היכנס לניהול כדי להוסיף.</p>';
        return;
    }

    grid.innerHTML = data.map(m => `
        <div class="card" onclick="showDescription('${m.id}')">
            <img src="${m.poster}" onerror="this.src='https://via.placeholder.com/200x300?text=No+Image'">
            <div class="card-info">${m.name}</div>
        </div>`).join('');
}

function showDescription(id) {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    // המרה למספר ליתר ביטחון
    currentMovie = db.find(m => m.id == id);
    
    if(!currentMovie) return;

    document.getElementById('pageImg').src = currentMovie.poster;
    document.getElementById('pageTitle').innerText = currentMovie.name;
    document.getElementById('pageDesc').innerText = currentMovie.description || "אין תיאור זמין לסרט זה.";
    document.getElementById('moviePage').style.display = 'block';
}

function closePage() { 
    document.getElementById('moviePage').style.display = 'none'; 
}

function openPlayer() {
    if(!currentMovie) return;
    
    let videoHtml = '';
    const link = currentMovie.link;
    
    if(link.includes('drive.google.com')) {
        let embed = link.replace('/view', '/preview').split('?')[0];
        videoHtml = `<iframe src="${embed}" width="100%" height="100%" frameborder="0" allowfullscreen></iframe>`;
    } 
    else if(link.includes('<iframe')) {
        videoHtml = link.replace(/width="[^"]+"/, 'width="100%"').replace(/height="[^"]+"/, 'height="100%"');
    } 
    else {
        videoHtml = `<video src="${link}" controls width="100%" height="100%"></video>`;
    }
    
    document.getElementById('playerContainer').innerHTML = videoHtml;
    document.getElementById('videoModal').style.display = 'flex';
}

function closePlayer() {
    document.getElementById('videoModal').style.display = 'none';
    document.getElementById('playerContainer').innerHTML = ''; 
}

// מערכת הגנה מעודכנת - סיסמה: Zvx@Master99
document.getElementById('mainSearch').addEventListener('input', (e) => {
    if(e.target.value === 'ZOVEX_ADMIN_2026') {
        setTimeout(() => {
            let pass = prompt("הזן סיסמת מנהל:");
            if(pass === 'Zvx@Master99') { // הוסר סימן הקריאה
                window.location.href = 'admin/index.html';
            } else {
                alert("סיסמה שגויה!");
                e.target.value = '';
            }
        }, 100);
    }
});

window.filterCat = (cat) => {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const filtered = cat === 'all' ? db : db.filter(m => m.category === cat);
    renderGrid(filtered);
};
