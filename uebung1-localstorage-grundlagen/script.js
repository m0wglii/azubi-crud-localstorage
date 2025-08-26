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

// TODO 1: Selektiere die benötigten DOM-Elemente per document.getElementById:
//   - Eingabefeld (#noteInput)
//   - Buttons (#saveBtn, #showBtn, #deleteBtn)
//   - Ausgabebereiche (#display, #status)
const input = document.getElementById("noteInput");
const saveBtn = document.getElementById("saveBtn");
const showBtn = document.getElementById("showBtn");
const deleteBtn = document.getElementById("deleteBtn");
const display = document.getElementById("display");
const statusEl = document.getElementById("status");

// TODO 2: Lege eine Konstante für den Storage-Schlüssel an.
const STORAGE_KEY = "notiz";

// TODO 3: Implementiere die Klick-Logik für den "Speichern"-Button:
//   - Hole den aktuellen Text aus dem Eingabefeld.
//   - Optional: Wenn leer, zeige eine freundliche Statusmeldung und speichere NICHT.
//   - Speichere den Text mit localStorage.setItem(STORAGE_KEY, wert).
//   - Aktualisiere die Statusmeldung (z. B. "Gespeichert.").
saveBtn.addEventListener("click", () => {
  const wert = input.value.trim();
  if (wert.length === 0) {
    statusEl.textContent = "Bitte gib einen Text ein, bevor du speicherst.";
    return;
  }
  localStorage.setItem(STORAGE_KEY, wert);
  statusEl.textContent = "Gespeichert.";
  // TODO 8 (Optional): UX-Verbesserung – nach dem Speichern Eingabefeld leeren
  input.value = "";
});

// TODO 4: Implementiere die Klick-Logik für den "Anzeigen"-Button:
//   - Lese den Wert mit localStorage.getItem(STORAGE_KEY).
//   - Wenn null (noch nichts gespeichert): Zeige eine Meldung im Status und leere Anzeige.
//   - Sonst: Schreibe den gelesenen Text in #display (z. B. display.textContent = wert).
showBtn.addEventListener("click", () => {
  const gespeicherterWert = localStorage.getItem(STORAGE_KEY);
  if (gespeicherterWert === null) {
    display.textContent = "";
    statusEl.textContent = "Keine Notiz gespeichert.";
    return;
  }
  display.textContent = gespeicherterWert;
  statusEl.textContent = "Anzeigen erfolgreich.";
});

// TODO 5: Implementiere die Klick-Logik für den "Löschen"-Button:
//   - Entferne den gespeicherten Eintrag mit localStorage.removeItem(STORAGE_KEY).
//   - Leere die Anzeige (#display) und aktualisiere die Statusmeldung (z. B. "Gelöscht.").
deleteBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  display.textContent = "";
  statusEl.textContent = "Gelöscht.";
});

// TODO 6 (Optional): Nutze console.log an sinnvollen Stellen zur Fehlersuche.
console.log("Aktueller gespeicherter Wert:", localStorage.getItem(STORAGE_KEY));

// TODO 7 (Optional): UX-Verbesserung – nach dem Speichern Eingabefeld leeren.
// (siehe Kommentar im Speichern-Handler)
