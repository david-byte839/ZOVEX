function renderAll() {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    
    // רשימת סרטים
    document.getElementById('list-movies').innerHTML = db.filter(m => m.type === 'movie').map(m => `
        <div class="movie-item"><span>🎥 ${m.name}</span><button class="del-btn" onclick="deleteItem('${m.id}')">מחק</button></div>
    `).join('');

    // רשימת סדרות (מציג שם סדרה + עונה ופרק)
    document.getElementById('list-series').innerHTML = db.filter(m => m.type === 'series').map(m => `
        <div class="movie-item">
            <span>📺 ${m.name} - ע' ${m.season} פ' ${m.episode}</span>
            <button class="del-btn" onclick="deleteItem('${m.id}')">מחק</button>
        </div>
    `).join('');

    // רשימת בקרוב
    document.getElementById('list-soon').innerHTML = db.filter(m => m.type === 'soon').map(m => `
        <div class="movie-item"><span>⏳ ${m.name}</span><button class="del-btn" onclick="deleteItem('${m.id}')">מחק</button></div>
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
        newItem.season = document.getElementById('sSeason').value || "1";
        newItem.episode = document.getElementById('sEpisode').value || "1";
        newItem.link = document.getElementById('sLink').value;
    } else if(type === 'soon') {
        newItem.name = document.getElementById('soonName').value;
        newItem.poster = document.getElementById('soonPoster').value;
    }

    if(!newItem.name || !newItem.poster) return alert("חובה למלא שם ופוסטר");
    
    db.push(newItem);
    localStorage.setItem('zv_db', JSON.stringify(db));
    renderAll();

    // ניקוי שדות (חוץ משם הסדרה והעונה כדי שיהיה קל להוסיף את הפרק הבא)
    if(type === 'series') {
        document.getElementById('sEpisode').value = '';
        document.getElementById('sLink').value = '';
    } else {
        document.querySelectorAll('input, textarea').forEach(i => { if(i.id !== 'passInput') i.value = '' });
    }
}

function deleteItem(id) {
    if(!confirm("למחוק?")) return;
    let db = JSON.parse(localStorage.getItem('zv_db')) || [];
    localStorage.setItem('zv_db', JSON.stringify(db.filter(m => m.id !== id)));
    renderAll();
}
