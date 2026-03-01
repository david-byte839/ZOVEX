// ═══════════════════════════════
// ZOVEX – admin.js משופר
// פאנל ניהול עם הגנה כפולה
// ═══════════════════════════════

// הגנה כפולה - סיסמה + PIN
let isAdminVerified = false;

function verifyAdminAccess() {
    const pin = prompt('🔐 הזן קוד PIN (4 ספרות):');
    if (pin === '1234') { // שנה את הקוד לפי הצורך!
        isAdminVerified = true;
        document.getElementById('adminOverlay').style.display = 'flex';
        loadAdminData();
    } else {
        alert('❌ קוד שגוי!');
    }
}

// מעבר בין טאבים - תיקון!
function switchTab(tab) {
    // הסתר את כל הטאבים
    document.getElementById('tab-movie').style.display = 'none';
    document.getElementById('tab-series').style.display = 'none';
    document.getElementById('tab-leak').style.display = 'none';
    document.getElementById('tab-manage').style.display = 'none';
    
    // הצג את הטאב הנבחר
    document.getElementById('tab-' + tab).style.display = 'block';
    
    // עדכן את הכפתורים
    document.querySelectorAll('.admin-tab').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // הוסף active לכפתור שנלחץ
    if (window.event && window.event.target) {
        window.event.target.classList.add('active');
    }
    
    // אם עברנו לטאב ניהול, טען את הנתונים
    if (tab === 'manage') {
        loadAdminData();
    }
}

// הוספת סרט
function addMovie() {
    const name   = document.getElementById('m-name').value.trim();
    const year   = document.getElementById('m-year').value.trim();
    const player = document.getElementById('m-player').value;
    const id     = document.getElementById('m-id').value.trim();
    const poster = document.getElementById('m-poster').value.trim();
    const series = document.getElementById('m-series').value.trim();

    if (!name || !id) {
        alert('❌ חובה למלא: שם הסרט + ID');
        return;
    }

    const movie = {
        id: Date.now(),
        name, 
        year: year || 'לא צוין', 
        player, 
        videoId: id, 
        poster: poster || 'assets/no-poster.png', 
        seriesGroup: series
    };

    MOVIES.push(movie);
    saveData();
    renderAll();

    // נקה שדות
    document.getElementById('m-name').value = '';
    document.getElementById('m-year').value = '';
    document.getElementById('m-id').value = '';
    document.getElementById('m-poster').value = '';
    document.getElementById('m-series').value = '';
    
    alert('✅ הסרט נוסף בהצלחה!');
}

// הוספת סדרה
function addSeries() {
    const name    = document.getElementById('s-name').value.trim();
    const seasons = parseInt(document.getElementById('s-seasons').value) || 1;
    const poster  = document.getElementById('s-poster').value.trim();

    if (!name) {
        alert('❌ חובה למלא: שם הסדרה');
        return;
    }

    const series = {
        id: Date.now(),
        name, 
        poster: poster || 'assets/no-poster.png',
        seasons: Array.from({length: seasons}, (_, i) => ({
            season: i + 1,
            episodes: []
        }))
    };

    SERIES.push(series);
    saveData();
    renderAll();

    document.getElementById('s-name').value = '';
    document.getElementById('s-seasons').value = '';
    document.getElementById('s-poster').value = '';
    
    alert('✅ הסדרה נוספה בהצלחה!');
}

// הוספת הדלפה
function addLeak() {
    const name   = document.getElementById('l-name').value.trim();
    const poster = document.getElementById('l-poster').value.trim();

    if (!name) {
        alert('❌ חובה למלא: שם ההדלפה');
        return;
    }

    LEAKS.push({ 
        id: Date.now(), 
        name, 
        poster: poster || 'assets/no-poster.png' 
    });
    
    saveData();
    renderAll();

    document.getElementById('l-name').value = '';
    document.getElementById('l-poster').value = '';
    
    alert('✅ ההדלפה נוספה בהצלחה!');
}

// מחיקת סרט
function deleteMovie(id) {
    if (confirm('❓ האם אתה בטוח שאתה רוצה למחוק את הסרט?')) {
        MOVIES = MOVIES.filter(m => m.id !== id);
        saveData();
        renderAll();
        loadAdminData();
        alert('✅ הסרט נמחק!');
    }
}

// מחיקת סדרה
function deleteSeries(id) {
    if (confirm('❓ האם אתה בטוח שאתה רוצה למחוק את הסדרה?')) {
        SERIES = SERIES.filter(s => s.id !== id);
        saveData();
        renderAll();
        loadAdminData();
        alert('✅ הסדרה נמחקה!');
    }
}

// מחיקת הדלפה
function deleteLeak(id) {
    if (confirm('❓ האם אתה בטוח שאתה רוצה למחוק את ההדלפה?')) {
        LEAKS = LEAKS.filter(l => l.id !== id);
        saveData();
        renderAll();
        loadAdminData();
        alert('✅ ההדלפה נמחקה!');
    }
}

// טעינת נתונים לפאנל הניהול
function loadAdminData() {
    const manageList = document.getElementById('manageList');
    if (!manageList) return;
    
    let html = '<div class="manage-section">';
    
    // סרטים
    html += '<h3>🎬 סרטים (' + MOVIES.length + ')</h3>';
    html += '<div class="manage-items">';
    if (MOVIES.length === 0) {
        html += '<p style="text-align:center; color:rgba(255,255,255,0.5); padding:20px;">אין סרטים עדיין</p>';
    } else {
        MOVIES.forEach(m => {
            html += `
                <div class="manage-item">
                    <img src="${m.poster}" alt="${m.name}">
                    <div class="manage-info">
                        <strong>${m.name}</strong>
                        <span>${m.year}</span>
                    </div>
                    <button class="delete-btn" onclick="deleteMovie(${m.id})">🗑️</button>
                </div>
            `;
        });
    }
    html += '</div>';
    
    // סדרות
    html += '<h3>📺 סדרות (' + SERIES.length + ')</h3>';
    html += '<div class="manage-items">';
    if (SERIES.length === 0) {
        html += '<p style="text-align:center; color:rgba(255,255,255,0.5); padding:20px;">אין סדרות עדיין</p>';
    } else {
        SERIES.forEach(s => {
            html += `
                <div class="manage-item">
                    <img src="${s.poster}" alt="${s.name}">
                    <div class="manage-info">
                        <strong>${s.name}</strong>
                        <span>${s.seasons.length} עונות</span>
                    </div>
                    <button class="delete-btn" onclick="deleteSeries(${s.id})">🗑️</button>
                </div>
            `;
        });
    }
    html += '</div>';
    
    // הדלפות
    html += '<h3>💎 הדלפות (' + LEAKS.length + ')</h3>';
    html += '<div class="manage-items">';
    if (LEAKS.length === 0) {
        html += '<p style="text-align:center; color:rgba(255,255,255,0.5); padding:20px;">אין הדלפות עדיין</p>';
    } else {
        LEAKS.forEach(l => {
            html += `
                <div class="manage-item">
                    <img src="${l.poster}" alt="${l.name}">
                    <div class="manage-info">
                        <strong>${l.name}</strong>
                    </div>
                    <button class="delete-btn" onclick="deleteLeak(${l.id})">🗑️</button>
                </div>
            `;
        });
    }
    html += '</div></div>';
    
    manageList.innerHTML = html;
}

// סגירת הפאנל
function closeAdmin() {
    document.getElementById('adminOverlay').style.display = 'none';
    isAdminVerified = false;
}
