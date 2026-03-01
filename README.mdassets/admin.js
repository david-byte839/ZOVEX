// ═══════════════════════════════
// ZOVEX – admin.js
// פאנל ניהול סודי
// ═══════════════════════════════

function switchTab(tab) {
    ['movie','series','leak'].forEach(t => {
        document.getElementById('tab-' + t).style.display = t === tab ? 'block' : 'none';
    });
    document.querySelectorAll('.admin-tab').forEach((btn, i) => {
        btn.classList.toggle('active', ['movie','series','leak'][i] === tab);
    });
}

function addMovie() {
    const name   = document.getElementById('m-name').value.trim();
    const year   = document.getElementById('m-year').value.trim();
    const player = document.getElementById('m-player').value;
    const id     = document.getElementById('m-id').value.trim();
    const poster = document.getElementById('m-poster').value.trim();
    const series = document.getElementById('m-series').value.trim();

    if (!name || !id) return alert('חובה: שם + ID');

    const movie = {
        id: Date.now(),
        name, year, player, videoId: id, poster, seriesGroup: series
    };

    MOVIES.push(movie);
    saveData();
    renderAll();

    // נקה שדות
    ['m-name','m-year','m-id','m-poster','m-series'].forEach(f => document.getElementById(f).value = '');
    alert('✅ הסרט נוסף!');
}

function addSeries() {
    const name    = document.getElementById('s-name').value.trim();
    const seasons = parseInt(document.getElementById('s-seasons').value) || 1;
    const poster  = document.getElementById('s-poster').value.trim();

    if (!name) return alert('חובה: שם סדרה');

    const series = {
        id: Date.now(),
        name, poster,
        seasons: Array.from({length: seasons}, (_, i) => ({
            season: i + 1,
            episodes: []
        }))
    };

    SERIES.push(series);
    saveData();
    renderAll();

    ['s-name','s-seasons','s-poster'].forEach(f => document.getElementById(f).value = '');
    alert('✅ הסדרה נוספה! עכשיו תוסיף פרקים מהפאנל');
}

function addLeak() {
    const name   = document.getElementById('l-name').value.trim();
    const poster = document.getElementById('l-poster').value.trim();

    if (!name) return alert('חובה: שם');

    LEAKS.push({ id: Date.now(), name, poster });
    saveData();
    renderAll();

    ['l-name','l-poster'].forEach(f => document.getElementById(f).value = '');
    alert('✅ ההדלפה נוספה!');
}
