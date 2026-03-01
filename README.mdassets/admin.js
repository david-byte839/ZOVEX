const API_KEY = "AIzaSyBJ9INJkIFTCTVpkwhU-IMHgSaVN-QHzdc";

async function saveNewContent() {
    const name = document.getElementById('adminName').value;
    const poster = document.getElementById('adminPoster').value;
    let dataLink = document.getElementById('adminData').value;
    const cat = document.getElementById('adminCatSelect').value;

    if(!name || !poster || !dataLink) return alert("אנא מלא את כל השדות");

    // זיהוי ותיקון קישור גוגל דרייב אוטומטית
    if (dataLink.includes('drive.google.com')) {
        dataLink = dataLink.replace('/view', '/preview').replace('/edit', '/preview');
    }

    // בדיקת AI לתקינות
    const status = document.getElementById('status-msg');
    status.innerText = "Gemini בודק את התוכן...";

    try {
        const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({contents: [{parts: [{text: `Is this movie info valid? Name: ${name}, Link: ${dataLink}. Reply 'OK' if yes.`}]}]})
        });
        const resData = await resp.json();
        
        if (resData.candidates[0].content.parts[0].text.includes("OK")) {
            const newItem = { id: Date.now(), name, category: cat, poster, data: dataLink };
            
            // שימוש ב-DB מה-data.js
            let currentDB = JSON.parse(localStorage.getItem('zovex_db')) || [];
            currentDB.push(newItem);
            localStorage.setItem('zovex_db', JSON.stringify(currentDB));
            
            alert("הסרט נוסף בהצלחה!");
            location.reload();
        } else {
            status.innerText = "ה-AI זיהה בעיה בקישורים.";
        }
    } catch(e) {
        status.innerText = "שגיאה בחיבור ל-AI.";
    }
}
