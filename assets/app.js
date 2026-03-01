const API_KEY = "AIzaSyBJ9INJkIFTCTVpkwhU-IMHgSaVN-QHzdc"; // המפתח הזמני שלך
let db = JSON.parse(localStorage.getItem('zv_db')) || [];

// פונקציית דיבור
function speak(text) {
    const msg = new SpeechSynthesisUtterance(text);
    msg.lang = 'he-IL';
    window.speechSynthesis.speak(msg);
}

// הצגת הסרטים
function render() {
    const grid = document.getElementById('movieGrid');
    grid.innerHTML = db.length ? '' : '<p style="text-align:center; grid-column:1/-1; color:#999;">אין תוכן כרגע. הקלד ADMIN בחיפוש כדי להוסיף.</p>';
    db.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `<img src="${item.poster}"><div class="card-title">${item.name}</div>`;
        card.onclick = () => alert("מפעיל את: " + item.name); // כאן אפשר להוסיף את הנגן
        grid.appendChild(card);
    });
}

// הוספת סרט עם בדיקת Gemini
async function addItemWithAI() {
    const name = document.getElementById('tit').value;
    const poster = document.getElementById('pos').value;
    const link = document.getElementById('lnk').value;
    const status = document.getElementById('aiStatus');
    const btn = document.getElementById('saveBtn');

    if (!name || !poster || !link) {
        speak("בבקשה תמלא את כל הפרטים.");
        return alert("מלא את כל השדות");
    }

    status.innerText = "Gemini בודק את הנתונים...";
    btn.disabled = true;
    speak("אני שואלת את ג'ימיני אם הקישורים תקינים.");

    const promptText = `בדוק אם הנתונים תקינים לאתר סטרימינג: שם: ${name}, תמונה: ${poster}, וידאו: ${link}. אם הכל נראה כמו קישור ישיר, ענה 'OK'. אם לא, הסבר בעברית מה הבעיה.`;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }] })
        });
        const data = await response.json();
        const aiResult = data.candidates[0].content.parts[0].text.trim();

        if (aiResult.toUpperCase().includes("OK")) {
            db.push({ name, poster, link, category: "כללי" });
            localStorage.setItem('zv_db', JSON.stringify(db));
            speak("הסרט נשמר בהצלחה.");
            render();
            closeAdmin();
        } else {
            speak("ג'ימיני מצא בעיה: " + aiResult);
            alert("הודעה מג'ימיני: " + aiResult);
        }
    } catch (e) {
        speak("יש תקלה בחיבור ל-AI.");
        console.error(e);
    } finally {
        status.innerText = "";
        btn.disabled = false;
    }
}

// זיהוי קוד ניהול
document.getElementById('mainSearch').addEventListener('input', (e) => {
    if(e.target.value.toUpperCase() === 'ADMIN') {
        e.target.value = '';
        document.getElementById('adminModal').style.display = 'flex';
    }
});

function closeAdmin() { document.getElementById('adminModal').style.display = 'none'; }
window.onload = render;
