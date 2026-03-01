window.onload = renderAdminList;
function renderAdminList() {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const list = document.getElementById('adminList');
    list.innerHTML = db.map(m => `
        <div class="movie-item">
            <span>${m.name} ${m.status==='soon'?'(בקרוב)':''}</span>
            <div>
                <button class="edit-btn" onclick="editMovie('${m.id}')">ערוך</button>
                <button class="del-btn" onclick="deleteMovie('${m.id}')">מחק</button>
            </div>
        </div>`).join('');
}
function saveContent() {
    const id = document.getElementById('editId').value || Date.now().toString();
    const movie = {
        id,
        name: document.getElementById('vName').value,
        link: document.getElementById('vLink').value,
        description: document.getElementById('vDesc').value,
        poster: document.getElementById('vPoster').value,
        status: document.getElementById('vSoon').checked ? 'soon' : 'active'
    };
    if(!movie.name || !movie.poster) return alert("מלא שם ופוסטר!");
    let db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const idx = db.findIndex(m => m.id === id);
    if(idx > -1) db[idx] = movie; else db.push(movie);
    localStorage.setItem('zv_db', JSON.stringify(db));
    resetForm();
    renderAdminList();
}
function editMovie(id) {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const m = db.find(x => x.id === id);
    document.getElementById('editId').value = m.id;
    document.getElementById('vName').value = m.name;
    document.getElementById('vLink').value = m.link;
    document.getElementById('vDesc').value = m.description;
    document.getElementById('vPoster').value = m.poster;
    document.getElementById('vSoon').checked = (m.status === 'soon');
    document.getElementById('submitBtn').innerText = "שמור שינויים";
    document.getElementById('cancelBtn').style.display = "block";
}
function deleteMovie(id) {
    if(!confirm("למחוק?")) return;
    let db = JSON.parse(localStorage.getItem('zv_db')) || [];
    localStorage.setItem('zv_db', JSON.stringify(db.filter(m => m.id !== id)));
    renderAdminList();
}
function resetForm() {
    document.getElementById('editId').value = '';
    document.querySelectorAll('input, textarea').forEach(i => i.value = '');
    document.getElementById('vSoon').checked = false;
    document.getElementById('submitBtn').innerText = "+ שמור ופרסם";
    document.getElementById('cancelBtn').style.display = "none";
}
