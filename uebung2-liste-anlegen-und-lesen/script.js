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
