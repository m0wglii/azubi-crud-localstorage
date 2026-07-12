// ÜBUNG 3 – EINTRÄGE AKTUALISIEREN & LÖSCHEN
// ------------------------------------------
// Ziel: Vorhandene Einträge BEARBEITEN (UPDATE) und LÖSCHEN (DELETE).
// Wir arbeiten weiterhin mit einem Array (Strings) im localStorage.

// HILFE:
// - localStorage.getItem / setItem / removeItem
// - JSON.parse / JSON.stringify
// - Array: push, splice, direkte Index-Zuweisung (items[index] = ...)
// - DOM: listEl.innerHTML = ''; createElement; appendChild
// - Events: addEventListener('click', () => { ... })

// TODO 1: Selektiere die benötigten DOM-Elemente:
//   - Eingabefeld (#itemInput)
//   - Buttons (#addBtn, #showBtn, #clearBtn)
//   - Ausgabebereiche (#list, #status)

// TODO 2: Lege Variablen an:
//   - const STORAGE_KEY = 'items'
//   - let items = []            // Arbeitsarray
//   - let editingIndex = null   // null = "Hinzufügen", Zahl = "Bearbeiten"-Modus

// TODO 3: Klick-Logik für „Hinzufügen“ ODER „Änderung speichern“ (Button #addBtn):
//   Schritte:
//   - Eingabewert holen und trimmen; wenn leer -> Status setzen und return
//   - Wenn editingIndex === null:
//       items.push(wert); Status „Eintrag hinzugefügt.“
//     sonst:
//       items[editingIndex] = wert; editingIndex = null; Buttontext auf „Hinzufügen“; Status „Eintrag aktualisiert.“
//   - localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
//   - Eingabefeld leeren (input.value = '')
//   - Liste neu aufbauen (Funktion aus Aufgabe 4 aufrufen)

// TODO 4: Liste im DOM aufbauen (EventListener direkt integriert):
//   - ul#list leeren (innerHTML = '')
//   - für jeden Eintrag ein <li> erstellen, darin:
//       <span>TEXT</span>, <button>Bearbeiten</button>, <button>Löschen</button>
//   - EventListener direkt beim Erstellen registrieren:
//       - Bearbeiten: input mit items[index] füllen, editingIndex setzen, Button-Text ändern, Status setzen
//       - Löschen: items.splice(index, 1), localStorage aktualisieren, Liste neu aufbauen
//                  Falls dieser Index gerade bearbeitet wird -> Bearbeitungsmodus beenden

// TODO 5: „Liste anzeigen“-Button (#showBtn):
//   - Text aus localStorage holen; wenn null -> items = []; sonst items = JSON.parse(text)
//   - Liste neu aufbauen (baueListeNeuAuf())
//   - Status abhängig von items.length setzen („Liste angezeigt.“ / „Keine Einträge vorhanden.“)

// TODO 6: „Alle Einträge löschen“-Button (#clearBtn):
//   - localStorage.removeItem(STORAGE_KEY)
//   - items = []; listEl.innerHTML=''
//   - editingIndex = null; Add-Button-Text = „Hinzufügen“; input leeren
//   - Status „Alle Einträge gelöscht.“
