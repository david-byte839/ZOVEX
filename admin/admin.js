function saveContent() {
    const data = {
        id: Date.now(),
        name: document.getElementById('vName').value,
        link: document.getElementById('vLink').value,
        description: document.getElementById('vDesc').value,
        category: document.getElementById('vCategory').value,
        poster: document.getElementById('vPoster').value
    };

    // בדיקה ששום שדה קריטי לא חסר
    if(!data.name || !data.link || !data.poster) {
        return alert("שגיאה: חובה למלא שם, קישור לסרט וקישור לתמונה!");
    }
    
    // משיכת הנתונים הקיימים או יצירת מאגר חדש
    let db = JSON.parse(localStorage.getItem('zv_db')) || [];
    
    // הוספת הסרט החדש למאגר
    db.push(data);
    
    // שמירה בדפדפן
    localStorage.setItem('zv_db', JSON.stringify(db));
    
    alert("הסרט נוסף בהצלחה לאתר!");
    
    // חזרה לדף הבית כדי לראות את התוצאה
    window.location.href = "../index.html";
}
