# Azubi-Übungen: CRUD & LocalStorage

Dieses Repository begleitet dich durch deine ersten Schritte mit **CRUD-Operationen** (Create, Read, Update, Delete) in Kombination mit dem **LocalStorage** des Browsers.  
Die Übungen bauen aufeinander auf und sind für die ersten Ausbildungswochen (FIAE) konzipiert.

---

## Sinn und Zweck

- **DOM-Übung**: Nach der Einführung in DOM-Manipulation übst du hier den nächsten Schritt – **Daten speichern und wiederverwenden**.
- **Praktisches Ziel**: Du lernst, einfache Datenstrukturen (Strings, Arrays, Objekte) mit `localStorage` zu persistieren.
- **Schrittweise Schwierigkeit**: Jede Übung erweitert die vorherige, sodass du nach und nach alle Teile einer kleinen CRUD-Anwendung aufbauen kannst.
- **Praxisnah**: Die letzte Übung ist eine Mini-App, die Create, Read, Update, Delete und sogar einen kleinen Status-Mechanismus vereint.

---

## Übersicht der Übungen

### Übung 1 – LocalStorage Grundlagen
- **Ziel**: Einen einzelnen Text speichern und wieder auslesen.
- **Schwerpunkt**: `localStorage.setItem()` und `localStorage.getItem()`.
- **Lernziel**: Grundidee von *Speichern* und *Auslesen*.

### Übung 2 – Liste aufbauen & mehrere Werte speichern
- **Ziel**: Mehrere Einträge in einer Liste sammeln und speichern.
- **Schwerpunkt**: Arrays mit `JSON.stringify` speichern und mit `JSON.parse` zurücklesen.
- **Lernziel**: Umgang mit Arrays und dynamischem Aufbau von `<ul><li>`.

### Übung 3 – Einträge aktualisieren & löschen
- **Ziel**: Einträge bearbeiten und entfernen können.
- **Schwerpunkt**: Zugriff per Index, `splice()`, Bearbeitungsmodus (Index merken).
- **Lernziel**: Erste vollständige CRUD-Operationen (Create, Read, Update, Delete).

### Übung 4 – Objekte & Validierung
- **Ziel**: Daten nicht mehr nur als Strings, sondern als Objekte speichern (z. B. `{ id, title, note, createdAt }`).
- **Schwerpunkt**: Pflichtfelder (Titel), optionale Felder (Notiz), eindeutige IDs (`Date.now()`).
- **Lernziel**: Komplexere Datenstrukturen und Validierung.

### Übung 5 – Mini-Projekt: CRUD-App
- **Ziel**: Alles zusammen in einer kleinen App mit Status-Checkbox („offen/erledigt“).
- **Schwerpunkt**: Vollständiges CRUD, automatisches Laden beim Start, optional Filter & Suche.
- **Lernziel**: Eine kleine praxisnahe App von Anfang bis Ende umsetzen.

---

## Tipps & Hinweise

- **Schritt für Schritt arbeiten**: Lese zuerst die Aufgabenstellung (`script.js` mit TODOs), versuche selbst eine Lösung, und schaue dann erst in die Musterlösung (`/loesungen/uebungX.md`).
- **Fehler sind normal**: Besonders bei `JSON.parse` / `JSON.stringify` oder beim Arbeiten mit Arrays. Lies Fehlermeldungen genau.
- **Nutze die Entwicklerkonsole** (`F12` im Browser): Mit `console.log()` kannst du dir Zwischenschritte anzeigen lassen.
- **localStorage leeren**: Falls etwas „hängen bleibt“, kannst du in der Browser-Konsole `localStorage.clear()` aufrufen oder über die DevTools den Speicher löschen.
- **Arrow Functions & forEach**: Wir verwenden oft `items.forEach((eintrag, index) => { ... })` – das ist eine moderne, übersichtliche Schreibweise.
- **Sauber arbeiten**: Achte auf Einrückungen, konsistente Variablennamen und Kommentare. Sauberer Code ist leichter zu verstehen.

---

## Ausblick

Nach diesen Übungen bist du in der Lage:
- einfache CRUD-Apps mit `localStorage` zu entwickeln,
- mit Arrays und Objekten umzugehen,
- und DOM-Elemente dynamisch zu erzeugen.
