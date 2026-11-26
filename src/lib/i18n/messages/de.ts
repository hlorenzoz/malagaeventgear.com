import type { Messages } from './en.ts';

const t = {
	// Navigation
	nav: {
		equipment: 'Ausrüstung',
		packages: 'Pakete',
		blog: 'Blog',
		contact: 'Kontakt',
		bookNow: 'Jetzt buchen',
		blogInEnglish: 'Blog (auf Englisch)',
		language: 'Sprache',
		breadcrumbs: 'Breadcrumbs',
		brand: 'Malaga Event Gear',
		toggleTheme: 'Farbschema wechseln',
		openMenu: 'Navigationsmenü öffnen'
	},
	// Language notices (CLAUDE.md, "Idiomas soportados")
	notices: {
		// Shown on pages in a language MEG does not answer in (every locale but en and es)
		serviceLanguages: 'Wir antworten auf Englisch oder Spanisch.',
		// Top of every translated legal page
		legalTranslation:
			'Dies ist eine Übersetzung. Bei Abweichungen von der englischen Version gilt die englische Version.',
		readEnglish: 'Englische Version lesen'
	},
	// Breadcrumb names, keyed by English path segment (see i18n/breadcrumbs.ts)
	crumbs: {
		home: 'Startseite',
		packages: 'Pakete',
		blog: 'Blog',
		categories: 'Kategorien',
		category: 'Kategorie',
		author: 'Autor',
		contact: 'Kontakt',
		'about-us': 'Über uns',
		faq: 'FAQ',
		'privacy-policy': 'Datenschutzerklärung',
		'terms-of-service': 'AGB',
		'cookie-policy': 'Cookie-Richtlinie',
		gdpr: 'DSGVO',
		'meet-the-team': 'Unser Team',
		equipment: 'Ausrüstung',
		sitemap: 'Sitemap',
		'thank-you': 'Vielen Dank'
	},
	hero: {
		span: 'Für alle Arten von Veranstaltungen',
		titlePart1: 'Verleih von',
		titleGradient: 'Veranstaltungstechnik',
		titlePart2: 'in Malaga',
		subtitle:
			'Erleben Sie glasklaren Klang und beeindruckendes Licht mit unserer erstklassigen Technik. Perfekt für Hochzeiten, Firmenevents und exklusive Feiern an der Costa del Sol.',
		viewPricing: 'Preise ansehen',
		contactUs: 'Kontaktieren Sie uns'
	},
	bento: {
		card1Title: '#1 Reibungsloser Aufbau',
		card1Text:
			'Engagierter technischer Support sorgt dafür, dass Ihre Veranstaltung von Anfang bis Ende sorgenfrei abläuft.',
		card2Title: '#2 Maßgeschneiderte Pakete',
		card2Text:
			'Flexible Mietpakete, die perfekt zu jeder Veranstaltungsgröße, jedem Veranstaltungsort und jedem Budget passen.',
		card3Title: '#3 Modernste Technik',
		card3Text:
			'Genießen Sie hochmoderne Veranstaltungstechnik, die die visuelle und klangliche Qualität Ihrer Produktion aufwertet.'
	},
	overview: {
		badge: 'Auf einen Blick',
		sellQ: 'Was bieten wir an?',
		sellA:
			'Wir vermieten hochwertige Veranstaltungstechnik (professionelle Beschallungsanlagen, Bühnenbeleuchtung, Beamer und Leinwände) für Events in ganz Malaga, Spanien, und an der Costa del Sol, inklusive Lieferung, Aufbau und technischem Support vor Ort.',
		whoQ: 'Für wen ist das gedacht?',
		whoA: 'Für Paare, die eine Hochzeit planen, Unternehmen, die Konferenzen und Firmenevents veranstalten, und alle, die eine Party oder private Feier mit einwandfreiem Klang und Licht ausrichten wollen, ohne die Technik selbst zu kaufen.',
		costQ: 'Was kostet das?',
		costA:
			'Festpreispakete ohne versteckte Kosten, passend zur Größe Ihrer Veranstaltung, plus individuelle Angebote für größere Produktionen.',
		costFrom: 'Ab',
		howQ: 'Wie funktioniert das?',
		howA: 'Vier einfache Schritte: Paket auswählen, Angebot anfordern, wir bestätigen und bereiten Ihre Technik vor, und unser Team liefert und baut am Tag Ihrer Veranstaltung alles auf.'
	},
	impact: {
		title: 'Unsere Zahlen',
		since: 'Seit {year}',
		industry: 'In der AV-Branche',
		clients: 'Zufriedene Kunden',
		rating: 'Google-Bewertung ({n} Rezensionen)'
	},
	categories: {
		badge: 'Erstklassige Technik',
		title: 'Verfügbare Kategorien',
		soundTitle: 'Beschallungsanlagen',
		soundText:
			'Glasklarer Sound für intime Hochzeiten oder große Firmenkonferenzen, mit Lautsprechern und Subwoofern der Serie HK Audio PR:O und Mikrofonen von Audix, darunter Funkmikrofone und Schwanenhalsmikrofone.',
		lightTitle: 'Beleuchtung',
		lightText:
			'Licht für die passende Atmosphäre an Ihrem Veranstaltungsort, mit den Lichtleisten Eurolite LED KLS-200 und Scheinwerfern von ADJ: einem Fresnel Encore FRI50Z und dem kabellosen Set Element H6 zum Anstrahlen von Wänden.',
		visualTitle: 'Beamer & Leinwände',
		visualText:
			'Scharfe Bilder für Präsentationen mit Wirkung, mit den Beamern Vivitek D5 (3000 Lumen) und Christie LX505 (5000 Lumen) sowie dem Umschalter Kramer VP-731 für mehrere Signalquellen.',
		fxTitle: 'Nebelmaschine',
		fxText:
			'Sorgen Sie mit unserer professionellen Nebelmaschine Martin Magnum 650 für Atmosphäre auf Ihrer Tanzfläche oder Bühne.',
		bookEquipment: 'Pakete buchen',
		viewEquipment: 'Unsere gesamte Ausrüstung ansehen'
	},
	pricing: {
		badge: 'Transparente Preise',
		title: 'Maßgeschneiderte Pakete für jede Veranstaltung',
		subtitle:
			'Wählen Sie aus unseren flexiblen Mietpaketen, die perfekt zu jeder Veranstaltungsgröße und jedem Budget passen. Unser Team in Malaga, Spanien, macht die Planung einfach!',
		includes: 'Enthält:',
		includedServices: 'Enthaltene Leistungen:',
		optional: 'Optional:',
		check: 'Verfügbarkeit prüfen',
		mostPopular: 'Am beliebtesten',
		from: 'Ab',
		plusVat: '(zzgl. {vat} MwSt.)',
		plusVatShort: '(zzgl. MwSt.)',
		bookPack: 'Buchen'
	},
	filters: {
		title: 'Filter',
		clearAll: 'Alle löschen',
		resetFilters: 'Filter zurücksetzen',
		showingResults: '{visible} von {total} Paketen werden angezeigt',
		noResults: 'Kein Paket passt zu Ihren Filtern. Setzen Sie einfach einige Filter zurück!',
		openFilters: 'Filter',
		done: 'Ergebnisse anzeigen',
		purpose: 'Veranstaltungsart',
		capacity: 'Veranstaltungsgröße',
		price: 'Budget',
		equipment: 'Enthaltene Technik',
		extras: 'Optionale Extras',
		sortBy: 'Sortieren nach',
		party: 'Partys',
		wedding: 'Hochzeiten',
		corporate: 'Firmenevents',
		presentation: 'Präsentationen',
		meeting: 'Meetings',
		small: 'Klein (bis 50 Gäste)',
		medium: 'Mittel (51 bis 80 Gäste)',
		large: 'Groß (80+ Gäste)',
		priceLow: 'Bis {price:budgetLow}',
		priceMid: '{price:budgetLow} bis {price:budgetHigh}',
		priceHigh: '{price:budgetHigh} und mehr',
		transport: 'Transport & Aufbau',
		screen: 'Leinwand / Display',
		sound: 'Beschallungsanlage',
		microphone: 'Mikrofone',
		lighting: 'Ambientebeleuchtung',
		technician: 'Techniker vor Ort',
		projector: 'Beamer',
		smokeMachine: 'Nebelmaschine',
		technicalAssistant: 'Technischer Assistent',
		lectern: 'Rednerpult',
		staging: 'Bühnenpodest',
		recommended: 'Empfohlen',
		priceAsc: 'Preis: aufsteigend',
		priceDesc: 'Preis: absteigend'
	},
	contact: {
		badge: 'Sofortige Antwort rund um die Uhr',
		title: 'Kontaktieren Sie uns',
		subtitle:
			'Bereit, Ihre Veranstaltung aufzuwerten? Kontaktieren Sie unser technisches Team in Malaga, Spanien: Wir erstellen Ihnen ein maßgeschneidertes Angebot, prüfen die Verfügbarkeit der Technik und beraten Sie fachkundig.',
		detailsTitle: 'Kontaktdaten',
		phone: 'Telefon',
		whatsapp: 'WhatsApp',
		email: 'E-Mail',
		location: 'Standort',
		hours: 'Öffnungszeiten',
		hoursText: 'Technischer Support und Logistik 24 Stunden am Tag, 7 Tage die Woche.',
		reqTitle: 'Angebot anfordern',
		formName: 'Vollständiger Name *',
		formEmail: 'E-Mail-Adresse *',
		formPhone: 'Telefonnummer',
		formDate: 'Veranstaltungsdatum',
		formType: 'Art der Veranstaltung',
		formTypeWedding: 'Hochzeit / Feier',
		formTypeCorporate: 'Firmenveranstaltung',
		formTypeParty: 'Private Party',
		formTypeMice: 'Konferenz / MICE',
		formTypeOther: 'Sonstige Veranstaltung',
		formMessage: 'Details zur Veranstaltung & technische Anforderungen *',
		formSubmit: 'Anfrage senden',
		formSubmitting: 'Wird gesendet...',
		formRequiredError: 'Bitte füllen Sie alle Pflichtfelder aus.',
		formErrorSubmit:
			'Beim Senden Ihrer Anfrage ist etwas schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt eine E-Mail.',
		formErrorTurnstile: 'Sicherheitsprüfung fehlgeschlagen. Bitte versuchen Sie es erneut.',
		formErrorRateLimited:
			'Zu viele Anfragen. Bitte warten Sie einige Minuten und versuchen Sie es erneut.',
		lockedFieldNote:
			'Automatisch aus einem Fehler erzeugt. Dieses Feld kann nicht bearbeitet werden.',
		errorPrefillMessage:
			'Hallo, ich habe auf Ihrer Website eine Paketanfrage gesendet, aber die Bestätigungs-E-Mail konnte nicht zugestellt werden. Könnten Sie bitte bestätigen, dass Sie meine Anfrage erhalten haben? Referenz: {ref}',
		errorDetailsHeader: 'Übermittelte Details:',
		errorDetailSource: 'Formular-URL',
		errorDetailName: 'Name',
		errorDetailEmail: 'E-Mail',
		errorDetailPhone: 'Telefon',
		errorDetailDate: 'Veranstaltungsdatum',
		errorDetailPackage: 'Paket',
		errorDetailComments: 'Anmerkungen',
		successTitle: 'Angebot angefordert!',
		successText1: 'Hallo',
		successText2:
			'wir haben Ihre Anfrage erfolgreich erhalten. Unser technisches Team in Malaga wird sie prüfen und Sie so schnell wie möglich per E-Mail kontaktieren (',
		successText3: ').',
		successButton: 'Weitere Anfrage senden',
		faqTitle: 'Häufig gestellte Fragen'
	},
	packages: {
		badge: 'Beliebte Pakete',
		title: 'Wählen Sie Ihr perfektes Paket',
		subtitle:
			'Maßgeschneidert für jeden Anlass. Alle Pakete beinhalten Transport, Aufbau und technischen Support vor Ort.',
		enquire: 'Angebot anfordern'
	},
	process: {
		badge: 'So funktioniert es',
		title: 'Ihre Veranstaltung in 4 einfachen Schritten',
		s1Title: 'Paket auswählen',
		s1Desc:
			'Sehen Sie sich unsere Pakete an und wählen Sie das passende für Größe und Stil Ihrer Veranstaltung.',
		s2Title: 'Angebot anfordern',
		s2Desc:
			'Füllen Sie unser kurzes Formular aus. Wir antworten so schnell wie möglich mit allen Informationen zur Verfügbarkeit.',
		s3Title: 'Bestätigen & planen',
		s3Desc:
			'Unser Team bestätigt Logistik, Zugang zum Veranstaltungsort und jedes technische Detail.',
		s4Title: 'Genießen Sie Ihre Veranstaltung',
		s4Desc:
			'Wir liefern, bauen alles auf und testen es, und holen es nach Ihrer Veranstaltung wieder ab. Null Stress für Sie.'
	},
	pricingPreview: {
		badge: 'Transparente Preise',
		title: 'Einfache Preise, alles inklusive',
		subtitle:
			'Keine versteckten Kosten. Transport, Aufbau und technischer Support immer inklusive.',
		viewAll: 'Alle Pakete ansehen'
	},
	faq: {
		badge: 'FAQ',
		title: 'Häufig gestellte Fragen'
	},
	testimonials: {
		badge: 'Kundenbewertungen',
		title: 'Echte Geschichten aus echten Veranstaltungen',
		subtitle: 'Verifizierte Google-Bewertungen von Kunden von der gesamten Costa del Sol.',
		ratingLabel: 'AUSGEZEICHNET',
		basedOn: 'Basierend auf {n} Bewertungen',
		poweredBy: 'Unsere neuesten Bewertungen',
		readMore: 'Mehr lesen',
		readLess: 'Weniger lesen',
		seeAll: 'Alle Bewertungen ansehen',
		prevAria: 'Vorherige Bewertung',
		nextAria: 'Nächste Bewertung',
		outOfFiveStars: 'von 5 Sternen'
	},
	leadForm: {
		title: 'Sichern Sie sich Ihren Veranstaltungstermin',
		subtitle: 'Füllen Sie das Formular aus und wir melden uns so schnell wie möglich bei Ihnen.',
		nameLabelInput: 'Vollständiger Name *',
		emailLabelInput: 'E-Mail-Adresse *',
		phoneLabelInput: 'Telefon / WhatsApp *',
		eventDateLabel: 'Veranstaltungsdatum *',
		commentsLabel: 'Fragen oder Anmerkungen',
		commentsPlaceholder:
			'Erzählen Sie uns von Ihrer Veranstaltung: Veranstaltungsort, Anzahl der Gäste, besondere Anforderungen...',
		submitBtn: 'Verfügbarkeit prüfen',
		submitting: 'Wird gesendet...',
		errorRequired: 'Dieses Feld ist erforderlich.',
		errorEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
		errorPhone: 'Bitte geben Sie eine gültige Telefonnummer ein.',
		errorDateFuture: 'Das Veranstaltungsdatum muss in der Zukunft liegen.',
		errorMinLength: 'Mindestens 2 Zeichen erforderlich.',
		errorMaxLength: 'Maximal 1000 Zeichen erlaubt.',
		errorHoneypot: 'Spam erkannt.',
		noCardRequired: 'Keine Kreditkarte erforderlich, um die Verfügbarkeit zu prüfen',
		quickResponseNote: 'Antwort so schnell wie möglich',
		errorSubmit:
			'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder kontaktieren Sie uns direkt.',
		errorTurnstile: 'Sicherheitsprüfung fehlgeschlagen. Bitte versuchen Sie es erneut.',
		errorRateLimited:
			'Zu viele Anfragen. Bitte warten Sie einige Minuten und versuchen Sie es erneut.',
		emailFailTitle: 'Ihre Bestätigung konnte nicht gesendet werden',
		emailFailBody:
			'Ihre Anfrage wurde gespeichert, aber unser E-Mail-System konnte sie nicht senden. Bitte kontaktieren Sie unser Team direkt, damit Ihre Anfrage nicht verloren geht.',
		emailFailAction: 'Team kontaktieren',
		emailFailDismiss: 'Schließen',
		countryCode: 'Landesvorwahl',
		responseTime: 'Wir antworten so schnell wie möglich',
		trustBadge: '{clients} zufriedene Kunden vertrauen uns'
	},
	thankYou: {
		headline: 'Vielen Dank! Ihre Anfrage ist unterwegs.',
		subheadline: 'Wir haben Ihre Anfrage erhalten und melden uns so schnell wie möglich bei Ihnen.',
		responseTime: 'Erwartete Antwortzeit: so schnell wie möglich',
		backToPackages: 'Alle Pakete durchsuchen',
		whatsappCta: 'Oder kontaktieren Sie uns jetzt über WhatsApp',
		leadLabel: 'Referenz'
	},
	gallery: {
		titleHome: 'Eventorte und Ideen',
		titlePackage: '{pack}: Orte und Ideen'
	},
	googleMap: {
		badge: 'Standort & Google-Profil',
		title: 'Finden Sie uns bei Google',
		subtitle:
			'Besuchen Sie unser offizielles Google-Unternehmensprofil oder sehen Sie unseren Standort in Malaga.',
		viewOnGoogle: 'Auf Google Maps ansehen',
		mapTitle: 'Malaga Event Gear: Google-Unternehmensprofil'
	},
	footer: {
		brandSubtitle:
			'Verleih von hochwertiger Beschallung, Beleuchtung und Leinwänden für exklusive Veranstaltungen in Malaga und an der Costa del Sol. Modernste Technik und maßgeschneiderter technischer Support.',
		usefulLinks: 'Nützliche Links',
		home: 'Startseite',
		packages: 'Pakete',
		blog: 'Blog',
		news: 'Neuigkeiten',
		categories: 'Kategorien',
		aboutUs: 'Über uns',
		meetTheTeam: 'Unser Team',
		contactUs: 'Kontaktieren Sie uns',
		termsOfService: 'AGB',
		privacyPolicy: 'Datenschutzerklärung',
		cookiePolicy: 'Cookie-Richtlinie',
		gdpr: 'DSGVO',
		faq: 'FAQ',
		sitemap: 'Sitemap',
		servicePackages: 'Servicepakete',
		localAddress: 'Lokale Adresse',
		listings: 'Einträge',
		onlinePresence: 'Onlinepräsenz',
		moreInformation: 'Weitere Informationen',
		moreInfoText:
			'Benötigen Sie weitere Details? Kontaktieren Sie uns für Informationen zu unserem Technikverleih, unseren Preisen und der Verfügbarkeit.',
		tel: 'Tel',
		clickToChat: 'Zum Chatten klicken',
		emails: 'E-Mails',
		forHire: 'Für Buchungen',
		forContact: 'Für Anfragen',
		forLegal: 'Für rechtliche Fragen',
		allRightsReserved: 'Alle Rechte vorbehalten.',
		developedBy: 'Entwickelt von',
		lorenzozTitle: 'Lorenzoz Agency: Webentwicklungsagentur und Unternehmenslösungen',
		mailAriaLabel: 'E-Mail senden',
		callAriaLabel: 'Malaga Event Gear anrufen: {phone}'
	},
	blog: {
		newsBadge: 'Neuigkeiten',
		byAuthor: 'Von',
		updated: 'Aktualisiert',
		shareInlineLabel: 'Teilen:',
		shareSidebarLabel: 'TEILEN',
		shareDrawerTitle: 'Diesen Beitrag teilen',
		copiedShort: 'Kopiert!',
		copiedExclaim: 'Kopiert!',
		copyShort: 'Link kopieren',
		copyLink: 'Link kopieren',
		shareOnAria: 'Auf {network} teilen',
		copyLinkAria: 'Link in die Zwischenablage kopieren',
		openSharingAria: 'Optionen zum Teilen öffnen',
		closeSharingAria: 'Optionen zum Teilen schließen',
		tweetLabel: 'Tweet',
		tweetAria: 'Diese Auswahl twittern',
		packagesSidebarAria: 'Seitenleiste mit Veranstaltungspaketen',
		tocSidebarAria: 'Seitenleiste mit Inhaltsverzeichnis'
	},
	blogStructure: {
		faqHeadings: ['Häufige Fragen', 'Häufig gestellte Fragen', 'FAQ', 'FAQs'],
		overviewHeadings: ['Kurzüberblick', 'Überblick', 'Auf einen Blick'],
		highlightsHeadings: ['Das Wichtigste', 'Die wichtigsten Punkte', 'Highlights'],
		testimonialsHeadings: ['Kundenstimmen', 'Erfahrungsberichte', 'Bewertungen'],
		tocHeadings: ['Inhaltsverzeichnis', 'Inhalt'],
		inThisArticle: 'In diesem Artikel',
		tocAria: 'Inhaltsverzeichnis',
		faqAria: 'Häufig gestellte Fragen'
	},
	postCta: {
		aria: 'Paketempfehlung für Ihre Veranstaltung',
		headline: {
			wedding: 'Sie planen eine Hochzeit in Malaga?',
			'basic-mice': 'Sie organisieren eine Firmenveranstaltung?',
			mice: 'Sie brauchen erstklassige MICE-Veranstaltungstechnik?',
			'product-presentation': 'Sie stellen ein Produkt vor oder planen eine Präsentation?',
			eco: 'Sie planen eine private Feier?'
		},
		subline: {
			wedding: 'Das {name}: professioneller Sound und romantisches Licht für Ihren großen Tag.',
			'basic-mice':
				'Das {name}: klare Ton- und Bildtechnik für Vorstandssitzungen und Konferenzen.',
			mice: 'Das {name}: hochwertiges LED-Display, Beschallung und ein Techniker vor Ort.',
			'product-presentation':
				'Das {name}: lichtstarker Projektor, Leinwand und Ton für eindrucksvolle Präsentationen.',
			eco: 'Das {name}: guter Sound und stimmungsvolles Licht für bis zu {guests} Gäste.'
		},
		priceFrom: 'Ab {price}',
		viewPackage: 'Zum {name}',
		freeQuote: 'Kostenloses Angebot anfordern'
	},
	packagesRail: {
		title: 'Unsere Pakete',
		aria: 'Veranstaltungspakete',
		priceFrom: 'ab {price}'
	},
	whatsapp: {
		chatWithUs: 'Chatten Sie mit uns'
	},
	errorPage: {
		notFoundHeading: 'Seite nicht gefunden',
		genericHeading: 'Etwas ist schiefgelaufen',
		notFoundBody:
			'Die gesuchte Seite existiert nicht mehr oder wurde verschoben. Versuchen Sie es von der Startseite aus oder kontaktieren Sie uns.',
		genericBody:
			'Bei der Bearbeitung Ihrer Anfrage ist ein Problem aufgetreten. Kehren Sie zur Startseite zurück oder kontaktieren Sie uns, dann kümmern wir uns darum.',
		contactUs: 'Kontaktieren Sie uns',
		backHome: 'Zurück zur Startseite'
	}
} satisfies Messages;

export default t;
