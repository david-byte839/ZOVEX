let editingId = null;

function switchTab(tab) {
    const tabs = ['tabAdd', 'tabManage', 'tabCats'];
    tabs.forEach(t => document.getElementById(t).style.display = (t === 'tab' + tab.charAt(0).toUpperCase() + tab.slice(1)) ? 'block' : 'none');
    
    if(tab === 'manage') searchInAdmin();
    if(tab === 'cats') updateAdminCatsList();
}

function updateAdminCats() {
    document.getElementById('adminCatSelect').innerHTML = CATS.map(c => `<option value="${c}">${c}</option>`).join('');
}

function searchInAdmin() {
    const term = document.getElementById('adminSearchInput').value.toLowerCase();
    const list = document.getElementById('manageItemsList');
    const filtered = DB.filter(i => i.name.toLowerCase().includes(term));
    
    list.innerHTML = filtered.map(item => `
        <div class="list-item-admin">
            <span>${item.name}</span>
            <div>
                <button onclick="prepareEdit(${item.id})" style="background:#3498db; padding:5px 10px; font-size:12px;">ערוך</button>
                <button onclick="deleteItem(${item.id})" style="background:#e74c3c; padding:5px 10px; font-size:12px;">מחק</button>
            </div>
        </div>
    `).join('') || "אין תוצאות";
}

function prepareEdit(id) {
    const item = DB.find(i => i.id === id);
    editingId = id;
    document.getElementById('adminName').value = item.name;
    document.getElementById('adminType').value = item.type;
    document.getElementById('adminCatSelect').value = item.category;
    document.getElementById('adminPoster').value = item.poster;
    document.getElementById('adminDesc').value = item.desc;
    document.getElementById('adminData').value = item.data;
    document.getElementById('saveBtn').innerText = "עדכן שינויים";
    switchTab('add');
}

function saveNewContent() {
    const name = document.getElementById('adminName').value;
    const cat = document.getElementById('adminCatSelect').value;
    const poster = document.getElementById('adminPoster').value;
    const desc = document.getElementById('adminDesc').value;
    const data = document.getElementById('adminData').value;
    const type = document.getElementById('adminType').value;

    if(!name || !poster || !data) return alert("אנא מלא את שדות החובה: שם, פוסטר וקישור");

    if(editingId) {
        const idx = DB.findIndex(i => i.id === editingId);
        DB[idx] = { ...DB[idx], name, category: cat, poster, desc, data, type };
        editingId = null;
        document.getElementById('saveBtn').innerText = "שמור תוכן";
    } else {
        DB.push({ id: Date.now(), name, category: cat, poster, desc, data, type });
    }
    saveAll(); 
    render(currentFilter); 
    resetAdminForm();
    alert("נשמר בהצלחה!");
}

function deleteItem(id) {
    if(confirm("האם אתה בטוח שברצונך למחוק תוכן זה?")) {
        DB = DB.filter(i => i.id !== id);
        saveAll();
        render(currentFilter);
        searchInAdmin();
    }
}

function addCategory() {
    const n = document.getElementById('newCatName').value;
    if(n && !CATS.includes(n)) {
        CATS.push(n);
        saveAll();
        updateAdminCats();
        updateAdminCatsList();
        render();
        document.getElementById('newCatName').value = '';
    }
}

function deleteCat(n) {
    if(confirm(`למחוק את הקטגוריה "${n}"?`)) {
        CATS = CATS.filter(c => c !== n);
        saveAll();
        updateAdminCats();
        updateAdminCatsList();
        render();
    }
}

function updateAdminCatsList() {
    document.getElementById('catsListAdmin').innerHTML = CATS.map(c => `
        <div class="list-item-admin">
            <span>${c}</span>
            <button onclick="deleteCat('${c}')" style="background:#e74c3c; padding:5px 10px; font-size:12px;">מחק</button>
        </div>
    `).join('');
}

function resetAdminForm() {
    document.getElementById('adminName').value = '';
    document.getElementById('adminPoster').value = '';
    document.getElementById('adminDesc').value = '';
    document.getElementById('adminData').value = '';
    editingId = null;
    document.getElementById('saveBtn').innerText = "שמור תוכן";
}

function closeAdmin() { 
    document.getElementById('adminOverlay').style.display = 'none'; 
    resetAdminForm();
}
