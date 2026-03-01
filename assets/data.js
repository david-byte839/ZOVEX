let DB = JSON.parse(localStorage.getItem('zovex_db')) || [
    {
        id: 1,
        name: "הכבוד של אשח",
        type: "series",
        poster: "https://via.placeholder.com/300x450",
        desc: "דרמת פשע מרתקת...",
        data: "פרק 1|https://example.com/1\nפרק 2|https://example.com/2"
    }
];

function saveDB() {
    localStorage.setItem('zovex_db', JSON.stringify(DB));
}
