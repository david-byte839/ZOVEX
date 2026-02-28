// ═══════════════════════════════
// ZOVEX – קובץ הנתונים
// כאן נשמרים כל הסרטים והסדרות
// ═══════════════════════════════

// נגנים מוכנים – אל תשנה!
const PLAYERS = {
    drive:   (id) => `https://drive.google.com/file/d/${id}/preview`,
    youtube: (id) => `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`,
    vimeo:   (id) => `https://player.vimeo.com/video/${id}`,
    rumble:  (id) => `https://rumble.com/embed/${id}/`,
    // תוסיף כאן נגנים נוספים בעתיד
};

// סרטים – הפאנל מוסיף לכאן אוטומטית
let MOVIES = JSON.parse(localStorage.getItem('zovex_movies') || '[]');

// סדרות – הפאנל מוסיף לכאן אוטומטית
let SERIES = JSON.parse(localStorage.getItem('zovex_series') || '[]');

// הדלפות – הפאנל מוסיף לכאן אוטומטית
let LEAKS = JSON.parse(localStorage.getItem('zovex_leaks') || '[]');

// שמירה
function saveData() {
    localStorage.setItem('zovex_movies', JSON.stringify(MOVIES));
    localStorage.setItem('zovex_series', JSON.stringify(SERIES));
    localStorage.setItem('zovex_leaks', JSON.stringify(LEAKS));
}
