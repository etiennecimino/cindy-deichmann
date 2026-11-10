// Alle Inhalte der Seite an einer Stelle. Für eine neue Kundin tauschst du diese Datei und die Bilder aus.
// Alles hier ist ein Entwurf und wird erst nach Cindys Freigabe veröffentlicht.

// Die Fotos liegen in src/assets/fotos. Astro verkleinert sie beim Bauen automatisch.
// Bei jedem Foto steht der Fotograf. Vor dem Livegang muss Cindy bestätigen, dass Fotografen und Paare einverstanden sind.
import profil from '../assets/fotos/profil.jpg';
import bruecke from '../assets/fotos/bruecke.jpg';
import olivenbaum from '../assets/fotos/olivenbaum.jpg';
import olivenhain from '../assets/fotos/olivenhain.jpg';
import pult from '../assets/fotos/pult.jpg';
import wald from '../assets/fotos/wald.jpg';
import sonnenblumen from '../assets/fotos/sonnenblumen.jpg';
import auszug from '../assets/fotos/auszug.jpg';
import cover from '../assets/cover.jpg';

// Fotografen: Name so, wie er unter dem Foto stehen soll, und Link zu ihrer Seite (Wunsch der Fotografen).
// Ohne Link steht nur der Name da. Links nur eintragen, wenn sie von Cindy oder dem Fotografen selbst kommen.
const fotografen = {
	steffi: { name: 'Steffi Jastram photography', link: '' },
	benzelot: { name: 'SirBenzelot', link: 'https://sirbenzelot.com' },
	kubi: { name: 'Kubi photography', link: 'https://www.kubiphotography.com' },
	ruediger: { name: 'Rüdiger Heins', link: '' },
	theatre: { name: 'Theatre of reallife', link: 'https://theatre-of-reallife.com/' },
};

