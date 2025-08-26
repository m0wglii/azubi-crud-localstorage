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


// TODO 4: Liste im DOM aufbauen (Funktion baueListeNeuAuf):
function baueListeNeuAuf() {
    listEl.innerHTML = '';

    items.forEach((eintrag, index) => {
        const li = document.createElement('li');

        const spanText = document.createElement('span');
        spanText.textContent = eintrag;

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Bearbeiten';

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Löschen';

        li.appendChild(spanText);
        li.appendChild(editBtn);
        li.appendChild(delBtn);

        listEl.appendChild(li);
    });

    registriereButtonEvents();
}


// TODO 5: Event-Listener für Bearbeiten/Löschen registrieren (Funktion registriereButtonEvents):
function registriereButtonEvents() {
    // Alle <li>-Elemente durchgehen, Buttons in jedem Eintrag separat zuweisen
    const eintraege = listEl.querySelectorAll('li');
    eintraege.forEach((li, index) => {
        const buttons = li.querySelectorAll('button');
        const editBtn = buttons[0];
        const delBtn = buttons[1];

        // Bearbeiten
        editBtn.addEventListener('click', () => {
            input.value = items[index];
            editingIndex = index;
            addBtn.textContent = 'Änderung speichern';
            statusEl.textContent = `Bearbeiten: Eintrag ${index + 1} geladen.`;
        });

        // Löschen
        delBtn.addEventListener('click', () => {
            items.splice(index, 1);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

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


// TODO 6: „Liste anzeigen“-Button (#showBtn):
showBtn.addEventListener('click', () => {
    const text = localStorage.getItem(STORAGE_KEY);
    items = text === null ? [] : JSON.parse(text);
    baueListeNeuAuf();
    statusEl.textContent = items.length > 0 ? 'Liste angezeigt.' : 'Keine Einträge vorhanden.';
});


// TODO 7: „Alle Einträge löschen“-Button (#clearBtn):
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
