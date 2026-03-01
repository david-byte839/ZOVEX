window.onload = renderAdminList;

// פונקציה להצגת הרשימה עם כפתורי עריכה ומחיקה
function renderAdminList() {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const listDiv = document.getElementById('adminList');
    
    if(db.length === 0) {
        listDiv.innerHTML = "<p>אין סרטים באתר.</p>";
        return;
    }

    listDiv.innerHTML = db.map(m => `
        <div class="movie-item">
            <span style="font-weight:bold;">${m.name}</span>
            <div class="actions">
                <button class="edit-btn" onclick="editMovie('${m.id}')">ערוך</button>
                <button class="del-btn" onclick="deleteMovie('${m.id}')">מחק</button>
            </div>
        </div>
    `).join('');
}

// פונקציה ששואבת את הפרטים לטופס כדי לערוך אותם
function editMovie(id) {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const movie = db.find(m => m.id === id);
    
    if(!movie) return;

    // מילוי השדות בפרטים הקיימים
    document.getElementById('editId').value = movie.id;
    document.getElementById('vName').value = movie.name;
    document.getElementById('vLink').value = movie.link;
    document.getElementById('vDesc').value = movie.description || '';
    document.getElementById('vPoster').value = movie.poster;
    document.getElementById('vCategory').value = movie.category;

    // שינוי המראה של הכפתורים
    document.getElementById('formTitle').innerText = "עריכת סרט: " + movie.name;
    document.getElementById('submitBtn').innerText = "שמור שינויים";
    document.getElementById('cancelBtn').style.display = "block";
    
    window.scrollTo(0, 0); // קופץ לראש הדף כדי לראות את הטופס
}

function saveContent() {
    const editId = document.getElementById('editId').value;
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    
    const movieData = {
        id: editId || Date.now().toString(),
        name: document.getElementById('vName').value,
        link: document.getElementById('vLink').value,
        description: document.getElementById('vDesc').value,
        category: document.getElementById('vCategory').value,
        poster: document.getElementById('vPoster').value
    };

    if(!movieData.name || !movieData.link || !movieData.poster) {
        return alert("חובה למלא שם, קישור ופוסטר!");
    }

    if(editId) {
        // מצב עריכה: מוצאים את האינדקס של הסרט הקיים ומחליפים אותו
        const index = db.findIndex(m => m.id === editId);
        db[index] = movieData;
        alert("השינויים נשמרו בהצלחה!");
    } else {
        // מצב הוספה רגיל
        db.push(movieData);
        alert("סרט חדש נוסף לאתר!");
    }

    localStorage.setItem('zv_db', JSON.stringify(db));
    resetForm();
    renderAdminList();
}

// איפוס הטופס למצב הוספה רגיל
function resetForm() {
    document.getElementById('editId').value = '';
    document.getElementById('vName').value = '';
    document.getElementById('vLink').value = '';
    document.getElementById('vDesc').value = '';
    document.getElementById('vPoster').value = '';
    document.getElementById('formTitle').innerText = "הוספת סרט חדש";
    document.getElementById('submitBtn').innerText = "+ פרסם באתר";
    document.getElementById('cancelBtn').style.display = "none";
}

function deleteMovie(id) {
    if(!confirm("למחוק את הסרט לצמיתות?")) return;
    let db = JSON.parse(localStorage.getItem('zv_db')) || [];
    db = db.filter(m => m.id !== id);
    localStorage.setItem('zv_db', JSON.stringify(db));
    renderAdminList();
}
