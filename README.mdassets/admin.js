function saveNewContent() {
    const name = document.getElementById('adminName').value;
    const type = document.getElementById('adminType').value;
    const poster = document.getElementById('adminPoster').value;
    const desc = document.getElementById('adminDesc').value;
    const data = document.getElementById('adminData').value;

    if(!name || !poster || !data) return alert("מלא את כל השדות");

    DB.push({ id: Date.now(), name, type, poster, desc, data });
    saveDB();
    render();
    closeAdmin();
    alert("התוכן נוסף בהצלחה!");
}

function closeAdmin() { document.getElementById('adminOverlay').style.display = 'none'; }