export const site = {
	// Auf false setzen, sobald alle Inhalte da sind. Dann verschwinden das Entwurfsbanner und alle Platzhalter.
	entwurf: true,
	stand: 'November 2026',

	name: 'Cindy Deichmann',
	vorname: 'Cindy',
	rolle: 'Freie Traurednerin',
	ort: 'Rostock',

	hero: {
		anrede: 'Liebe Gäste,',
		satzAnfang: 'heute geht es um',
		notiz: 'Hier stehen bald eure Namen.', // Cindy schreibt einen eigenen Satz, der mehr nach ihr klingt
		einleitung:
			'Ich bin Cindy, freie Traurednerin aus Rostock. Ich schreibe Traureden ohne Vorlage und ohne Leitfaden, nur aus eurer Geschichte. Für Trauungen in ganz Deutschland und Europa.',
		bild: {
			src: profil,
			alt: 'Cindy im rosa Spitzenkleid unter einem Olivenbaum, in den Händen die Ringe',
			foto: fotografen.steffi,
		},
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
		bild: {
			src: bruecke,
			alt: 'Cindy zwischen Braut und Bräutigam auf einer Holzbrücke',
			foto: fotografen.benzelot,
		},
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

	galerie: {
		titel: 'Momente aus meinen Trauungen',
		bilder: [
			{ src: olivenbaum, alt: 'Cindy hält eine Trauung unter alten Olivenbäumen, das Brautpaar sitzt vor ihr', foto: fotografen.steffi },
			{ src: olivenhain, alt: 'Cindy lacht mit einem Brautpaar im Olivenhain', foto: fotografen.kubi },
			{ src: sonnenblumen, alt: 'Ein Brautpaar mit Sonnenblumenstrauß schaut sich verliebt an', foto: fotografen.ruediger },
			{ src: pult, alt: 'Cindy spricht am Pult, im Vordergrund sitzt das Brautpaar', foto: fotografen.theatre },
			{ src: wald, alt: 'Freie Trauung auf einer Lichtung im Wald, die Gäste sitzen in Reihen', foto: fotografen.benzelot },
			{ src: auszug, alt: 'Das frisch getraute Paar zieht jubelnd aus, die Gäste feiern', foto: fotografen.steffi },
		],
	},

	buch: {
		titel: 'Jetzt! bist du allein', // Wie auf dem Cover, von Cindy am 09.11.2026 bestätigt
		cover: {
			src: cover,
			alt: 'Buchcover Jetzt! bist du allein. Pinker Hintergrund mit Europakarte, Reiseroute und dem Wohnmobil',
		},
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
		kaufen: {
			text: 'Ihr bekommt das Buch in jeder Buchhandlung: einfach mit der ISBN bestellen.',
			direkt: 'Oder ihr bestellt es direkt bei mir:', // danach steht die Mailadresse aus kontakt.email
			betreff: 'Bestellung Jetzt! bist du allein',
		},
	},

	lesereise: {
		titel: 'Auf Lesereise mit dem Wohnmobil',
		text: 'Mit dem Jetzt! Wohnmobil fahre ich zu Lesungen in Buchhandlungen, Cafés, Bibliotheken und Kurkliniken. Ich lese, wir kommen ins Gespräch, und danach signiere ich gern euer Buch.',
		link: 'https://boards.com/a/cSHF4.k6jcjn',
		linkText: 'Tourdaten und Tickets',
		veranstalter: 'Ihr möchtet eine Lesung bei euch? Schreibt mir an',
	},

	// Echte Google Bewertungen (alle 5 Sterne), lange Texte gekürzt, Kürzungen mit […] markiert.
	// Nur Vorname und erster Buchstabe vom Nachnamen. Vor dem Livegang mit Cindy klären, ob alle einverstanden sind.
	stimmenTitel: 'Was andere über meine Trauungen sagen',
	stimmen: [
		{
			text: 'Wir durften diese wunderbare Traurednerin inzwischen dreimal in unserer Familie erleben. Jedes einzelne Mal hat sie unsere Erwartungen nicht nur erfüllt, sondern übertroffen. […] Du siehst die Menschen wirklich und verstehst.',
			name: 'Michaela B.',
			rolle: 'Braut 2023, Brautmutter 2025',
		},
		{
			text: 'Cindy hat es geschafft eine Traurede in eine Geschichte zu verwandeln, bei der wir alle gebannt zuhörten, lachen, weinen und schmunzeln konnten. […] Von Anfang bis Ende gibt es diese Rede nur genau ein einziges Mal, nur für uns.',
			name: 'Ein Brautpaar',
			rolle: 'Google Bewertung',
		},
		{
			text: 'Eine freie Trauung mit so viel Gefühl und Persönlichkeit erlebt man wirklich nicht oft. […] Als Hochzeitsplanerin war ich besonders beeindruckt von ihrer Präsenz und ihrem Gespür für Emotionen und Timing.',
			name: 'Jessica S.',
			rolle: 'Hochzeitsplanerin',
		},
		{
			text: 'Ich war vorab etwas skeptisch, ihr so viel Persönliches über mein Töchterchen zu erzählen, aber unser Gespräch war sofort besonders angenehm. […] Und was dann daraus geworden ist … hat mich sehr bewegt.',
			name: 'Caroline J.',
			rolle: 'Brautmutter',
		},
		{
			text: 'Als Hochzeitsfotografen haben wir natürlich schon viele Reden gehört. Diese war wirklich besonders, sie klang eher wie ein Theatermonolog. […] An einer Stelle wurde die Rede sogar von Applaus unterbrochen.',
			name: 'Natalya R.',
			rolle: 'Hochzeitsfotografin, aus dem Englischen übersetzt',
		},
		{
			text: 'Cindy hat die Trauung so wundervoll eröffnet, dass alle Gäste Gänsehaut hatten. Wäre ich nicht schon verheiratet, würde ich Cindy bitten die Traurede zu halten.',
			name: 'Meseret T.',
			rolle: 'Hochzeitsgast',
		},
	] as { text: string; name: string; rolle: string }[],
	googleBewertungen: 'https://www.google.com/maps/place/data=!4m2!3m1!1s0x47ac55c3bb3a8293:0x61b6554e021069ad', // Cindys bestehendes Google Profil "Deine Rednerin - Cindy Deichmann"

	anfrage: {
		titel: 'Ist euer Datum noch frei?',
		text: 'Schickt mir euer Datum und euren Ort. Ist der Tag noch frei, lernen wir uns in einem kostenlosen Videocall kennen.',
	},

	instagram: 'https://www.instagram.com/2026_jetzt/', // laut Waschzettel der Account zum Buch

	// Für Impressum und Datenschutz. Alles vor dem Livegang mit Cindy bestätigen.
	kontakt: {
		strasse: 'Bargeshäger Str. 1',
		plz: '18211',
		ort: 'Admannshagen-Bargeshagen',
		telefon: '+49 176 66372923', // aus dem Waschzettel, fragen ob sie diese Nummer zeigen will
		email: 'deichmann.cindy@web.de', // aus dem Waschzettel
	},
	// Ins Impressum gehört nur eine Umsatzsteuer Identifikationsnummer, falls Cindy eine hat. Sonst bleibt die Zeile leer.
	// Beispiel: 'Umsatzsteuer Identifikationsnummer nach § 27a UStG: DE123456789'
	umsatzsteuer: '',
	// Zuständig ist das Bundesland, in dem Cindy ihren Sitz hat. Hier Mecklenburg-Vorpommern.
	aufsicht:
		'Der Landesbeauftragte für Datenschutz und Informationsfreiheit Mecklenburg-Vorpommern, Lennéstraße 1, Schloss, 19053 Schwerin',
};
