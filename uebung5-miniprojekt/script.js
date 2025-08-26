// ÜBUNG 5 – MINI-PROJEKT CRUD-APP
// -------------------------------
// Ziel: Vollständige CRUD-App mit Objekten und Status (done/open) im localStorage.
//       Jetzt mit AUTOMATISCHEM LADEN beim Start (siehe Aufgabe 8).
//
// Datensatz-Form:
//   { id: number, title: string, note: string, done: boolean, createdAt: string }
//
// HILFE (Kurz):
// - Speichern: localStorage.setItem(key, JSON.stringify(array))
// - Lesen: const arr = JSON.parse(localStorage.getItem(key)) || []
// - ID: Date.now()
// - DOM: createElement, textContent, appendChild
// - Events: addEventListener('click', () => { ... }), addEventListener('change', () => { ... })

// TODO 1: Selektiere die benötigten DOM-Elemente:
//   - Inputs: #titleInput, #noteInput
//   - Buttons: #addBtn, #showBtn, #clearBtn
//   - Filter (optional): #filterSelect
//   - Suche (optional): #searchInput
//   - Ausgabe: #list, #status

// TODO 2: Lege Variablen an:
//   - const STORAGE_KEY = 'todos'
//   - let items = []            // Liste von Objekten (s. oben)
//   - let editingId = null      // null = Hinzufügen, sonst: ID des zu bearbeitenden Objekts
//   - let currentFilter = 'all' // 'all' | 'open' | 'done' (optional)
//   - let currentQuery = ''     // Suchtext (optional)

// TODO 3: Hilfsfunktion: getFilteredItems()
//   - Liefert aus items eine gefilterte/gesuchte Ansicht zurück
//   - Filter-Regeln (optional):
//       - 'open'  -> only !done
//       - 'done'  -> only done
//       - 'all'   -> alle
//     Danach (optional) per Suchtext filtern: title/note enthält currentQuery (case-insensitive)

// TODO 4: Liste im DOM aufbauen – baueListeNeuAuf()
//   Schritte:
//   - listEl.innerHTML = ''
//   - data = getFilteredItems()
//   - Für jedes Objekt (in data) ein <li> erstellen mit:
//       [checkbox] [Textcontainer(div mit 1-2 spans)] [Bearbeiten-Button] [Löschen-Button]
//     Hinweis: Reihenfolge wichtig – CSS nutzt „Checkbox + div“-Selektor.
//   - Direkt beim Erstellen Event-Listener registrieren:
//       - Checkbox „change“ -> obj.done umschalten, speichern, Status melden
//       - Bearbeiten „click“ -> Inputs füllen, editingId setzen, Add-Button-Text „Änderung speichern“, Status
//       - Löschen „click“ -> Objekt entfernen, speichern, Liste neu bauen, Status

// TODO 5: Klick-Logik für „Hinzufügen“ ODER „Änderung speichern“ (#addBtn):
//   - title/note auslesen (trim)
//   - Wenn title leer -> Status setzen und return
//   - Wenn editingId === null:
//       -> neues Objekt bauen ({ id: Date.now(), title, note, done:false, createdAt: new Date().toISOString() })
//       -> items.push(obj) + Status „Eintrag hinzugefügt.“
//     sonst:
//       -> Objekt mit editingId finden; title/note überschreiben; editingId=null; Buttontext „Hinzufügen“; Status „Eintrag aktualisiert.“
//   - Speichern (setItem), Inputs leeren, baueListeNeuAuf() aufrufen

// TODO 6: „Liste anzeigen“-Button (#showBtn):
//   - items aus localStorage lesen (JSON.parse … || [])
//   - baueListeNeuAuf()
//   - Status je nach Länge („Liste angezeigt.“ / „Keine Einträge vorhanden.“)

// TODO 7: „Alle Einträge löschen“-Button (#clearBtn):
//   - removeItem(STORAGE_KEY), items = [], list leeren, editingId=null, Add-Button-Text „Hinzufügen“, Inputs leeren
//   - Status „Alle Einträge gelöscht.“

// TODO 8: AUTOMATISCHES LADEN beim Start:
//   - document.addEventListener('DOMContentLoaded', () => { ... })
//     Im Handler:
//       - items = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
//       - baueListeNeuAuf()
//       - Status optional setzen (z. B. „Vorhandene Einträge geladen.“)

// TODO 9 (Optional): Filter & Suche verdrahten
//   - #filterSelect -> bei change: currentFilter setzen, baueListeNeuAuf()
//   - #searchInput  -> bei input: currentQuery setzen (toLowerCase), baueListeNeuAuf()
