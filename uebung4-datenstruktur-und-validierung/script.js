// ÜBUNG 4 – DATENSTRUKTUR & VALIDIERUNG (OBJEKTE)
// -----------------------------------------------
// Ziel: Einträge als OBJEKTE speichern (z. B. { id, title, note, createdAt }),
//       Titel validieren (Pflicht), Bearbeiten/Löschen ermöglichen.
//       KEIN automatisches Laden – Liste manuell per Button anzeigen.

// HILFE (Kurz):
// - Speichern: localStorage.setItem(key, JSON.stringify(array))
// - Lesen: const arr = JSON.parse(localStorage.getItem(key)) || []
// - ID: Date.now() ist für uns ausreichend
// - DOM: createElement, textContent, appendChild
// - Arrow Functions und forEach sind willkommen

// TODO 1: Selektiere die benötigten DOM-Elemente:
//   - Inputs: #titleInput, #noteInput
//   - Buttons: #addBtn, #showBtn, #clearBtn
//   - Ausgabebereiche: #list, #status

// TODO 2: Lege Variablen an:
//   - const STORAGE_KEY = 'items'
//   - let items = []            // Liste von Objekten
//   - let editingId = null      // null = Hinzufügen, sonst: ID des zu bearbeitenden Objekts

// TODO 3: Klick-Logik für „Hinzufügen“ ODER „Änderung speichern“ (#addBtn):
//   Schritte:
//   - title und note auslesen und trimmen
//   - Wenn title leer -> Status setzen und return
//   - Wenn editingId === null:
//       -> Objekt bauen: { id: Date.now(), title, note, createdAt: new Date().toISOString() }
//       -> items.push(obj); Status: „Eintrag hinzugefügt.“
//     sonst:
//       -> Objekt mit passender ID suchen und Felder (title, note) überschreiben
//       -> editingId = null; Buttontext „Hinzufügen“; Status: „Eintrag aktualisiert.“
//   - localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
//   - Inputs leeren
//   - Liste neu aufbauen (baueListeNeuAuf())

// TODO 4: Liste im DOM aufbauen (Funktion baueListeNeuAuf):
//   - #list leeren (innerHTML = '')
//   - pro Objekt:
//       - einen "Textcontainer" (z. B. div) erstellen
//       - darin zwei <span>: erster für title (immer), zweiter für note (nur falls nicht leer)
//       - danach zwei Buttons: „Bearbeiten“, „Löschen“
//     Reihenfolge im <li>: [Textcontainer] [Bearbeiten] [Löschen]
//   - am Ende: registriereButtonEvents() aufrufen

// TODO 5: Event-Listener für Bearbeiten/Löschen (Funktion registriereButtonEvents):
//   - Über alle <li> iterieren, Buttons je Eintrag auslesen
//   - Bearbeiten-Button:
//       -> Inputs mit Werten des Objekts füllen; editingId = obj.id
//       -> Add-Button-Text „Änderung speichern“; Status setzen
//   - Löschen-Button:
//       -> items = items.filter(x => x.id !== obj.id)
//       -> localStorage aktualisieren; Liste neu aufbauen; Status „Eintrag gelöscht.“
//       -> Falls gerade dieses Objekt bearbeitet wurde: Bearbeitungsmodus beenden

// TODO 6: „Liste anzeigen“-Button (#showBtn):
//   - Text aus localStorage holen; items = (null ? [] : JSON.parse(text))
//   - Liste neu aufbauen (baueListeNeuAuf())
//   - Status je nach items.length setzen („Liste angezeigt.“ / „Keine Einträge vorhanden.“)

// TODO 7: „Alle Einträge löschen“-Button (#clearBtn):
//   - localStorage.removeItem(STORAGE_KEY)
//   - items = []; listEl.innerHTML=''
//   - editingId = null; Add-Button-Text „Hinzufügen“; Inputs leeren
//   - Status „Alle Einträge gelöscht.“
