let DB = JSON.parse(localStorage.getItem('zovex_db')) || [];
function saveAll() { localStorage.setItem('zovex_db', JSON.stringify(DB)); }
