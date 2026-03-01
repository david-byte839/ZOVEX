// טעינת רשימת הסרטים מהזיכרון המקומי או יצירת רשימה ריקה אם אין נתונים
let DB = JSON.parse(localStorage.getItem('zovex_db')) || [];

// טעינת הקטגוריות או יצירת קטגוריות ברירת מחדל
let CATS = JSON.parse(localStorage.getItem('zovex_cats')) || ["כללי", "סרטים", "סדרות", "פעולה"];

/**
 * פונקציה לשמירת כל השינויים שבוצעו (הוספה או מחיקה) בחזרה לזיכרון הדפדפן
 */
function saveAll() {
    localStorage.setItem('zovex_db', JSON.stringify(DB));
    localStorage.setItem('zovex_cats', JSON.stringify(CATS));
}

/**
 * פונקציה למחיקת סרט לפי ה-ID שלו
 * @param {number} id - המזהה הייחודי של הסרט
 */
function deleteItem(id) {
    DB = DB.filter(item => item.id !== id);
    saveAll();
    // אם הפונקציה נקראת מתוך דף הניהול, היא תרענן את התצוגה
    if (typeof updateItemsList === 'function') {
        updateItemsList();
    }
}
