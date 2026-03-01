function saveContent() {
    const vName = document.getElementById('vName').value;
    const vLink = document.getElementById('vLink').value;
    const vDesc = document.getElementById('vDesc').value;
    const vCat = document.getElementById('vCategory').value;
    const vPost = document.getElementById('vPoster').value;

    if(!vName || !vLink || !vPost) {
        return alert("חובה למלא שם, קישור לסרט וקישור לתמונה!");
    }

    const data = {
        id: Date.now().toString(), // שמירה כמחרוזת למניעת בעיות השוואה
        name: vName,
        link: vLink,
        description: vDesc,
        category: vCat,
        poster: vPost
    };
    
    let db = JSON.parse(localStorage.getItem('zv_db')) || [];
    db.push(data);
    localStorage.setItem('zv_db', JSON.stringify(db));
    
    alert("הסרט '" + vName + "' נוסף בהצלחה!");
    window.location.href = "../index.html";
}
