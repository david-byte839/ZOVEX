const GEMINI_KEY = "AIzaSyBJ9INJkIFTCTVpkwhU-IMHgSaVN-QHzdc";

function detectSource(url) {
    const b = document.getElementById('linkBadge');
    if(url.includes('drive.google.com')) { b.innerText = "✅ זוהה Google Drive"; b.style.color = "#2e7d32"; }
    else if(url.includes('youtube.com')) { b.innerText = "✅ זוהה YouTube"; b.style.color = "#c62828"; }
    else if(url.includes('<iframe')) { b.innerText = "📟 זוהה קוד הטמעה"; b.style.color = "#ef6c00"; }
    else { b.innerText = ""; }
}

async function saveContent() {
    const data = {
        name: document.getElementById('vName').value,
        link: document.getElementById('vLink').value,
        type: document.getElementById('vType').value,
        category: document.getElementById('vCategory').value,
        status: document.getElementById('vStatus').value,
        poster: document.getElementById('vPoster').value,
        season: parseInt(document.getElementById('vSeason').value) || 0,
        episode: parseInt(document.getElementById('vEpisode').value) || 0,
        id: Date.now()
    };

    if(!data.name || !data.link) return alert("חובה למלא שם וקישור!");

    let db = JSON.parse(localStorage.getItem('zv_db')) || [];
    db.push(data);
    
    // מיון אוטומטי של סדרות (פרק 10 יבוא אחרי פרק 9)
    db.sort((a,b) => (a.season - b.season) || (a.episode - b.episode));
    
    localStorage.setItem('zv_db', JSON.stringify(db));
    alert("התוכן נוסף ומוין בהצלחה!");
    location.reload();
}
