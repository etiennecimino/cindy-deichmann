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

* Astro v7, Vorlage minimal. Branch `main`, privates Repo auf GitHub (etiennecimino/cindy-deichmann). Vorschau über Etiennes Netlify: cindy-deichmann-entwurf.netlify.app. Jeder Push baut neu und kostet 15 Netlify Credits, Änderungen deshalb sammeln.
* Terminal in VS Code ist Command Prompt (PowerShell blockiert npm).
* Starten: `npm run dev`, dann http://localhost:4321. Vor einem Commit `npm run build` laufen lassen.
* Hinweise von Astro selbst stehen in `AGENTS.md`.

## Aufbau

* **Alle Inhalte in `src/data/site.ts`** (Serienbrief Prinzip). Texte, Fotos mit Fotograf, Rezensionen, Kontakt. Die Seite soll später als Vorlage für weitere Traurednerinnen dienen, also Inhalte nie fest in Komponenten schreiben.
* Schalter `entwurf: true` in site.ts zeigt Entwurfsbanner und gestrichelte Platzhalter (`Platzhalter.astro`) und setzt noindex. Vor dem Livegang auf `false`.
* Startseite (`src/pages/index.astro`): Hero, Einstieg, Was mich besonders macht, Ablauf, Über mich, Galerie, Ruhepunkt („Und plötzlich wird es ganz still …“), Stimmen, Buch, Anfrage. Weitere Seiten: impressum, datenschutz, danke, 404.
* Cindys lange Texte stehen in site.ts als Liste von Bausteinen (Typ `Block`): ein Text ist ein Absatz, `{ hervor: '…' }` eine hervorgehobene Zeile, `{ link: '…', ziel: '#anfrage' }` ein Absatz als Sprunglink. Dargestellt von `Bloecke.astro`, die Abschnitte von `Erzaehlung.astro` (Varianten mitte, spalten, still).
* Der Ablauf ist Cindys Fließtext, gegliedert in vier Schritte. Die Schrittüberschriften sind ihre eigenen Sätze.
* Calendly: nur als Link (Feld `kontakt.calendly`), nicht eingebettet. Leer zeigt im Entwurf einen Platzhalter.
* Fotos in `src/assets/fotos`, Cover in `src/assets/cover.jpg`, immer über `<Image>` aus `astro:assets` einbinden. Unter jedem Foto steht der Fotograf („Foto: …“).
* Formular „anfrage“ über Netlify Forms mit Honeypot, danach `/danke`.

## Design

* Clean und modern, warm statt kühl, Cindy mag Pink, aber nicht pastellig. Farben als Tokens in `src/layouts/Layout.astro`:
  * `--tinte` #2b2628 warmes Anthrazit für Text, `--papier` #fffaf8 warmes Weiß, `--nebel` #fcedf2 zartes Blush für Flächen, `--leise` #6a5f63 Nebentext
  * `--beere` #c02a8c Pink für Text, Links und Knöpfe (Kontrast geprüft)
  * `--beere-dunkel` #9c1d6c Hover
  * `--pink` #d83da5 das Pink vom Buchcover, **nur für Linien und Punkte, nie für Text** (zu wenig Kontrast)
* Schriften lokal in `public/fonts`: Überschriften **Fraunces** (Token `--titel`, weiche Variante mit `font-variation-settings: 'SOFT' 100`), Fließtext **Nunito Sans** (Token `--schrift`), Handschrift Nothing You Could Do nur für die Notiz im Hero und den Gruß. Die Literata Dateien sind unbenutzt.
* Kopf: Name und darunter Cindys Slogan „weil eure Geschichte RedensWert ist“.
* Hero: kleine Zeile „Freie Traurednerin aus Rostock“, dann „Lieber ___, liebe ___,“ in einer Zeile (die Lücken bleiben, Cindys Wunsch) mit Handschrift Notiz „hier stehen bald eure Namen“, darunter „JETZT ist euer Moment!“ (JETZT in Pink, Bezug zum Buch).
* Herzschlag: „♥ Eure Trauung wird …“ mit wechselnden Wörtern (`hero.wechsel` in site.ts). Herz pocht, jedes neue Wort kommt mit Doppelschlag. Bei „Bewegung reduzieren“ keine Animation.

## Regeln für Inhalte

* **Cindys Texte sind ihre Texte.** Wortlaut nicht umschreiben, kürzen oder umstellen, keine Stilkritik. Nur echte Tippfehler und Satzzeichen korrigieren und Gedankenstriche ersetzen.
* Nichts erfinden. Keine ausgedachten Bewertungen, Zahlen oder Zitate. Rezensionen nur echte, gekürzt mit […], Namen nur Vorname und Initial.
* Nie aufs Repo oder die Seite: Preise aus Cindys altem Exposé, das Wohnmobil Foto mit lesbarem Kennzeichen (nur die unkenntlich gemachte Version `src/assets/wohnmobil.jpg`), Originalfotos in voller Größe, Passwörter.
* Externe Inhalte (Tourliste, Google, Karten) nur verlinken, nicht einbetten (Cookies, Datenschutz).
* Buchtitel laut gedrucktem Cover: „Jetzt! bist du allein.“

## Offen vor dem Livegang

* Fotografen sind einverstanden und wollen verlinkt werden (Feld `fotografen` in site.ts). Kubi photography verlangt den Link ausdrücklich. Links von Steffi Jastram photography und Rüdiger Heins fehlen noch.
* Fehlt noch: Name und Domain, Calendly Link, ob sie eine USt IdNr oder W IdNr hat. Die Telefonnummer steht im Kontaktbereich, weil Cindy dort „Ruft mich an“ schreibt.
* Impressum und Datenschutz mit einem Generator abgleichen, Absätze zu Videocall (Zoom) und Calendly ergänzen.
* Livegang: eigenes Netlify Konto für Cindy, Repo öffentlich, `entwurf: false`, Formular Benachrichtigung an ihre Mail, QR Code.
