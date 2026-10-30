// Alle Inhalte der Seite an einer Stelle. Für eine neue Kundin tauschst du diese Datei und die Bilder aus.
// Alles hier ist ein Entwurf und wird erst nach Cindys Freigabe veröffentlicht.

export const site = {
	// Auf false setzen, sobald alle Inhalte da sind. Dann verschwinden das Entwurfsbanner und alle Platzhalter.
	entwurf: true,
	stand: 'Oktober 2026',

	name: 'Cindy Deichmann',
	vorname: 'Cindy',
	rolle: 'Freie Traurednerin',
	ort: 'Rostock',

	hero: {
		anrede: 'Liebe Gäste,',
		satzAnfang: 'heute geht es um',
		notiz: 'Hier stehen bald eure Namen.',
		einleitung:
			'Ich bin Cindy, freie Traurednerin aus Rostock. Ich schreibe Traureden ohne Vorlage und ohne Leitfaden, nur aus eurer Geschichte. Für Trauungen in ganz Deutschland und Europa.',
	},

	ablauf: {
		titel: 'So entsteht eure Trauung',
		einleitung:
			'Das erste Gespräch ist kostenlos und unverbindlich, per Videocall. Danach nehme ich mir so viel Zeit, wie eure Geschichte braucht.',
		schritte: [
			{ titel: 'Kennenlernen', text: 'Im Videocall erzählt ihr mir von euch und davon, wie sich euer Tag anfühlen soll.' },
			{ titel: 'Eure Menschen', text: 'Wenn ihr mögt, spreche ich mit Eltern, Trauzeugen und besten Freunden. So höre ich eure Geschichte aus mehr als einer Richtung.' },
			{ titel: 'Fragebögen und Konzept', text: 'Aus euren Paarfragebögen entsteht das Konzept, auf Wunsch mit einem Motto, um das sich eure Trauung dreht.' },
			{ titel: 'Traugespräch', text: 'Spätestens vier Wochen vor der Hochzeit legen wir gemeinsam den Ablauf fest, per Videocall oder bei euch vor Ort.' },
			{ titel: 'Eure Rede', text: 'Ich schreibe eure Rede und gestalte die Zeremonie. Kein Satz darin passt zu einem anderen Paar.' },
		],
		immerDabei: [
			{ titel: 'Beratung', text: 'zu Ablauf, Dauer, Musik, Eheversprechen und dazu, wie ihr eure Gäste einbindet.' },
			{ titel: 'Ablaufplan', text: 'für eure Location und alle Dienstleister.' },
			{ titel: 'Erreichbar', text: 'in der ganzen Vorbereitung per Anruf, WhatsApp oder Mail.' },
			{ titel: 'Am Tag selbst', text: 'bin ich früh da, stimme mich mit den Dienstleistern ab und begrüße eure Gäste.' },
		],
	},

	ueberMich: {
		titel: 'Über mich',
		absaetze: [
			'Ich bin Mutter von drei inzwischen erwachsenen Kindern. Als Traurednerin habe ich mich selbstständig gemacht, auch gegen so manchen Einwand, und damit ein neues Leben angefangen.',
			'Vor Menschen zu stehen und zu reden ist für mich vertrautes Terrain. Mein Ziel ist eine Zeremonie, die weder ihr noch eure Gäste je vergesst.',
		],
		dingeTitel: 'Ein paar Dinge über mich',
		dinge: [
			'Ich habe das Meer in mir.',
			'Fantasie und Humor sind meine Satzbaumeister.',
			'Früher Vogel und Nachteule.',
			'Spontan, furchtlos und abenteuerlustig.',
			'Kreative Lösungsfinderin.',
			'Begeisterte Podcasterin bei Cindysnewlife.',
		],
		gruss: 'Eure Cindy',
	},

	buch: {
		titel: 'Jetzt! Bist du alleine', // Schreibweise mit Cindy klären, auf Facebook steht JETZT! bist du alleine
		art: 'Mein Roman',
		zitat: 'Manchmal muss man alles hinter sich lassen, um sich selbst zu begegnen.',
		text:
			'Henny hat jahrelang funktioniert: Führungsposition, drei fast erwachsene Kinder, die Firma mit ihrer Schwester. Dann kündigt sie, gewinnt einen Skulpturenwettbewerb und fährt mit einem geliehenen Caravan quer durch Europa. Ein Roadtrip der Gefühle, voller Herz, Mut und Humor.',
		fakten: [
			{ name: 'Genre', wert: 'Entwicklungsroman' },
			{ name: 'Umfang', wert: '200 Seiten' },
			{ name: 'Erschienen', wert: '15. Oktober 2026' },
			{ name: 'Verlag', wert: 'ß-Verlag Rostock' },
			{ name: 'ISBN', wert: '978-3-949688-10-2' },
			{ name: 'Preis', wert: '21,00 €' },
		],
		kaufenLink: '', // Wo kann man das Buch kaufen? Mit Cindy klären
	},

	lesereise: {
		titel: 'Auf Lesereise mit dem Wohnmobil',
		text: 'Mit dem Jetzt! Wohnmobil fahre ich zu Lesungen in Buchhandlungen, Cafés, Bibliotheken und Kurkliniken. Ich lese, wir kommen ins Gespräch, und danach signiere ich gern euer Buch.',
		link: 'https://boards.com/a/cSHF4.k6jcjn',
		linkText: 'Tourdaten und Tickets',
		veranstalter: 'Ihr möchtet eine Lesung bei euch? Schreibt mir an',
	},

	// Nur echte Stimmen von Paaren, mit deren Erlaubnis. Beispiel: { text: 'Was das Paar sagt', name: 'Anna und Tom' }
	stimmen: [] as { text: string; name: string }[],

	anfrage: {
		titel: 'Ist euer Datum noch frei?',
		text: 'Schickt mir euer Datum und euren Ort. Ist der Tag noch frei, lernen wir uns in einem kostenlosen Videocall kennen.',
	},

	instagram: 'https://www.instagram.com/2026_jetzt/', // laut Waschzettel der Account zum Buch

	// Für Impressum und Datenschutz. Alles vor dem Livegang mit Cindy bestätigen.
	kontakt: {
		strasse: 'Straße und Hausnummer folgen',
		plz: 'PLZ',
		ort: 'Rostock',
		telefon: '+49 176 66372923', // aus dem Waschzettel, fragen ob sie diese Nummer zeigen will
		email: 'deichmann.cindy@web.de', // aus dem Waschzettel
	},
	// Nur wenn Cindy Kleinunternehmerin ist. Sonst die Zeile auf '' setzen, dann verschwindet der Abschnitt.
	umsatzsteuer: 'Kleinunternehmerin gemäß § 19 UStG. Es wird keine Umsatzsteuer berechnet.',
	// Zuständig ist das Bundesland, in dem Cindy ihren Sitz hat. Hier Mecklenburg-Vorpommern.
	aufsicht:
		'Der Landesbeauftragte für Datenschutz und Informationsfreiheit Mecklenburg-Vorpommern, Lennéstraße 1, Schloss, 19053 Schwerin',
};
