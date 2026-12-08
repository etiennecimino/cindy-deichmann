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
	steffi: { name: 'Steffi Jastram photography', link: 'https://www.steffi-jastram.de/' },
	benzelot: { name: 'SirBenzelot', link: 'https://sirbenzelot.com' },
	kubi: { name: 'Kubi photography', link: 'https://www.kubiphotography.com' },
	ruediger: { name: 'Rüdiger Heins', link: '' },
	theatre: { name: 'Theatre of reallife', link: 'https://theatre-of-reallife.com/' },
};

// Textbausteine für die langen Abschnitte:
// ein Text ist ein normaler Absatz,
// { hervor: '…' } ist eine hervorgehobene Zeile in der Überschriftenschrift,
// { link: '…', ziel: '#anfrage' } ist ein Absatz, der als Link zu einem Abschnitt springt.
export type Block = string | { hervor: string } | { link: string; ziel: string };

export const site = {
	// Auf false setzen, sobald alle Inhalte da sind. Dann verschwinden das Entwurfsbanner und alle Platzhalter.
	entwurf: false,
	stand: 'November 2026',

	name: 'Cindy Deichmann',
	vorname: 'Cindy',
	rolle: 'Freie Traurednerin',
	ort: 'Rostock',

	// Texte ab hier von Cindy, Stand 23.11.2026 (Word Datei „Cindy_Texte_zum_Bearbeiten_1“). Wortlaut von ihr, nicht umschreiben.
	slogan: 'weil eure Geschichte RedensWert ist',

	hero: {
		anrede: ['Liebe', 'lieber'], // Reihenfolge laut Cindy (26.11.2026), danach je eine Lücke für die Namen
		notiz: 'hier stehen bald eure Namen',
		moment: { hervor: 'JETZT', rest: 'ist euer Moment!' },
		// Wechselnde Wörter mit Herzschlag. Vorschlag nach dem Briefing (mutig, Überraschung, einzigartig), Cindy entscheidet die Wörter.
		wechsel: { vorne: 'Eure Trauung wird', woerter: ['einzigartig.', 'überraschend.', 'mutig.', 'unvergesslich.'] },
		einleitung: 'Keine Trauung von der Stange. Keine Geschichte wie jede andere. Und garantiert keine Rede, die ihr kommen seht!',
		ort: 'Ich bin da, wo ihr heiratet: deutschlandweit und europaweit.',
		bild: {
			src: profil,
			alt: 'Cindy im rosa Spitzenkleid unter einem Olivenbaum, in den Händen die Ringe',
			foto: fotografen.steffi,
		},
	},

	// Fortsetzung des Einstiegs direkt unter dem Startbereich
	einstieg: [
		'Ihr habt eure ganz eigene Geschichte geschrieben. Mit großen Gefühlen, kleinen Katastrophen, verrückten Zufällen und all den Momenten, die euch zu dem Paar gemacht haben, das ihr heute seid.',
		'Und jetzt soll diese Geschichte erzählt werden?',
		{ hervor: 'Aber bitte nicht irgendwie!' },
		'Ich bin Cindy. Ich liebe Menschen, ihre Geschichten und die Überraschungen, die das Leben schreibt.',
		'Ich höre zu. Ich frage nach. Ich entdecke Dinge, die ihr vielleicht selbst längst vergessen habt. Und daraus entsteht etwas, das es nur ein einziges Mal gibt:',
		{ hervor: 'Eure Trauung. Eure Geschichte. Euer unvergesslicher Moment.' },
		'Mit Herz, Humor, Tiefgang und garantiert ohne Schubladendenken.',
		{ hervor: 'Weil eure Geschichte RedensWert ist.' },
		{ link: 'Neugierig? Dann sollten wir uns kennenlernen!', ziel: '#anfrage' },
	] as Block[],

	besonders: {
		vorab: 'Eine freie Trauung? Kann jeder.',
		titel: 'Eure Geschichte erzählen? Das ist eine andere Nummer!',
		bloecke: [
			'Mal ehrlich: Wer braucht schon eine Traurede, bei der die Gäste nach fünf Minuten verstohlen auf die Uhr schauen?',
			{ hervor: 'Ihr ganz bestimmt nicht!' },
			'Eure Geschichte hat schließlich alles, was eine gute Geschichte braucht. Überraschende Wendungen, große Gefühle, kleine Dramen, jede Menge Humor und mindestens zwei Hauptdarsteller, die sich irgendwann gedacht haben: „Mit dir könnte das was werden!“',
			'Und genau da komme ich ins Spiel.',
			'Ich will nicht nur wissen, wann und wo ihr euch kennengelernt habt. Ich will wissen, was euch zum Lachen bringt. Welche kleinen Macken ihr am anderen liebt. Welche Herausforderungen ihr gemeinsam gemeistert habt. Und welche Geschichten eure Freunde erzählen würden, wenn ihr gerade nicht im Raum wärt.',
			'Ich höre zu, frage nach und lese auch mal zwischen den Zeilen.',
			'Dann wird aus euren Erinnerungen eine Geschichte, die selbst euch noch überraschen kann.',
			'Eine Geschichte, bei der eure Gäste lachen, mitfühlen, vielleicht ein Tränchen verdrücken und am Ende sagen:',
			{ hervor: '„Das war so typisch für die beiden!“' },
			'Denn genau darum geht es.',
			'Nicht um irgendeine schöne Trauung.',
			{ hervor: 'Sondern um eure.' },
		] as Block[],
	},

	// Ablauf: Cindys Text, gegliedert in Schritte. Die Schrittüberschriften sind ihre eigenen Sätze.
	ablauf: {
		titel: 'Und wie wird aus unserer Geschichte eine Trauung?',
		einleitung: 'Ganz einfach: Wir lernen uns kennen. Und dann wird’s interessant!',
		schritte: [
			{
				titel: 'Zuerst beschnuppern wir uns.',
				text: [
					'Ganz unverbindlich. Ich erzähle euch, wie ich arbeite. Und wir finden heraus, ob die Chemie stimmt.',
					'Denn mal ehrlich: Ihr solltet eure Geschichte niemandem anvertrauen, bei dem ihr euch nicht rundum wohlfühlt.',
				],
			},
			{
				titel: 'Dann wird’s persönlich. Richtig persönlich!',
				text: [
					'Ich stelle Fragen. Viele Fragen. Manche sind ganz einfach, andere bringen euch vielleicht zum Grübeln. Und bei einigen werdet ihr euch fragen, was das jetzt eigentlich mit eurer Trauung zu tun hat.',
					'Vertraut mir. Ich habe einen Plan!',
					'Ich sammle Erinnerungen, entdecke Zusammenhänge und finde die kleinen Geschichten hinter den großen Ereignissen.',
				],
			},
			{
				titel: 'Und dann passiert etwas Wunderbares.',
				text: [
					'Aus all diesen Puzzleteilen entsteht eure ganz persönliche Traurede.',
					'Keine Vorlage. Kein Baukasten. Keine austauschbaren Liebessprüche.',
					'Sondern eine Geschichte voller Leben, Liebe, Humor und Überraschungen.',
				],
			},
			{
				titel: 'Und am großen Tag?',
				text: ['Da dürft ihr einfach da sein. Lachen. Weinen. Staunen. Euch anschauen und vielleicht denken: „Woher weiß die das denn jetzt schon wieder?“'],
			},
		],
		schluss: ['Ich kümmere mich um die Worte.', 'Ihr kümmert euch ums Verliebtsein.', 'Deal?'],

		immerDabei: [
			{ titel: 'Beratung', text: 'zu Ablauf, Dauer, Musik, Eheversprechen und dazu, wie ihr eure Gäste einbindet.' },
			{ titel: 'Ablaufplan', text: 'für eure Location und alle Dienstleister.' },
			{ titel: 'Erreichbar', text: 'in der ganzen Vorbereitung per Anruf, WhatsApp oder Mail.' },
			{ titel: 'Am Tag selbst', text: 'bin ich früh da, stimme mich mit den Dienstleistern ab und begrüße eure Gäste.' },
		],
	},

	ueberMich: {
		titel: 'Ach übrigens … ich bin Cindy!',
		unterzeile: 'Wortverliebt. Menschenbegeistert. Und manchmal eine ziemlich große Überraschung!',
		bild: {
			src: bruecke,
			alt: 'Cindy zwischen Braut und Bräutigam auf einer Holzbrücke',
			foto: fotografen.benzelot,
		},
		bloecke: [
			'Ich glaube, das Leben schreibt die besten Geschichten. Manchmal romantisch, manchmal chaotisch, manchmal so verrückt, dass man sie sich gar nicht ausdenken könnte.',
			'Und ich liebe sie alle!',
			'Ich liebe Menschen, die ihren eigenen Weg gehen. Paare, die über sich selbst lachen können. Geschichten, die nicht immer geradeaus verlaufen. Und diese kleinen Augenblicke, in denen plötzlich etwas ganz Großes steckt.',
			'Ich bin neugierig. Ich stelle Fragen, bei denen ihr vielleicht erst einmal die Augenbrauen hochzieht.',
			'Aber keine Sorge: Ich will euch nicht aus der Reserve locken, um euch vorzuführen.',
			'Ich möchte euch kennenlernen. Wirklich kennenlernen.',
			'Denn nur dann kann ich eure Geschichte so erzählen, dass sie nicht einfach schön klingt, sondern sich nach euch anfühlt.',
			'Und ja, ich schreibe auch Bücher. Offenbar reichen mir die Geschichten des echten Lebens noch nicht ganz.',
			'Aber am allerliebsten stehe ich vor zwei Menschen, die sich entschieden haben, ihren Weg gemeinsam weiterzugehen.',
			'Und darf ihre Geschichte erzählen.',
			'Mit Herz. Mit Humor. Mit Haltung. Und immer mit einer ordentlichen Portion Cindy.',
			{ hervor: 'Denn austauschbar können andere.' },
		] as Block[],
		// Liste vom 17.11.2026, im Text vom 23.11. nicht enthalten. Bleibt, bis Cindy etwas anderes sagt.
		dingeTitel: 'Ein paar Fakten über mich',
		dinge: [
			'ich habe das Meer in mir',
			'Fantasie und Humor sind meine Satzbaumeister',
			'Früher Vogel und Nachteule',
			'spontan, furchtlos und abenteuerlustig',
			'kreative Lösungsfinderin',
			'Wunscherfüllerin beim ASB‑Wünschewagen',
			'mittlerweile auch Autorin, das nächste Buch ist schon im Entstehen',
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
			direkt: 'Oder ihr bestellt es direkt bei mir:',
		},
		// Formular für die Bestellung direkt bei Cindy. Es ist eine unverbindliche Anfrage, Cindy meldet sich per Mail.
		formular: {
			signieren: 'Für wen darf ich es signieren?', // Cindys Wortlaut
			hinweis: 'Das ist eine unverbindliche Bestellanfrage. Ich melde mich per Mail bei euch, mit allem Weiteren zu Versand und Bezahlung.',
			knopf: 'Bestellanfrage senden',
			danke: 'Danke für eure Bestellanfrage! Ich melde mich per Mail bei euch, mit allem Weiteren zu Versand und Bezahlung.',
		},
	},

	lesereise: {
		titel: 'Auf Lesereise mit dem Wohnmobil',
		text: 'Mit dem Jetzt! Wohnmobil fahre ich zu Lesungen in Buchhandlungen, Cafés, Bibliotheken und Kurkliniken. Ich lese, wir kommen ins Gespräch, und danach signiere ich gern euer Buch.',
		link: 'https://boards.com/a/cSHF4.k6jcjn',
		linkText: 'Tourdaten und Tickets',
		veranstalter: 'Ihr möchtet eine Lesung bei euch? Schreibt mich an:',
	},

	ruhepunkt: {
		titel: 'Und plötzlich wird es ganz still …',
		bloecke: [
			'Gerade wurde noch gelacht.',
			'Vielleicht hat jemand verstohlen eine Träne weggewischt. Vielleicht hat sich jemand vor Lachen kaum noch eingekriegt.',
			'Und dann ist da plötzlich dieser eine Moment.',
			{ hervor: 'Ein Blick. Ein Satz. Eine Erinnerung.' },
			{ hervor: 'Und auf einmal wird es still.' },
			'Nicht, weil niemand mehr etwas zu sagen hätte.',
			'Sondern weil gerade alle dasselbe fühlen.',
			'Das ist es, was ich an freien Trauungen so liebe.',
			'Diese Augenblicke, die niemand planen kann. Die einfach entstehen, weil Menschen sich wiedererkennen. In einer Geschichte, in einem Gefühl, in einem einzigen Satz.',
			'Ich kann euch nicht versprechen, dass bei eurer Trauung kein Auge trocken bleibt.',
			'Ich kann euch auch nicht versprechen, dass niemand laut loslacht, obwohl er eigentlich ganz feierlich sein wollte.',
			'Aber ich kann euch versprechen, dass ich eure Geschichte mit der Aufmerksamkeit, dem Respekt und der Liebe behandle, die sie verdient.',
			'Denn am Ende erinnert sich vielleicht nicht jeder an jedes einzelne Wort.',
			{ hervor: 'Aber daran, wie es sich angefühlt hat.' },
		] as Block[],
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
	// Hinweis, woher die Bewertungen stammen und ob sie geprüft werden (§ 5b Abs. 3 UWG). Cindy muss den zweiten Satz bestätigen.
	stimmenHinweis: 'Auszüge aus Google Bewertungen zu meinem Profil „Deine Rednerin“. Alle stammen von Menschen, die bei einer meiner Trauungen dabei waren.',
	googleBewertungen: 'https://www.google.com/maps/place/data=!4m2!3m1!1s0x47ac55c3bb3a8293:0x61b6554e021069ad', // Cindys bestehendes Google Profil "Deine Rednerin - Cindy Deichmann"
	googleBewerten: 'https://g.page/r/Ca1pEAJOVbZhEBM/review', // öffnet bei Google direkt das Fenster zum Bewerten (aus Cindys Profil, „Nach Rezensionen fragen“)

	anfrage: {
		titel: 'Genug von mir. Jetzt will ich eure Geschichte hören!',
		bloecke: [
			{ hervor: 'Ihr habt bis hierhin gelesen?' },
			'Dann scheint die Chemie ja schon mal nicht ganz verkehrt zu sein!',
			'Vielleicht habt ihr beim Lesen geschmunzelt. Vielleicht gedacht: „Die ist ja ein bisschen verrückt!“',
			'Stimmt. Ein bisschen.',
			'Aber vor allem bin ich neugierig auf euch!',
			'Auf eure Geschichte. Eure Pläne. Eure verrückten Ideen. Und auf all das, was eure Liebe so besonders macht.',
			'Ihr müsst noch nicht wissen, wie eure Trauung aussehen soll. Ihr müsst auch keine perfekten Antworten auf meine Fragen haben.',
			'Ihr müsst einfach nur ihr selbst sein.',
			'Den Rest finden wir gemeinsam heraus.',
			'Also, worauf wartet ihr?',
			'Schreibt mich an. Ruft mich an. Erzählt mir von euch!',
			'Ich freue mich darauf, euch kennenzulernen.',
		] as Block[],
		gruss: 'Eure Cindy',
	},


	instagram: 'https://www.instagram.com/2026_jetzt/', // laut Waschzettel der Account zum Buch

	// Für Impressum und Datenschutz. Alles vor dem Livegang mit Cindy bestätigen.
	kontakt: {
		strasse: 'Bargeshäger Str. 1',
		plz: '18211',
		ort: 'Admannshagen-Bargeshagen',
		telefon: '+49 176 66372923', // aus dem Waschzettel, fragen ob sie diese Nummer zeigen will
		email: 'deichmann.cindy@web.de', // aus dem Waschzettel
		// Link zu Cindys Calendly Seite (zum Beispiel https://calendly.com/name/kennenlernen). Nur verlinkt, nicht eingebettet: kein Cookie Banner nötig.
		// Leer: im Entwurf erscheint ein Platzhalter, live wird nichts angezeigt.
		calendly: 'https://calendly.com/ccindy-deichmann/erstes-kennenlernen-mit-cindy-von-trauteam',
	},
	// Ins Impressum gehört nur eine Umsatzsteuer Identifikationsnummer, falls Cindy eine hat. Sonst bleibt die Zeile leer.
	// Beispiel: 'Umsatzsteuer Identifikationsnummer nach § 27a UStG: DE123456789'
	umsatzsteuer: '',
	// Zuständig ist das Bundesland, in dem Cindy ihren Sitz hat. Hier Mecklenburg-Vorpommern.
	aufsicht:
		'Der Landesbeauftragte für Datenschutz und Informationsfreiheit Mecklenburg-Vorpommern, Lennéstraße 1, Schloss, 19053 Schwerin',
};
