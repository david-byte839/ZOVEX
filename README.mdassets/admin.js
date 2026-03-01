const API_KEY = "AIzaSyBJ9INJkIFTCTVpkwhU-IMHgSaVN-QHzdc";

async function smartSave() {
    const name = document.getElementById('adminName').value;
    const link = document.getElementById('adminData').value;
    const status = document.getElementById('status-msg');

    status.innerText = "Gemini סורק את האתר לאיתור שגיאות...";

    // פנייה ל-AI עם הנחיה לזהות שגיאות ספציפיות בקוד או בנתיב
    try {
        const prompt = `System check: Folder is 'README.mdassets'. Home is '../index.html'. 
        Current input: Name=${name}, Link=${link}. 
        If link is invalid or path is wrong, tell me exactly which line or folder is the issue. 
        If all good, reply only 'OK'.`;

        const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({contents: [{parts: [{text: prompt}]}]})
        });
        const data = await resp.json();
        const aiResponse = data.candidates[0].content.parts[0].text;

        if (aiResponse.trim().toUpperCase() === "OK") {
            let db = JSON.parse(localStorage.getItem('zovex_db')) || [];
            db.push({id: Date.now(), name, data: link.replace('/view', '/preview'), poster: document.getElementById('adminPoster').value});
            localStorage.setItem('zovex_db', JSON.stringify(db));
            status.innerText = "נשמר! הכל תקין.";
        } else {
            // כאן ה-AI "צועק" על השגיאה הספציפית
            status.style.color = "red";
            status.innerText = "שגיאת AI: " + aiResponse;
        }
    } catch (e) { status.innerText = "שגיאה בחיבור למוח של ג'ימני."; }
}
