// טעינת סרטים והפעלת חיפוש
window.onload = () => {
    const movies = JSON.parse(localStorage.getItem('zv_db')) || [];
    const grid = document.querySelector('.movie-grid');
    if(grid) {
        grid.innerHTML = movies.map(m => `
            <div class="card" onclick="location.href='${m.link}'">
                <img src="${m.poster}">
                <div class="card-title">${m.name}</div>
            </div>`).join('');
    }
};

// זיהוי קוד הניהול בחיפוש
document.getElementById('mainSearch').addEventListener('input', (e) => {
    const val = e.target.value.toUpperCase();
    if (val === 'ADMIN') {
        window.location.href = 'admin/index.html'; // שולח לתיקיית הניהול החדשה
    }
});
