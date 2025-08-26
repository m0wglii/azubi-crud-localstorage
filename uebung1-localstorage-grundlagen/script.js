// ÜBUNG 1 – LOCALSTORAGE-GRUNDLAGEN
// ----------------------------------------------------------------------
// ZIEL: Einen Text unter einem festen Schlüssel im localStorage speichern,
//       wieder auslesen und löschen. Ausgabe im Bereich #display, Status-Feedback in #status.

// HILFE:
//   - localStorage.setItem(key, value)
//   - localStorage.getItem(key)        // liefert String oder null
//   - localStorage.removeItem(key)

// EMPFOHLENER SCHLÜSSEL:
//   const STORAGE_KEY = 'notiz';

// TODO 1: Selektiere die benötigten DOM-Elemente per document.getElementById:
//   - Eingabefeld (#noteInput)
//   - Buttons (#saveBtn, #showBtn, #deleteBtn)
//   - Ausgabebereiche (#display, #status)

// TODO 2: Lege eine Konstante für den Storage-Schlüssel an (siehe oben).

// TODO 3: "Speichern"-Button:
//   - Text aus dem Eingabefeld holen und trimmen
//   - wenn leer -> Statusmeldung, sonst setItem(STORAGE_KEY, wert)
//   - Statusmeldung aktualisieren

// TODO 4: "Anzeigen"-Button:
//   - getItem(STORAGE_KEY)
//   - wenn null -> Anzeige leeren + Status "Keine Notiz gespeichert."
//   - sonst -> Text in #display schreiben + Status "Anzeigen erfolgreich."

// TODO 5: "Löschen"-Button:
//   - removeItem(STORAGE_KEY)
//   - Anzeige leeren + Status "Gelöscht."

// TODO 6 (Optional): console.log zur Fehlersuche nutzen.

// TODO 7 (Optional): UX-Verbesserung – nach dem Speichern Eingabefeld leeren.
