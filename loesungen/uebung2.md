# Lösung – Übung 2: Einfache Liste anlegen & lesen

**Hinweis:** Es sind **keine Änderungen an `index.html` oder `styles.css`** nötig.  
Die Lösung betrifft ausschließlich **`script.js`**.  
Über jedem Abschnitt steht der zugehörige **`// TODO ...`**-Kommentar aus der Aufgabenstellung.

---

## Referenzlösung – `script.js`

```js
// ÜBUNG 2 – EINFACHE LISTE ANLEGEN & LESEN
// ----------------------------------------
// Lösung: Nur JavaScript-Änderungen erforderlich. HTML/CSS bleiben unverändert.


// TODO 1: Selektiere die benötigten DOM-Elemente:
const input = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const showBtn = document.getElementById('showBtn');
const clearBtn = document.getElementById('clearBtn');
const listEl = document.getElementById('list');
const statusEl = document.getElementById('status');


// TODO 2: Lege eine Konstante STORAGE_KEY und eine Arbeitsvariable items = [] an.
const STORAGE_KEY = 'items';
let items = [];


// TODO 3: „Hinzufügen“-Button
addBtn.addEventListener('click', () => {
    const wert = input.value.trim();
    
    if (wert.length === 0) {
        statusEl.textContent = 'Bitte gib einen Text ein.';
        return;
    }
    
    items.push(wert);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    
    input.value = '';
    listEl.innerHTML = '';
    
    items.forEach((eintrag) => {
        const li = document.createElement('li');
        li.textContent = eintrag;
        listEl.appendChild(li);
    });
    
    statusEl.textContent = 'Eintrag hinzugefügt.';
});

// TODO 4: „Liste anzeigen“-Button
showBtn.addEventListener('click', () => {
    const text = localStorage.getItem(STORAGE_KEY);
    items = text === null ? [] : JSON.parse(text);
    
    listEl.innerHTML = '';
    
    items.forEach((eintrag) => {
        const li = document.createElement('li');
        li.textContent = eintrag;
        listEl.appendChild(li);
    });
    
    statusEl.textContent = items.length > 0 ? 'Liste angezeigt.' : 'Keine Einträge vorhanden.';
});


// TODO 5: „Alle Einträge löschen“-Button
clearBtn.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    items = [];
    listEl.innerHTML = '';
    statusEl.textContent = 'Alle Einträge gelöscht.';
});


// TODO 6: „Alle Einträge löschen“-Button programmieren:
//   - Den Eintrag im localStorage entfernen (removeItem).
//   - Die Arbeitsvariable items auf [] setzen.
//   - Die Liste im DOM leeren.
//   - Statusmeldung setzen (z. B. „Alle Einträge gelöscht.“).
clearBtn.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    items = [];
    listEl.innerHTML = '';
    statusEl.textContent = 'Alle Einträge gelöscht.';
});
```
