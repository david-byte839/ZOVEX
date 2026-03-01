function renderAll() {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    
    // רשימת סרטים
    document.getElementById('list-movies').innerHTML = db.filter(m => m.type === 'movie').map(m => `
        <div class="movie-item"><span>🎥 ${m.name}</span><button class="del-btn" onclick="deleteItem('${m.id}')">מחיקה</button></div>
    `).join('');

    // רשימת סדרות
    document.getElementById('list-series').innerHTML = db.filter(m => m.type === 'series').map(m => `
        <div class="movie-item"><span>📺 ${m.name}</span><button class="del-btn" onclick="deleteItem('${m.id}')">מחיקה</button></div>
    `).join('');

    // רשימת בקרוב
    document.getElementById('list-soon').innerHTML = db.filter(m => m.type === 'soon').map(m => `
        <div class="movie-item"><span>⏳ ${m.name}</span><button class="del-btn" onclick="deleteItem('${m.id}')">מחיקה</button></div>
    `).join('');
}

function addItem(type) {
    let newItem = { id: Date.now().toString(), type: type };
    let db = JSON.parse(localStorage.getItem('zv_db')) || [];

    if(type === 'movie') {
        newItem.name = document.getElementById('mName').value;
        newItem.link = document.getElementById('mLink').value;
        newItem.poster = document.getElementById('mPoster').value;
        newItem.collection = document.getElementById('mCollection').value;
        newItem.description = document.getElementById('mDesc').value;
    } else if(type === 'series') {
        newItem.name = document.getElementById('sName').value;
        newItem.poster = document.getElementById('sPoster').value;
    } else if(type === 'soon') {
        newItem.name = document.getElementById('soonName').value;
        newItem.poster = document.getElementById('soonPoster').value;
    }

    if(!newItem.name || !newItem.poster) return alert("חובה למלא שם וקישור לפוסטר");
    
    db.push(newItem);
    localStorage.setItem('zv_db', JSON.stringify(db));
    renderAll();

    // ניקוי שדות
    document.querySelectorAll('input, textarea').forEach(i => {
        if(i.id !== 'passInput') i.value = '';
    });
}

function deleteItem(id) {
    if(!confirm("האם אתה בטוח שברצונך למחוק?")) return;
    let db = JSON.parse(localStorage.getItem('zv_db')) || [];
    localStorage.setItem('zv_db', JSON.stringify(db.filter(m => m.id !== id)));
    renderAll();
}
