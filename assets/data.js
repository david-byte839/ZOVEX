// ניהול מסד הנתונים המקומי
let DB = JSON.parse(localStorage.getItem('zovex_db')) || [];
let CATS = JSON.parse(localStorage.getItem('zovex_cats')) || ["סרטים", "סדרות", "כללי"];

function saveAll() {
    localStorage.setItem('zovex_db', JSON.stringify(DB));
    localStorage.setItem('zovex_cats', JSON.stringify(CATS));
}
