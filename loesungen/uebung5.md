# Lösung – Übung 5: Mini-Projekt CRUD-App

**Hinweis:** Es sind **keine Änderungen an `index.html` oder `styles.css`** nötig.  
Die Lösung betrifft ausschließlich **`script.js`**.  
Über jedem Abschnitt steht der zugehörige **`// TODO ...`**-Kommentar aus der Aufgabenstellung.

---

## Referenzlösung – `script.js`

```js
// ÜBUNG 5 – MINI-PROJEKT CRUD-APP
// -------------------------------

// TODO 1: Selektiere die benötigten DOM-Elemente:
const titleInput  = document.getElementById('titleInput');
const noteInput   = document.getElementById('noteInput');
const addBtn      = document.getElementById('addBtn');
const showBtn     = document.getElementById('showBtn');
const clearBtn    = document.getElementById('clearBtn');
const filterSelect= document.getElementById('filterSelect');
const searchInput = document.getElementById('searchInput');
const listEl      = document.getElementById('list');
const statusEl    = document.getElementById('status');

// TODO 2: Variablen:
const STORAGE_KEY = 'todos';
let items = [];           // [{ id, title, note, done, createdAt }]
let editingId = null;
let currentFilter = 'all';
let currentQuery  = '';

// TODO 3: getFilteredItems()
const getFilteredItems = () => {
    let data = items.slice();

    // Filter (optional)
    if (currentFilter === 'open') data = data.filter(x => !x.done);
    if (currentFilter === 'done') data = data.filter(x =>  x.done);

    // Suche (optional)
    const q = currentQuery.trim().toLowerCase();
    if (q.length > 0) {
        data = data.filter(x =>
            (x.title && x.title.toLowerCase().includes(q)) ||
            (x.note  && x.note.toLowerCase().includes(q))
        );
    }

    // (Optional) neueste zuerst:
    data.sort((a, b) => b.id - a.id);

    return data;
};

// TODO 4: Liste im DOM aufbauen – baueListeNeuAuf()
function baueListeNeuAuf() {
    listEl.innerHTML = '';
    const data = getFilteredItems();

    data.forEach((obj) => {
        const li = document.createElement('li');

        // Checkbox (Status)
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = !!obj.done;

        // Textcontainer (ohne Klassen)
        const textBox = document.createElement('div');
        const titleSpan = document.createElement('span');
        titleSpan.textContent = obj.title;
        textBox.appendChild(titleSpan);

        if (obj.note && obj.note.trim().length > 0) {
            const noteSpan = document.createElement('span');
            noteSpan.textContent = obj.note;
            textBox.appendChild(noteSpan);
        }

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Bearbeiten';

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Löschen';

        // Event-Listener direkt registrieren
        cb.addEventListener('change', () => {
            // done toggeln
            const index = items.findIndex(x => x.id === obj.id);
            if (index !== -1) {
                items[index].done = cb.checked;
                localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
                statusEl.textContent = cb.checked ? 'Als erledigt markiert.' : 'Als offen markiert.';
                // Neuaufbau (für Filter wie "open"/"done")
                baueListeNeuAuf();
            }
        });

        editBtn.addEventListener('click', () => {
            titleInput.value = obj.title;
            noteInput.value  = obj.note || '';
            editingId = obj.id;
            addBtn.textContent = 'Änderung speichern';
            statusEl.textContent = `Bearbeiten: ${obj.title}`;
        });

        delBtn.addEventListener('click', () => {
            items = items.filter(x => x.id !== obj.id);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

            if (editingId === obj.id) {
                editingId = null;
                addBtn.textContent = 'Hinzufügen';
                titleInput.value = '';
                noteInput.value  = '';
            }

            baueListeNeuAuf();
            statusEl.textContent = 'Eintrag gelöscht.';
        });

        // Reihenfolge im <li>: [Checkbox] [Text] [Bearbeiten] [Löschen]
        li.appendChild(cb);
        li.appendChild(textBox);
        li.appendChild(editBtn);
        li.appendChild(delBtn);

        listEl.appendChild(li);
    });
}

// TODO 5: Klick-Logik „Hinzufügen/Änderung speichern“
addBtn.addEventListener('click', () => {
    const title = titleInput.value.trim();
    const note  = noteInput.value.trim();

    if (title.length === 0) {
        statusEl.textContent = 'Der Titel darf nicht leer sein.';
        return;
    }

    if (editingId === null) {
        const obj = {
            id: Date.now(),
            title: title,
            note: note,
            done: false,
            createdAt: new Date().toISOString()
        };
        items.push(obj);
        statusEl.textContent = 'Eintrag hinzugefügt.';
    } else {
        const index = items.findIndex(x => x.id === editingId);
        if (index !== -1) {
            items[index].title = title;
            items[index].note  = note;
            statusEl.textContent = 'Eintrag aktualisiert.';
        }
        editingId = null;
        addBtn.textContent = 'Hinzufügen';
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    titleInput.value = '';
    noteInput.value  = '';
    baueListeNeuAuf();
});

// TODO 6: „Liste anzeigen“-Button
showBtn.addEventListener('click', () => {
    const text = localStorage.getItem(STORAGE_KEY);
    items = text === null ? [] : JSON.parse(text);
    baueListeNeuAuf();
    statusEl.textContent = items.length > 0 ? 'Liste angezeigt.' : 'Keine Einträge vorhanden.';
});

// TODO 7: „Alle Einträge löschen“-Button
clearBtn.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    items = [];
    listEl.innerHTML = '';
    editingId = null;
    addBtn.textContent = 'Hinzufügen';
    titleInput.value = '';
    noteInput.value  = '';
    statusEl.textContent = 'Alle Einträge gelöscht.';
});

// TODO 8: AUTOMATISCHES LADEN beim Start
document.addEventListener('DOMContentLoaded', () => {
    items = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    baueListeNeuAuf();
    if (items.length > 0) {
        statusEl.textContent = 'Vorhandene Einträge geladen.';
    }
});

// TODO 9 (Optional): Filter & Suche
if (filterSelect) {
    filterSelect.addEventListener('change', () => {
        currentFilter = filterSelect.value; // 'all' | 'open' | 'done'
        baueListeNeuAuf();
    });
}
if (searchInput) {
    searchInput.addEventListener('input', () => {
        currentQuery = searchInput.value.toLowerCase();
        baueListeNeuAuf();
    });
}
```
