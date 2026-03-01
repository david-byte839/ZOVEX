window.onload = renderLists;

function renderLists() {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    
    // רשימת בקרוב
    const soonList = document.getElementById('soonListContainer');
    const soonItems = db.filter(m => m.status === 'soon');
    soonList.innerHTML = soonItems.map(m => `
        <div class="movie-item">
            <span>🔵 ${m.name}</span>
            <button class="del-btn" onclick="deleteItem('${m.id}')">מחק</button>
        </div>`).join('');

    // רשימה ראשית
    const mainList = document.getElementById('mainListContainer');
    const mainItems = db.filter(m => m.status === 'active');
    mainList.innerHTML = mainItems.map(m => `
        <div class="movie-item">
            <span>🎥 ${m.name}</span>
            <button class="del-btn" onclick="deleteItem('${m.id}')">מחק</button>
        </div>`).join('');
}

function addContent(type) {
    let movie = {};
    
    if(type === 'soon') {
        movie = {
            id: Date.now().toString(),
            name: document.getElementById('soonName').value,
            poster: document.getElementById('soonPoster').value,
            status: 'soon'
        };
        if(!movie.name || !movie.poster) return alert("מלא שם ופוסטר לבקרוב");
        document.getElementById('soonName').value = '';
        document.getElementById('soonPoster').value = '';
    } else {
        movie = {
            id: Date.now().toString(),
            name: document.getElementById('vName').value,
            link: document.getElementById('vLink').value,
            description: document.getElementById('vDesc').value,
            poster: document.getElementById('vPoster').value,
            status: 'active'
        };
        if(!movie.name || !movie.poster) return alert("מלא שם ופוסטר לסרט הראשי");
        document.getElementById('vName').value = '';
        document.getElementById('vLink').value = '';
        document.getElementById('vDesc').value = '';
        document.getElementById('vPoster').value = '';
    }

    let db = JSON.parse(localStorage.getItem('zv_db')) || [];
    db.push(movie);
    localStorage.setItem('zv_db', JSON.stringify(db));
    renderLists();
}

function deleteItem(id) {
    if(!confirm("למחוק?")) return;
    let db = JSON.parse(localStorage.getItem('zv_db')) || [];
    localStorage.setItem('zv_db', JSON.stringify(db.filter(m => m.id !== id)));
    renderLists();
}
