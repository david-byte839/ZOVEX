function switchTab(tab) {
    document.getElementById('tabAdd').style.display = tab === 'add' ? 'block' : 'none';
    document.getElementById('tabManage').style.display = tab === 'manage' ? 'block' : 'none';
    document.getElementById('tabCats').style.display = tab === 'cats' ? 'block' : 'none';
    if(tab === 'manage') updateItemsList();
}

function addCategory() {
    const n = document.getElementById('newCatName').value;
    if(n && !CATS.includes(n)) {
        CATS.push(n);
        saveAll();
        document.getElementById('newCatName').value = '';
        updateAdminUI();
        render();
    }
}

function saveNewContent() {
    const name = document.getElementById('adminName').value;
    const cat = document.getElementById('adminCatSelect').value;
    const poster = document.getElementById('adminPoster').value;
    const data = document.getElementById('adminData').value;
    const type = document.getElementById('adminType').value;

    if(!name || !poster || !cat) return alert("מלא שם, פוסטר ובחר קטגוריה");

    DB.push({ id: Date.now(), name, category: cat, poster, data, type });
    saveAll();
    render();
    closeAdmin();
}

function updateAdminUI() {
    const sel = document.getElementById('adminCatSelect');
    sel.innerHTML = CATS.map(c => `<option value="${c}">${c}</option>`).join('') || '<option value="">קודם הוסף קטגוריה</option>';
    
    document.getElementById('catsListAdmin').innerHTML = CATS.map(c => `
        <div style="display:flex; justify-content:space-between; padding:5px; border-bottom:1px solid #eee;">
            ${c} <button onclick="deleteCat('${c}')" style="color:red; background:none; border:none; cursor:pointer;">מחק</button>
        </div>
    `).join('');
}

function updateItemsList() {
    document.getElementById('manageItemsList').innerHTML = DB.map(i => `
        <div style="display:flex; justify-content:space-between; padding:8px; border-bottom:1px solid #eee;">
            ${i.name} <button onclick="deleteItem(${i.id})" style="color:red; background:none; border:none; cursor:pointer;">מחק</button>
        </div>
    `).join('') || 'אין תוכן';
}

function deleteCat(c) { CATS = CATS.filter(x => x !== c); saveAll(); updateAdminUI(); render(); }
function deleteItem(id) { DB = DB.filter(x => x.id !== id); saveAll(); updateItemsList(); render(); }
function clearAllData() { if(confirm("למחוק הכל?")) { localStorage.clear(); location.reload(); } }
function closeAdmin() { document.getElementById('adminOverlay').style.display = 'none'; }
