const API_KEY = "AIzaSyBJ9INJkIFTCTVpkwhU-IMHgSaVN-QHzdc";

async function saveNewContent() {
    const name = document.getElementById('adminName').value;
    const poster = document.getElementById('adminPoster').value;
    let dataLink = document.getElementById('adminData').value;

    if(!name || !poster || !dataLink) return alert("מלא את כל השדות");

    // תיקון אוטומטי לקישורי גוגל דרייב
    if (dataLink.includes('drive.google.com')) {
        dataLink = dataLink.replace('/view', '/preview').replace('/edit', '/preview');
    }

    try {
        // בדיקת AI לתקינות הנתונים
        const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({contents: [{parts: [{text: `Is this a valid movie link? Name: ${name}, Link: ${dataLink}. Answer only OK.`}]}]})
        });
        const result = await resp.json();
        
        if (result.candidates[0].content.parts[0].text.includes("OK")) {
            let db = JSON.parse(localStorage.getItem('zovex_db')) || [];
            db.push({ id: Date.now(), name, poster, data: dataLink });
            localStorage.setItem('zovex_db', JSON.stringify(db));
            alert("נשמר בהצלחה!");
            window.location.href = '../index.html'; // חזרה לדף הבית
        } else {
            alert("ה-AI זיהה קישור לא תקין.");
        }
    } catch(e) { alert("שגיאה בחיבור ל-AI"); }
}
