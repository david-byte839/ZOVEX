window.onload = () => {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    renderSoon(db);
    renderGrid(db.filter(m => m.status !== 'soon'));
};

function renderSoon(db) {
    const soon = db.filter(m => m.status === 'soon');
    document.getElementById('soonList').innerHTML = soon.map(m => `
        <div class="soon-item">
            <img src="${m.poster}">
            <span>${m.name}</span>
        </div>`).join('');
}

window.filterCat = (cat) => {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const filtered = cat === 'all' ? db.filter(m => m.status !== 'soon') : db.filter(m => m.category === cat && m.status !== 'soon');
    renderGrid(filtered);
};

function renderGrid(data) {
    const grid = document.getElementById('movieGrid');
    grid.innerHTML = data.map(m => `
        <div class="card" onclick="alert('מפעיל נגן...')">
            <img src="${m.poster}">
            <div class="card-info">${m.name} ${m.type === 'series' ? `<br><small>עונה ${m.season} פרק ${m.episode}</small>` : ''}</div>
        </div>`).join('');
}

document.getElementById('mainSearch').addEventListener('input', (e) => {
    if (e.target.value === '1995') window.location.href = 'admin/index.html';
});
