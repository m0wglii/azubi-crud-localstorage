# Lösung – Übung 4: Datenstruktur & Validierung (Objekte)

**Hinweis:** Es sind **keine Änderungen an `index.html` oder `styles.css`** nötig.  
Die Lösung betrifft ausschließlich **`script.js`**.  
Über jedem Abschnitt steht der zugehörige **`// TODO ...`**-Kommentar aus der Aufgabenstellung.

---

## Referenzlösung – `script.js`

```js
// ÜBUNG 4 – DATENSTRUKTUR & VALIDIERUNG (OBJEKTE)
// -----------------------------------------------

// TODO 1: Selektiere die benötigten DOM-Elemente:
const titleInput = document.getElementById('titleInput');
const noteInput  = document.getElementById('noteInput');
const addBtn     = document.getElementById('addBtn');
const showBtn    = document.getElementById('showBtn');
const clearBtn   = document.getElementById('clearBtn');
const listEl     = document.getElementById('list');
const statusEl   = document.getElementById('status');

// TODO 2: Lege Variablen an:
const STORAGE_KEY = 'items';
let items = [];       // [{ id, title, note, createdAt }]
let editingId = null; // ID des aktuell zu bearbeitenden Objekts, sonst null

// TODO 3: Klick-Logik „Hinzufügen“ ODER „Änderung speichern“:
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
            createdAt: new Date().toISOString()
        };
        items.push(obj);
        statusEl.textContent = 'Eintrag hinzugefügt.';
    } else {
        const index = items.findIndex((x) => x.id === editingId);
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

// TODO 4: Liste im DOM aufbauen:
function baueListeNeuAuf() {
    listEl.innerHTML = '';

    items.forEach((obj) => {
        const li = document.createElement('li');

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

        li.appendChild(textBox);
        li.appendChild(editBtn);
        li.appendChild(delBtn);

        listEl.appendChild(li);
    });

    registriereButtonEvents();
}

// TODO 5: Event-Listener für Bearbeiten/Löschen:
function registriereButtonEvents() {
    const eintraege = listEl.querySelectorAll('li');
    eintraege.forEach((li, index) => {
        const buttons = li.querySelectorAll('button');
        const editBtn = buttons[0];
        const delBtn  = buttons[1];

        // Bearbeiten
        editBtn.addEventListener('click', () => {
            const obj = items[index];
            titleInput.value = obj.title;
            noteInput.value  = obj.note || '';
            editingId = obj.id;
            addBtn.textContent = 'Änderung speichern';
            statusEl.textContent = `Bearbeiten: ${obj.title}`;
        });

        // Löschen
        delBtn.addEventListener('click', () => {
            const obj = items[index];
            items = items.filter((x) => x.id !== obj.id);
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
    });
}

// TODO 6: „Liste anzeigen“-Button:
showBtn.addEventListener('click', () => {
    const text = localStorage.getItem(STORAGE_KEY);
    items = text === null ? [] : JSON.parse(text);
    baueListeNeuAuf();
    statusEl.textContent = items.length > 0 ? 'Liste angezeigt.' : 'Keine Einträge vorhanden.';
});

// TODO 7: „Alle Einträge löschen“-Button:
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
```
