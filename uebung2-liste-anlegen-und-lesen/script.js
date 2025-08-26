// ÜBUNG 2 – EINFACHE LISTE ANLEGEN & LESEN
// ------------------------------------------------------------------------------
// ZIEL: Mehrere Einträge (Strings) in einem Array im localStorage speichern,
//       die Liste anzeigen und komplett löschen können – aber NICHT automatisch beim Laden.

// HILFE:
//   - localStorage.getItem / setItem / removeItem
//   - JSON.parse / JSON.stringify
//   - Array: push
//   - DOM: listEl.innerHTML = ''; document.createElement('li'); appendChild

// EMPFOHLENER SCHLÜSSEL:
//   const STORAGE_KEY = 'items';

// TODO 1: Selektiere die benötigten DOM-Elemente:
//   - Eingabefeld (#itemInput)
//   - Buttons (#addBtn, #showBtn, #clearBtn)
//   - Ausgabebereiche (#list, #status)

// TODO 2: Lege eine Konstante STORAGE_KEY und eine Arbeitsvariable items = [] an.

// TODO 3: „Hinzufügen“-Button:
//   - Eingabewert trimmen; wenn leer -> Status und return
//   - items.push(wert)
//   - localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
//   - Eingabefeld leeren
//   - Liste im DOM neu aufbauen (aktuelles items-Array rendern)

// TODO 4: „Liste anzeigen“-Button:
//   - aktuellen Text aus localStorage holen (getItem)
//   - wenn null -> leeres Array, sonst JSON.parse
//   - items = (geparstes Array)
//   - Liste im DOM neu aufbauen

// TODO 5: „Alle Einträge löschen“-Button:
//   - removeItem(STORAGE_KEY)
//   - items = []
//   - Liste im DOM leeren
//   - Statusmeldung setzen

// TODO 1: Selektiere die benötigten DOM-Elemente:
const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const showBtn = document.getElementById("showBtn");
const clearBtn = document.getElementById("clearBtn");
const listEl = document.getElementById("list");
const statusEl = document.getElementById("status");

// TODO 2: Lege eine Konstante STORAGE_KEY und eine Arbeitsvariable items = [] an.
const STORAGE_KEY = "items";
let items = [];

// TODO 3: „Hinzufügen“-Button
addBtn.addEventListener("click", () => {
  const wert = input.value.trim();

  if (wert.length === 0) {
    statusEl.textContent = "Bitte gib einen Text ein.";
    return;
  }

  items.push(wert);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

  input.value = "";
  listEl.innerHTML = "";

  items.forEach((eintrag) => {
    const li = document.createElement("li");
    li.textContent = eintrag;
    listEl.appendChild(li);
  });

  statusEl.textContent = "Eintrag hinzugefügt.";
});

// TODO 4: „Liste anzeigen“-Button
showBtn.addEventListener("click", () => {
  const text = localStorage.getItem(STORAGE_KEY);
  items = text === null ? [] : JSON.parse(text);

  listEl.innerHTML = "";

  items.forEach((eintrag) => {
    const li = document.createElement("li");
    li.textContent = eintrag;
    listEl.appendChild(li);
  });

  statusEl.textContent =
    items.length > 0 ? "Liste angezeigt." : "Keine Einträge vorhanden.";
});

// TODO 5: „Alle Einträge löschen“-Button
clearBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  items = [];
  listEl.innerHTML = "";
  statusEl.textContent = "Alle Einträge gelöscht.";
});

// TODO 6: „Alle Einträge löschen“-Button programmieren:
//   - Den Eintrag im localStorage entfernen (removeItem).
//   - Die Arbeitsvariable items auf [] setzen.
//   - Die Liste im DOM leeren.
//   - Statusmeldung setzen (z. B. „Alle Einträge gelöscht.“).
clearBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  items = [];
  listEl.innerHTML = "";
  statusEl.textContent = "Alle Einträge gelöscht.";
});
