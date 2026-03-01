// מפתח ה-API של Gemini
const GEMINI_KEY = "AIzaSyBJ9INJkIFTCTVpkwhU-IMHgSaVN-QHzdc";

async function validateWithAI() {
    const name = document.getElementById('adminName').value;
    const link = document.getElementById('adminData').value;
    const poster = document.getElementById('adminPoster').value;
    const status = document.getElementById('ai-status');

    if(!name || !link) return alert("חובה למלא שם וקישור!");
    
    status.style.display = "block";
    status.innerText = "Gemini בודק את הקישור לסרט...";

    try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`, {
            method: "POST", 
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({contents: [{parts: [{text: `Is this a valid video URL? ${link}. Reply 'OK' or 'ERROR' only.`}]}]})
        });
        const data = await res.json();
        const aiResponse = data.candidates[0].content.parts[0].text;

        if (aiResponse.includes("OK")) {
            let db = JSON.parse(localStorage.getItem('zv_db')) || [];
            db.push({id: Date.now(), name, link, poster});
            localStorage.setItem('zv_db', JSON.stringify(db));
            alert("ה-AI אישר! הסרט נוסף בהצלחה.");
            location.reload();
        } else {
            status.innerText = "ה-AI זיהה שהקישור לא תקין או חסום.";
        }
    } catch(e) { 
        status.innerText = "תקלה בחיבור לבינה המלאכותית."; 
    }
}

function saveSoon() {
    let db = JSON.parse(localStorage.getItem('zv_soon')) || [];
    db.push({
        id: Date.now(), 
        text: document.getElementById('soonText').value, 
        poster: document.getElementById('soonPoster').value
    });
    localStorage.setItem('zv_soon', JSON.stringify(db));
    alert("נוסף לרשימת 'בקרוב'!");
    location.reload();
}

function deleteItem(id) {
    if(confirm("למחוק לצמיתות מהאתר?")) {
        let db = JSON.parse(localStorage.getItem('zv_db')) || [];
        localStorage.setItem('zv_db', JSON.stringify(db.filter(m => m.id !== id)));
        location.reload();
    }
}

// מציג את רשימת הסרטים הנוכחית כדי שתוכל למחוק
window.onload = () => {
    const db = JSON.parse(localStorage.getItem('zv_db')) || [];
    const list = document.getElementById('moviesList');
    list.innerHTML = db.map(m => `
        <div style="display:flex; justify-content:space-between; padding:12px; border-bottom:1px solid #f0f0f0; align-items:center;">
            <span style="font-weight:bold;">${m.name}</span>
            <button onclick="deleteItem(${m.id})" style="color:#ff3d00; background:none; border:1px solid #ff3d00; padding:5px 10px; border-radius:8px; cursor:pointer;">מחק</button>
        </div>`).join('') || "אין סרטים כרגע.";
};

