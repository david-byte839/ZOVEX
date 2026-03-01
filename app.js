window.onload = () => { refreshSite(); initSearch(); };

// פונקציית החיפוש
function initSearch() {
    document.getElementById('mainSearch').addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        refreshSite(term);
    });
}

function refreshSite(filterTerm = "") {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const grid = document.getElementById('movieGrid');
    
    // סינון וייחודיות
    let filtered = db.filter(m => (m.type === 'movie' || m.type === 'series'));
    
    if (filterTerm) {
        filtered = filtered.filter(m => m.name.toLowerCase().includes(filterTerm));
    }

    const unique = [];
    const map = new Map();
    filtered.forEach(item => {
        if (!map.has(item.name)) { map.set(item.name, true); unique.push(item); }
    });

    if (unique.length === 0) {
        grid.innerHTML = `<p style="text-align:center; padding:50px; width:100%; grid-column: 1/-1;">${filterTerm ? 'לא נמצאו תוצאות' : 'המחסן ריק.. תתחילו להעלות!'}</p>`;
        return;
    }

    grid.innerHTML = unique.map(m => `
        <div class="card" onclick='openDetails(${JSON.stringify(m.name)})'>
            <img src="${m.poster}" onerror="this.src='https://via.placeholder.com/150x220?text=No+Image'">
            <div class="card-info">${m.name}</div>
