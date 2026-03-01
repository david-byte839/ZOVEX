// ניהול נתונים אוטומטי
if (!localStorage.getItem('zv_db')) {
    localStorage.setItem('zv_db', JSON.stringify([]));
}
if (!localStorage.getItem('zv_soon')) {
    localStorage.setItem('zv_soon', JSON.stringify([]));
}
