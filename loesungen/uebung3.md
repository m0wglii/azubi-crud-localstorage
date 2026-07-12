# Lösung – Übung 3: Einträge aktualisieren & löschen

**Hinweis:** Es sind **keine Änderungen an `index.html` oder `styles.css`** nötig.  
Die Lösung betrifft ausschließlich **`script.js`**.  
Über jedem Abschnitt steht der zugehörige **`// TODO ...`**-Kommentar aus der Aufgabenstellung.

---

## Referenzlösung – `script.js`

```js
// ÜBUNG 3 – EINTRÄGE AKTUALISIEREN & LÖSCHEN
// ------------------------------------------


// TODO 1: Selektiere die benötigten DOM-Elemente:
const input = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const showBtn = document.getElementById('showBtn');
const clearBtn = document.getElementById('clearBtn');
const listEl = document.getElementById('list');
const statusEl = document.getElementById('status');


// TODO 2: Lege Variablen an:
const STORAGE_KEY = 'items';
let items = [];
let editingIndex = null;


// TODO 3: Klick-Logik für „Hinzufügen“ ODER „Änderung speichern“ (Button #addBtn):
addBtn.addEventListener('click', () => {
    const wert = input.value.trim();
    if (wert.length === 0) {
        statusEl.textContent = 'Bitte gib einen Text ein.';
        return;
    }

    if (editingIndex === null) {
        items.push(wert);
        statusEl.textContent = 'Eintrag hinzugefügt.';
    } else {
        items[editingIndex] = wert;
        editingIndex = null;
        addBtn.textContent = 'Hinzufügen';
        statusEl.textContent = 'Eintrag aktualisiert.';
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    input.value = '';
    baueListeNeuAuf();
});


// TODO 4: Liste im DOM aufbauen (EventListener direkt integriert):
function baueListeNeuAuf() {
    listEl.innerHTML = '';

    items.forEach((element, index) => {
        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = element;

        const bearbeitenBtn = document.createElement('button');
        bearbeitenBtn.textContent = 'Bearbeiten';

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Löschen';

        li.appendChild(span);
        li.appendChild(bearbeitenBtn);
        li.appendChild(deleteBtn);
        listEl.appendChild(li);

        // Bearbeiten
        bearbeitenBtn.addEventListener('click', () => {
            input.value = element;
            editingIndex = index;
            addBtn.textContent = 'Änderung speichern';
            statusEl.textContent = `Bearbeiten: Eintrag ${index + 1} geladen.`;
        });

        // Löschen
        deleteBtn.addEventListener('click', () => {
            items.splice(index, 1);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

            // Failsafe: Bearbeitungsmodus beenden falls dieser Eintrag gerade bearbeitet wird
            if (editingIndex === index) {
                editingIndex = null;
                addBtn.textContent = 'Hinzufügen';
                input.value = '';
            }

            baueListeNeuAuf();
            statusEl.textContent = 'Eintrag gelöscht.';
        });
    });
}


// TODO 5: „Liste anzeigen“-Button (#showBtn):
showBtn.addEventListener('click', () => {
    const text = localStorage.getItem(STORAGE_KEY);
    items = text === null ? [] : JSON.parse(text);
    baueListeNeuAuf();
    statusEl.textContent = items.length > 0 ? 'Liste angezeigt.' : 'Keine Einträge vorhanden.';
});


// TODO 6: „Alle Einträge löschen“-Button (#clearBtn):
clearBtn.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    items = [];
    listEl.innerHTML = '';
    editingIndex = null;
    addBtn.textContent = 'Hinzufügen';
    input.value = '';
    statusEl.textContent = 'Alle Einträge gelöscht.';
});
```
