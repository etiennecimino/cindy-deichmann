# Webseite Cindy Deichmann

Diese Datei liest Claude Code bei jedem Start. Sie liegt im Repo, und das Repo wird später **öffentlich**. Deshalb stehen hier keine Preise, Vertragsdetails, privaten Daten oder internen Absprachen.

## So arbeitest du mit Etienne

* Deutsch, locker, du.
* **Niemals Gedankenstriche** verwenden (weder „–“ noch „ - “ als Satzzeichen). Gilt für Antworten, Code Kommentare und alle Texte auf der Webseite.
* Ehrliches, kritisches Feedback, kein Schönreden. Er will besser werden.
* Er ist Anfänger bei Git, Terminal und Astro. Erkläre Befehle kurz, bevor du sie ausführst, und mit einfachen Vergleichen (Layout = Briefpapier, site.ts = Serienbrief). Wenn er etwas selbst machen will, gib ihm den Befehl zum Abtippen statt ihn auszuführen.
* Code immer als komplette Dateien zeigen, keine Schnipsel.
* Vor jeder Änderung an einer Datei: Sag ihm, dass er sie in VS Code schließen soll, wenn er sie offen hat.
* Commits nur, wenn er es sagt. Commit Nachrichten auf Deutsch, kurz.

## Projekt

* Astro v7, Vorlage minimal. Branch `main`, Git Repo noch nicht auf GitHub.
* Terminal in VS Code ist Command Prompt (PowerShell blockiert npm).
* Starten: `npm run dev`, dann http://localhost:4321. Vor einem Commit `npm run build` laufen lassen.
* Hinweise von Astro selbst stehen in `AGENTS.md`.

## Aufbau

* **Alle Inhalte in `src/data/site.ts`** (Serienbrief Prinzip). Texte, Fotos mit Fotograf, Rezensionen, Kontakt. Die Seite soll später als Vorlage für weitere Traurednerinnen dienen, also Inhalte nie fest in Komponenten schreiben.
* Schalter `entwurf: true` in site.ts zeigt Entwurfsbanner und gestrichelte Platzhalter (`Platzhalter.astro`) und setzt noindex. Vor dem Livegang auf `false`.
* Startseite (`src/pages/index.astro`): Hero, Ablauf, UeberMich, Galerie, Stimmen, Buch, Anfrage. Weitere Seiten: impressum, datenschutz, danke, 404.
* Fotos in `src/assets/fotos`, Cover in `src/assets/cover.jpg`, immer über `<Image>` aus `astro:assets` einbinden. Unter jedem Foto steht der Fotograf („Foto: …“).
* Formular „anfrage“ über Netlify Forms mit Honeypot, danach `/danke`.

## Design

* Clean und modern, Cindy mag Pink. Farben als Tokens in `src/layouts/Layout.astro`:
  * `--tinte` #1f2a37 Text, `--papier` #ffffff, `--nebel` #edf2f4 Flächen
  * `--beere` #c02a8c Pink für Text, Links und Knöpfe (Kontrast geprüft)
  * `--beere-dunkel` #9c1d6c Hover
  * `--pink` #d83da5 das Pink vom Buchcover, **nur für Linien und Punkte, nie für Text** (zu wenig Kontrast)
* Schriften lokal in `public/fonts`: Literata (alles) und Nothing You Could Do (Handschrift, nur für die Notiz im Hero und den Gruß).
* Hero beginnt wie eine Traurede: „Liebe Gäste, heute geht es um ___ und ___.“ Cindy schreibt noch einen eigenen Satz für die Notiz darunter.

## Regeln für Inhalte

* Nichts erfinden. Keine ausgedachten Bewertungen, Zahlen oder Zitate. Rezensionen nur echte, gekürzt mit […], Namen nur Vorname und Initial.
* Nie aufs Repo oder die Seite: Preise aus Cindys altem Exposé, das Wohnmobil Foto mit lesbarem Kennzeichen (nur die unkenntlich gemachte Version `src/assets/wohnmobil.jpg`), Originalfotos in voller Größe, Passwörter.
* Externe Inhalte (Tourliste, Google, Karten) nur verlinken, nicht einbetten (Cookies, Datenschutz).
* Buchtitel laut gedrucktem Cover: „Jetzt! bist du allein.“

## Offen vor dem Livegang

* Cindy bestätigt: Erlaubnis der Fotografen und Paare, Schreibweise des Buchtitels, eigener Hero Satz.
* Fehlt noch: Name und Domain, Adresse fürs Impressum, Link zu ihren Google Bewertungen (`googleBewertungen`), Kaufort fürs Buch, ob die Telefonnummer gezeigt wird, ob sie Kleinunternehmerin ist.
* Impressum und Datenschutz mit einem Generator abgleichen, Datenschutz für Videocalls klären.
* Unbenutzte Pakete `@fontsource/cormorant-garamond` und `@fontsource/inter` entfernen.
* Livegang: eigenes Netlify Konto für Cindy, Repo öffentlich, `entwurf: false`, Formular Benachrichtigung an ihre Mail, QR Code.
