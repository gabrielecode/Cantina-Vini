import type {
  ExperienceItem,
  Language,
  ParcelItem,
  PressQuote,
  WineItem,
  WineryCopy,
} from '../types/winery';

export const IMAGES = {
  heroVineyard: '/src/assets/images/hero_mendrisiotto_vineyard_1796121114455.webp',
  cellarBarrels: '/src/assets/images/collage_cellar_barrels_1796121115759.webp',
  merlotPour: '/src/assets/images/collage_merlot_pour_1796121116276.webp',
  wineRiserva: '/src/assets/images/wine_valmara_riserva_1796121116927.webp',
  wineBianco: '/src/assets/images/wine_bianco_ticino_1796121116139.webp',
  pergolaTable: '/src/assets/images/experience_pergola_table_1796121117260.webp',
} as const;

export const COPY: Record<Language, WineryCopy> = {
  en: {
    banner: 'Autumn Harvest Tastings open Thu–Sun · Complimentary transfer from Mendrisio SBB station',
    nav: {
      experiences: 'Experiences',
      wines: 'Wines',
      estate: 'The Estate',
      reserve: 'Book Tasting',
      bookCta: 'Reserve Visit',
    },
    hero: {
      regionLabel: 'Castel San Pietro · Mendrisiotto, Ticino',
      headline: 'Unhurried Merlot tastings among dry-stone terraces.',
      subheadline:
        'Three generations of the Bernasconi family tending 4.6 hectares of southern limestone slopes. Walk the vines, step into our 1894 stone cantina, and linger under the pergola.',
      quote:
        '“We came from Zurich for a one-hour tasting and stayed until dusk—warm hospitality, pure limestone Merlot, and no rush at all.”',
      quoteAttribution: 'Lukas & Hannah Weber, Zürich',
      cta: 'Reserve a Tasting',
      secondaryLink: 'Explore the cellar wines',
    },
    terroir: {
      kicker: 'Single-Vineyard Parcels',
      title: 'Where Monte Generoso meets white limestone.',
      subtitle:
        'Each terrace sits at a distinct elevation above the Breggia gorge, shaping how our Merlot ripens and breathes.',
      metrics: {
        altitude: 'Elevation',
        soil: 'Subsoil',
        yield: 'Harvest Yield',
        aging: 'Cellar Aging',
      },
    },
    press: {
      prevLabel: 'Previous press quote',
      nextLabel: 'Next press quote',
    },
    process: {
      title: 'How a visit unfolds.',
      subtitle:
        'We host only two small groups a day so every bottle is poured without hurry.',
      steps: [
        {
          title: 'Meet at the dry-stone walls',
          caption: 'Start with a cool glass of Bianco di Merlot overlooking the lower terraces.',
        },
        {
          title: 'Step into the 1894 cantina',
          caption: 'Taste barrel samples directly beside French oak barriques at 14.2°C.',
        },
        {
          title: 'Gather under the pergola',
          caption: 'Pair four estate vintages with Muggio valley formaggini and wood-fired bread.',
        },
        {
          title: 'Take home numbered bottles',
          caption: 'Select single bottles or wooden six-bottle cases straight from the family cellar.',
        },
      ],
    },
    experiencesSection: {
      kicker: 'Tastings & Vineyard Walks',
      title: 'Small-group tables, hosted by our family.',
      subtitle:
        'Designed for couples, friends, and travellers passing through Ticino—conducted in Italian, German, or English.',
      perGuest: 'per guest',
      selectCta: 'Select for booking',
      selectedCta: 'Selected in booking form',
    },
    winesSection: {
      kicker: 'Cellar Collection',
      title: 'Four estate bottlings, unfiltered character.',
      subtitle:
        'Hand-harvested into 14 kg crates and fermented with native vineyard yeasts. Pre-select bottles below to have them waiting at your tasting.',
      filters: {
        all: 'All bottlings',
        red: 'Red Merlot',
        whiteRose: 'White & Rosé',
      },
      agingLabel: 'Aging',
      tempLabel: 'Serve at',
      pairingLabel: 'Table pairing',
      soilLabel: 'Parcel & soil',
      addPickup: 'Set aside for cellar pickup',
      addedPickup: 'Reserved for pickup',
    },
    booking: {
      kicker: 'Private & Small-Group Reservations',
      title: 'Save your table under the pergola.',
      subtitle:
        'No prepayment required today. Tell us when you arrive in Mendrisiotto and we will chill the first bottle.',
      hospitalityTitle: 'Visiting Tenuta Valmara',
      hospitalityNotes: [
        {
          label: 'Address',
          value: 'Via dei Vigneti 14, 6874 Castel San Pietro (TI)',
        },
        {
          label: 'By train',
          value: '6 minutes from Mendrisio SBB station—happy to collect you by car',
        },
        {
          label: 'Languages',
          value: 'Hosted personally in Italiano, Deutsch & English',
        },
        {
          label: 'Direct desk',
          value: 'info@sititicino.ch · +41 91 646 28 19',
        },
      ],
      fields: {
        experience: 'Experience',
        date: 'Preferred date',
        time: 'Arrival time',
        guests: 'Guests',
        language: 'Tasting language',
        name: 'Full name',
        namePlaceholder: 'e.g. Katharina Braun',
        email: 'Email address',
        emailPlaceholder: 'katharina@example.ch',
        phone: 'Mobile phone (optional, for train pickup)',
        phonePlaceholder: '+41 79 000 00 00',
        trainPickup: 'Collect us from Mendrisio SBB station',
        notes: 'Dietary notes or occasion',
        notesPlaceholder: 'Lactose-free cheese plate, anniversary, or dog joining us...',
        cellarPreorder: 'Bottles set aside for cellar pickup',
        removeBottle: 'Remove',
      },
      summary: {
        totalEstimate: 'Estimated tasting total',
        payableAtEstate: 'Paid directly at the cantina after your tasting',
        cta: 'Reserve your tasting',
      },
      errors: {
        name: 'Enter your full name so the Bernasconi family knows whom to welcome.',
        email: 'Enter a valid email address (for example, name@domain.ch) to receive your cellar confirmation.',
        date: 'Choose a preferred date for your vineyard visit.',
        pastDate: 'Select today or a future date for your reservation.',
        guests: 'Group size must be between 2 and 12 guests.',
      },
      confirmation: {
        badge: 'Reservation Confirmed',
        title: 'We are expecting you in Castel San Pietro.',
        subtitle:
          'Chiara or Marco Bernasconi will send a personal note and weather update two days before your visit.',
        referenceLabel: 'Booking Reference',
        experienceLabel: 'Experience',
        dateTimeLabel: 'Date & Arrival',
        guestsLabel: 'Party Size',
        languageLabel: 'Hosted in',
        pickupBottlesLabel: 'Cellar Pickup Reserve',
        totalLabel: 'At-the-Cantina Total',
        sendEmailButton: 'Send email to info@sititicino.ch',
        modifyButton: 'Adjust reservation details',
      },
    },
    footer: {
      tagline: 'Family viticulture in Mendrisiotto since 1958.',
      address: 'Via dei Vigneti 14 · 6874 Castel San Pietro · Ticino, Switzerland',
      hours: 'Cantina open Thursday to Sunday, 10:00 – 19:00 · Mon–Wed by appointment',
      contact: 'info@sititicino.ch · +41 91 646 28 19',
      copyright: '© Tenuta Valmara — Famiglia Bernasconi',
    },
  },
  de: {
    banner: 'Herbst-Degustationen Do–So geöffnet · Kostenlose Abholung am Bahnhof Mendrisio SBB',
    nav: {
      experiences: 'Erlebnisse',
      wines: 'Weine',
      estate: 'Das Weingut',
      reserve: 'Reservieren',
      bookCta: 'Besuch buchen',
    },
    hero: {
      regionLabel: 'Castel San Pietro · Mendrisiotto, Tessin',
      headline: 'Entschleunigte Merlot-Degustationen zwischen Trockensteinmauern.',
      subheadline:
        'Seit drei Generationen pflegt die Familie Bernasconi 4,6 Hektar sonnige Kalkhänge. Spazieren Sie durch die Reben, besuchen Sie unseren Steinkeller von 1894 und verweilen Sie unter der Pergola.',
      quote:
        '„Wir kamen aus Zürich für eine Stunde und blieben bis zur Dämmerung – herzliche Gastfreundschaft, purer Kalkstein-Merlot und keinerlei Eile.“',
      quoteAttribution: 'Lukas & Hannah Weber, Zürich',
      cta: 'Degustation reservieren',
      secondaryLink: 'Kellerweine entdecken',
    },
    terroir: {
      kicker: 'Einzellagen',
      title: 'Wo der Monte Generoso auf weissen Kalkstein trifft.',
      subtitle:
        'Jede Terrasse liegt auf einer eigenen Höhenstufe über der Breggia-Schlucht und prägt Reife und Frische unseres Merlots.',
      metrics: {
        altitude: 'Höhenlage',
        soil: 'Unterboden',
        yield: 'Ertrag',
        aging: 'Ausbau',
      },
    },
    press: {
      prevLabel: 'Vorheriges Zitat',
      nextLabel: 'Nächstes Zitat',
    },
    process: {
      title: 'So verläuft Ihr Besuch.',
      subtitle:
        'Wir empfangen nur zwei kleine Gruppen pro Tag, damit jedes Glas Zeit zum Atmen hat.',
      steps: [
        {
          title: 'Treffpunkt an den Trockensteinmauern',
          caption: 'Begrüssung mit einem kühlen Glas Bianco di Merlot mit Blick über die Terrassen.',
        },
        {
          title: 'Abstieg in die Cantina von 1894',
          caption: 'Fassproben direkt neben französischen Eichenbarriques bei 14,2°C.',
        },
        {
          title: 'Genuss unter der Granit-Pergola',
          caption: 'Vier Gutsvintages mit Alpkäse aus dem Valle di Muggio und Holzofenbrot.',
        },
        {
          title: 'Nummerierte Flaschen mitnehmen',
          caption: 'Wählen Sie Einzelflaschen oder 6er-Holzkisten direkt aus dem Familienkeller.',
        },
      ],
    },
    experiencesSection: {
      kicker: 'Degustationen & Rebberg-Spaziergänge',
      title: 'Kleine Runden, persönlich begleitet von unserer Familie.',
      subtitle:
        'Ideal für Paare, Freundeskreise und Tessin-Reisende – auf Deutsch, Italienisch oder Englisch.',
      perGuest: 'pro Gast',
      selectCta: 'Für Buchung auswählen',
      selectedCta: 'Im Formular ausgewählt',
    },
    winesSection: {
      kicker: 'Keller-Kollektion',
      title: 'Vier Gutsweine mit ungeschminktem Charakter.',
      subtitle:
        'Handlese in 14-kg-Kisten und Spontangärung mit weinbergseigenen Hefen. Legen Sie Flaschen für die Abholung bei Ihrem Besuch zurück.',
      filters: {
        all: 'Alle Weine',
        red: 'Roter Merlot',
        whiteRose: 'Weiss & Rosé',
      },
      agingLabel: 'Ausbau',
      tempLabel: 'Trinktemperatur',
      pairingLabel: 'Speiseempfehlung',
      soilLabel: 'Lage & Boden',
      addPickup: 'Für Keller-Abholung vormerken',
      addedPickup: 'Zur Abholung vorgemerkt',
    },
    booking: {
      kicker: 'Private & Kleingruppen-Reservierung',
      title: 'Sichern Sie sich Ihren Platz unter der Pergola.',
      subtitle:
        'Keine Vorauszahlung nötig. Sagen Sie uns, wann Sie im Mendrisiotto ankommen – wir stellen den ersten Wein kühl.',
      hospitalityTitle: 'Zu Besuch auf Tenuta Valmara',
      hospitalityNotes: [
        {
          label: 'Adresse',
          value: 'Via dei Vigneti 14, 6874 Castel San Pietro (TI)',
        },
        {
          label: 'Mit dem Zug',
          value: '6 Minuten ab Bahnhof Mendrisio SBB – gerne holen wir Sie ab',
        },
        {
          label: 'Sprachen',
          value: 'Persönlich geführt auf Deutsch, Italiano & English',
        },
        {
          label: 'Direktkontakt',
          value: 'info@sititicino.ch · +41 91 646 28 19',
        },
      ],
      fields: {
        experience: 'Erlebnis',
        date: 'Wunschdatum',
        time: 'Ankunftszeit',
        guests: 'Gästeanzahl',
        language: 'Sprache der Führung',
        name: 'Vollständiger Name',
        namePlaceholder: 'z. B. Katharina Braun',
        email: 'E-Mail-Adresse',
        emailPlaceholder: 'katharina@beispiel.ch',
        phone: 'Mobiltelefon (optional, für Bahnhofs-Abholung)',
        phonePlaceholder: '+41 79 000 00 00',
        trainPickup: 'Abholung am Bahnhof Mendrisio SBB erwünscht',
        notes: 'Unverträglichkeiten oder Anlass',
        notesPlaceholder: 'Laktosefreie Käseplatte, Jahrestag oder Hund dabei...',
        cellarPreorder: 'Vorgemerkte Flaschen zur Abholung',
        removeBottle: 'Entfernen',
      },
      summary: {
        totalEstimate: 'Geschätzter Gesamtbetrag',
        payableAtEstate: 'Bezahlung direkt vor Ort nach der Degustation',
        cta: 'Degustation reservieren',
      },
      errors: {
        name: 'Geben Sie Ihren vollständigen Namen an, damit Familie Bernasconi Sie begrüssen kann.',
        email: 'Geben Sie eine gültige E-Mail-Adresse ein (z. B. name@domain.ch), um die Bestätigung zu erhalten.',
        date: 'Wählen Sie ein Wunschdatum für Ihren Besuch im Rebberg.',
        pastDate: 'Bitte wählen Sie das heutige oder ein zukünftiges Datum.',
        guests: 'Die Gruppengrösse muss zwischen 2 und 12 Gästen liegen.',
      },
      confirmation: {
        badge: 'Reservierung bestätigt',
        title: 'Wir freuen uns auf Sie in Castel San Pietro.',
        subtitle:
          'Chiara oder Marco Bernasconi melden sich zwei Tage vorher mit persönlichen Hinweisen zur Anfahrt.',
        referenceLabel: 'Buchungsnummer',
        experienceLabel: 'Erlebnis',
        dateTimeLabel: 'Datum & Ankunft',
        guestsLabel: 'Personen',
        languageLabel: 'Sprache',
        pickupBottlesLabel: 'Vorgemerkte Flaschen',
        totalLabel: 'Betrag vor Ort',
        sendEmailButton: 'E-Mail an info@sititicino.ch senden',
        modifyButton: 'Angaben anpassen',
      },
    },
    footer: {
      tagline: 'Familienweinbau im Mendrisiotto seit 1958.',
      address: 'Via dei Vigneti 14 · 6874 Castel San Pietro · Tessin, Schweiz',
      hours: 'Cantina geöffnet Do–So, 10:00 – 19:00 · Mo–Mi nach Vereinbarung',
      contact: 'info@sititicino.ch · +41 91 646 28 19',
      copyright: '© Tenuta Valmara — Famiglia Bernasconi',
    },
  },
  it: {
    banner: 'Degustazioni d’autunno gio–dom · Transfer gratuito dalla stazione FFS di Mendrisio',
    nav: {
      experiences: 'Esperienze',
      wines: 'Vini',
      estate: 'La Tenuta',
      reserve: 'Prenota',
      bookCta: 'Prenota visita',
    },
    hero: {
      regionLabel: 'Castel San Pietro · Mendrisiotto, Ticino',
      headline: 'Degustazioni di Merlot senza fretta tra i muretti a secco.',
      subheadline:
        'Tre generazioni della famiglia Bernasconi su 4,6 ettari di pendii calcarei a sud. Passeggiate tra i filari, scendete nella cantina in pietra del 1894 e fermatevi sotto la pergola.',
      quote:
        '«Siamo partiti da Zurigo per un’ora e siamo rimasti fino al tramonto: accoglienza sincera, Merlot di puro calcare e nessuna fretta.»',
      quoteAttribution: 'Lukas & Hannah Weber, Zurigo',
      cta: 'Prenota la degustazione',
      secondaryLink: 'Scopri i vini in cantina',
    },
    terroir: {
      kicker: 'I Vigneti di Famiglia',
      title: 'Dove il Monte Generoso incontra il calcare bianco.',
      subtitle:
        'Ogni terrazza sorge a una quota diversa sopra le gole della Breggia, definendo freschezza e struttura del nostro Merlot.',
      metrics: {
        altitude: 'Altitudine',
        soil: 'Sottosuolo',
        yield: 'Resa in vigna',
        aging: 'Affinamento',
      },
    },
    press: {
      prevLabel: 'Citazione precedente',
      nextLabel: 'Citazione successiva',
    },
    process: {
      title: 'Come si svolge la visita.',
      subtitle:
        'Accogliamo solo due piccoli gruppi al giorno perché ogni calice merita ascolto e calma.',
      steps: [
        {
          title: 'Incontro ai muretti a secco',
          caption: 'Calice di benvenuto di Bianco di Merlot con vista sulle terrazze inferiori.',
        },
        {
          title: 'Discesa nella cantina del 1894',
          caption: 'Assaggi direttamente dalle barrique di rovere francese a 14,2°C.',
        },
        {
          title: 'Tavola sotto la pergola',
          caption: 'Quattro annate abbinate ai formaggini della Valle di Muggio e pane di segale.',
        },
        {
          title: 'Bottiglie numerate da portare a casa',
          caption: 'Scegliete bottiglie singole o casse in legno da sei direttamente dalla cantina.',
        },
      ],
    },
    experiencesSection: {
      kicker: 'Degustazioni & Passeggiate in Vigna',
      title: 'Tavoli per piccoli gruppi, guidati dalla famiglia.',
      subtitle:
        'Pensate per coppie, amici e viaggiatori in Ticino — in italiano, tedesco o inglese.',
      perGuest: 'a persona',
      selectCta: 'Scegli per la prenotazione',
      selectedCta: 'Selezionata nel modulo',
    },
    winesSection: {
      kicker: 'Collezione di Cantina',
      title: 'Quattro etichette aziendali, carattere non filtrato.',
      subtitle:
        'Vendemmia manuale in cassette da 14 kg e fermentazione con lieviti indigeni. Mettete da parte le bottiglie da ritirare durante la visita.',
      filters: {
        all: 'Tutte le etichette',
        red: 'Merlot Rossi',
        whiteRose: 'Bianchi & Rosati',
      },
      agingLabel: 'Affinamento',
      tempLabel: 'Servizio',
      pairingLabel: 'Abbinamento',
      soilLabel: 'Vigna & suolo',
      addPickup: 'Tieni da parte per il ritiro',
      addedPickup: 'Riservata in cantina',
    },
    booking: {
      kicker: 'Prenotazioni Private & Piccoli Gruppi',
      title: 'Riserva il tuo tavolo sotto la pergola.',
      subtitle:
        'Nessun pagamento anticipato richiesto. Dicci quando arrivi nel Mendrisiotto e metteremo in fresco la prima bottiglia.',
      hospitalityTitle: 'Visitare Tenuta Valmara',
      hospitalityNotes: [
        {
          label: 'Indirizzo',
          value: 'Via dei Vigneti 14, 6874 Castel San Pietro (TI)',
        },
        {
          label: 'In treno',
          value: 'A 6 minuti dalla stazione FFS di Mendrisio — veniamo a prendervi volentieri',
        },
        {
          label: 'Lingue',
          value: 'Visite guidate in Italiano, Deutsch & English',
        },
        {
          label: 'Contatto diretto',
          value: 'info@sititicino.ch · +41 91 646 28 19',
        },
      ],
      fields: {
        experience: 'Esperienza',
        date: 'Data preferita',
        time: 'Orario di arrivo',
        guests: 'Ospiti',
        language: 'Lingua della degustazione',
        name: 'Nome e cognome',
        namePlaceholder: 'es. Katharina Braun',
        email: 'Indirizzo email',
        emailPlaceholder: 'katharina@esempio.ch',
        phone: 'Telefono cellulare (opzionale, per transfer)',
        phonePlaceholder: '+41 79 000 00 00',
        trainPickup: 'Richiedi passaggio dalla stazione FFS di Mendrisio',
        notes: 'Note alimentari o occasione',
        notesPlaceholder: 'Tagliere senza lattosio, anniversario o cane al seguito...',
        cellarPreorder: 'Bottiglie messe da parte per il ritiro',
        removeBottle: 'Rimuovi',
      },
      summary: {
        totalEstimate: 'Totale stimato degustazione',
        payableAtEstate: 'Pagamento diretto in cantina al termine della visita',
        cta: 'Prenota la degustazione',
      },
      errors: {
        name: 'Inserisci nome e cognome per permettere alla famiglia Bernasconi di accoglierti.',
        email: 'Inserisci un indirizzo email valido (es. nome@dominio.ch) per ricevere la conferma.',
        date: 'Scegli una data preferita per la visita in vigna.',
        pastDate: 'Seleziona la data odierna o una data futura.',
        guests: 'Il numero di ospiti deve essere compreso tra 2 e 12.',
      },
      confirmation: {
        badge: 'Prenotazione Confermata',
        title: 'Vi aspettiamo a Castel San Pietro.',
        subtitle:
          'Chiara o Marco Bernasconi vi scriveranno due giorni prima con indicazioni pratiche e meteo.',
        referenceLabel: 'Codice Prenotazione',
        experienceLabel: 'Esperienza',
        dateTimeLabel: 'Data & Arrivo',
        guestsLabel: 'Partecipanti',
        languageLabel: 'Lingua',
        pickupBottlesLabel: 'Bottiglie riservate',
        totalLabel: 'Totale in cantina',
        sendEmailButton: 'Invia email a info@sititicino.ch',
        modifyButton: 'Modifica i dettagli',
      },
    },
    footer: {
      tagline: 'Viticoltura familiare nel Mendrisiotto dal 1958.',
      address: 'Via dei Vigneti 14 · 6874 Castel San Pietro · Ticino, Svizzera',
      hours: 'Cantina aperta da giovedì a domenica, 10:00 – 19:00 · Lun–Mer su appuntamento',
      contact: 'info@sititicino.ch · +41 91 646 28 19',
      copyright: '© Tenuta Valmara — Famiglia Bernasconi',
    },
  },
};

export const EXPERIENCES: Record<Language, ExperienceItem[]> = {
  en: [
    {
      id: 'vineyard-walk',
      title: 'Merlot & Limestone Walk',
      subtitle:
        'A guided walk across our south-facing dry-stone terraces before sitting down to four estate wines paired with local alpine cheese.',
      duration: '90 min',
      pricePerGuest: 38,
      groupSize: '2–8 guests',
      highlights: [
        'Welcome glass of Bianco di Merlot in Ronco Alto',
        'Walk the 1974 old-vine plot and Scaglia limestone outcrops',
        'Four-wine flight with Muggio valley formaggini & walnut bread',
      ],
      includes: 'Includes 4 estate wines + regional bread & cheese board',
      ctaLabel: 'Select vineyard walk',
      image: IMAGES.heroVineyard,
      imageAlt: 'Sunlit terraced Merlot vineyards with dry-stone walls in Mendrisiotto',
    },
    {
      id: 'riserva-vertical',
      title: 'Cantina Riserva Vertical',
      subtitle:
        'Descend into the 1894 stone cellar for a candlelit vertical tasting of five library vintages of Valmara Merlot Riserva.',
      duration: '120 min',
      pricePerGuest: 64,
      groupSize: '2–6 guests',
      highlights: [
        'Compare 2016, 2018, 2019, 2020 & 2021 Riserva side by side',
        'Barrel draw of the upcoming vintage straight from French oak',
        'Served with 24-month Alpe Piora cheese & chestnut blossom honey',
      ],
      includes: 'Includes 5 library vintages + barrel sample + aged alpine pairings',
      ctaLabel: 'Select cellar vertical',
      image: IMAGES.cellarBarrels,
      imageAlt: 'Oak barriques inside the historic stone cellar at Tenuta Valmara',
    },
    {
      id: 'harvest-table',
      title: 'Pergola Table for Small Groups',
      subtitle:
        'An unhurried three-hour vineyard lunch under the granite pergola with Marco and Chiara Bernasconi, sharing cellar bottles and seasonal Ticino dishes.',
      duration: '3 hours',
      pricePerGuest: 95,
      groupSize: '4–10 guests',
      highlights: [
        'Private granite pergola table overlooking Monte Generoso',
        'Copper-pot polenta, cured Ticino luganighetta & braised local cuts (or vegetarian herb menu)',
        'Six bottles poured across the afternoon with coffee & house Nocino',
      ],
      includes: 'Includes full seasonal lunch, 6 poured wines, espresso & Nocino',
      ctaLabel: 'Select pergola lunch',
      image: IMAGES.pergolaTable,
      imageAlt: 'Guests gathered around a wooden wine tasting table under a stone pergola',
    },
  ],
  de: [
    {
      id: 'vineyard-walk',
      title: 'Merlot- & Kalkstein-Spaziergang',
      subtitle:
        'Geführter Rundgang durch unsere nach Süden ausgerichteten Trockenstein-Terrassen, gefolgt von vier Gutsweinen und Alpkäse.',
      duration: '90 Min.',
      pricePerGuest: 38,
      groupSize: '2–8 Gäste',
      highlights: [
        'Begrüssungsglas Bianco di Merlot in der Lage Ronco Alto',
        'Einblick in die 1974 gepflanzten Reben und den Scaglia-Kalkstein',
        'Vierer-Degustation mit Formaggini aus dem Valle di Muggio & Nussbrot',
      ],
      includes: 'Inklusive 4 Gutsweine + regionales Brot- & Käsebrett',
      ctaLabel: 'Rebberg-Spaziergang wählen',
      image: IMAGES.heroVineyard,
      imageAlt: 'Sonnige Merlot-Terrassen mit Trockensteinmauern im Mendrisiotto',
    },
    {
      id: 'riserva-vertical',
      title: 'Cantina Riserva Vertikale',
      subtitle:
        'Steigen Sie hinab in den Steinkeller von 1894 zu einer ruhigen Vertikalverkostung von fünf gereiften Jahrgängen unseres Valmara Merlot Riserva.',
      duration: '120 Min.',
      pricePerGuest: 64,
      groupSize: '2–6 Gäste',
      highlights: [
        'Direktvergleich der Jahrgänge 2016, 2018, 2019, 2020 & 2021',
        'Fassprobe des kommenden Jahrgangs direkt aus der französischen Barrique',
        'Begleitet von 24 Monate gereiftem Alpe-Piora-Käse & Kastanienhonig',
      ],
      includes: 'Inklusive 5 Raritäten-Jahrgänge + Fassprobe + Alpkäse-Begleitung',
      ctaLabel: 'Keller-Vertikale wählen',
      image: IMAGES.cellarBarrels,
      imageAlt: 'Eichenfässer im historischen Steinkeller von Tenuta Valmara',
    },
    {
      id: 'harvest-table',
      title: 'Pergola-Tafel für kleine Gruppen',
      subtitle:
        'Ein dreistündiges Mittagessen unter der Granit-Pergola gemeinsam mit Marco und Chiara Bernasconi – mit offenen Kellerflaschen und Tessiner Küche.',
      duration: '3 Std.',
      pricePerGuest: 95,
      groupSize: '4–10 Gäste',
      highlights: [
        'Privater Granittisch unter Weinlaub mit Blick zum Monte Generoso',
        'Polenta aus dem Kupferkessel, Tessiner Salumi oder vegetarisches Kräutermenü',
        'Sechs ausgeschenkte Weine über den Nachmittag, Espresso & hauseigener Nocino',
      ],
      includes: 'Inklusive 3-Gänge-Mittagessen, 6 Weine, Espresso & Nocino',
      ctaLabel: 'Pergola-Tafel wählen',
      image: IMAGES.pergolaTable,
      imageAlt: 'Gäste am Holztisch unter der Steinpergola mit Wein und Käse',
    },
  ],
  it: [
    {
      id: 'vineyard-walk',
      title: 'Passeggiata tra Merlot e Calcare',
      subtitle:
        'Camminata guidata lungo i nostri terrazzamenti esposti a sud prima di accomodarsi per quattro vini aziendali con formaggi d’alpeggio.',
      duration: '90 min',
      pricePerGuest: 38,
      groupSize: '2–8 ospiti',
      highlights: [
        'Calice di Bianco di Merlot nella vigna alta di Ronco Alto',
        'Visita alle vigne storiche del 1974 e agli affioramenti di scaglia calcarea',
        'Degustazione di quattro etichette con formaggini della Valle di Muggio',
      ],
      includes: 'Include 4 vini aziendali + tagliere di pane e formaggi locali',
      ctaLabel: 'Scegli passeggiata in vigna',
      image: IMAGES.heroVineyard,
      imageAlt: 'Vigneti terrazzati di Merlot con muretti a secco nel Mendrisiotto',
    },
    {
      id: 'riserva-vertical',
      title: 'Verticale in Cantina Riserva',
      subtitle:
        'Scendete nella cantina in pietra del 1894 per una verticale raccolta di cinque annate storiche del nostro Valmara Merlot Riserva.',
      duration: '120 min',
      pricePerGuest: 64,
      groupSize: '2–6 ospiti',
      highlights: [
        'Confronto diretto delle annate 2016, 2018, 2019, 2020 e 2021',
        'Prelievo dalla barrique di rovere francese dell’annata in affinamento',
        'Abbinamento con formaggio d’alpe Piora 24 mesi e miele di castagno',
      ],
      includes: 'Include 5 annate storiche + assaggio da botte + formaggi d’alpe',
      ctaLabel: 'Scegli verticale in cantina',
      image: IMAGES.cellarBarrels,
      imageAlt: 'Barrique in rovere francese nella cantina storica di Tenuta Valmara',
    },
    {
      id: 'harvest-table',
      title: 'Tavola sotto la Pergola',
      subtitle:
        'Tre ore senza fretta sotto la pergola in granito con Marco e Chiara Bernasconi, tra bottiglie di cantina e cucina ticinese di stagione.',
      duration: '3 ore',
      pricePerGuest: 95,
      groupSize: '4–10 ospiti',
      highlights: [
        'Tavolo riservato sotto il pergolato con vista sul Monte Generoso',
        'Polenta nel paiolo di rame, salumi ticinesi o menu vegetariano alle erbe',
        'Sei vini serviti nel pomeriggio con caffè e Nocino fatto in casa',
      ],
      includes: 'Include pranzo completo di stagione, 6 vini, caffè e Nocino',
      ctaLabel: 'Scegli tavola in pergola',
      image: IMAGES.pergolaTable,
      imageAlt: 'Ospiti riuniti attorno al tavolo in legno sotto la pergola in vigna',
    },
  ],
};

export const WINES: Record<Language, WineItem[]> = {
  en: [
    {
      id: 'valmara-riserva',
      name: 'Valmara Merlot Riserva',
      vintage: '2020',
      appellation: 'Ticino DOC · Castel San Pietro',
      category: 'red',
      categoryLabel: 'Red Merlot',
      priceChf: 42,
      aging: '18 months French oak barrique',
      alcohol: '13.8%',
      servingTemp: '16.5°C',
      tastingNote:
        'Wild blackberry, dried sage, and crushed graphite with fine, chalky tannins that linger cleanly.',
      pairing: 'Braised veal cheek, aged Alpe Piora cheese, rosemary polenta',
      soilNote: 'Ronco Alto · 382m Scaglia limestone',
      image: IMAGES.wineRiserva,
      labelTone: 'burgundy',
    },
    {
      id: 'bianco-pietra-chiara',
      name: 'Pietra Chiara Bianco di Merlot',
      vintage: '2023',
      appellation: 'Ticino DOC · Whole-Cluster Press',
      category: 'white-rose',
      categoryLabel: 'White Merlot',
      priceChf: 28,
      aging: '7 months on fine lees in concrete egg',
      alcohol: '12.6%',
      servingTemp: '9.5°C',
      tastingNote:
        'White peach, bitter almond blossom, and crisp saline tension from early-morning September picking.',
      pairing: 'Lake Lugano perch, fresh goat formaggini, fennel salad',
      soilNote: 'Costa Calcare · 314m fractured marl',
      image: IMAGES.wineBianco,
      labelTone: 'olive',
    },
    {
      id: 'tre-sassi',
      name: 'Tre Sassi Merlot Tradizionale',
      vintage: '2022',
      appellation: 'Ticino DOC · Unfiltered',
      category: 'red',
      categoryLabel: 'Red Merlot',
      priceChf: 31,
      aging: '12 months neutral Slavonian oak cask',
      alcohol: '13.2%',
      servingTemp: '15.5°C',
      tastingNote:
        'Juicy morello cherry, cedar bark, and red currant acidity built for everyday convivial tables.',
      pairing: 'Charcoal-grilled luganighetta, mushroom risotto, rustic bread',
      soilNote: 'Vigna del Torchio · 268m alluvial limestone',
      labelTone: 'terracotta',
    },
    {
      id: 'rosato-di-sera',
      name: 'Rosato di Sera',
      vintage: '2024',
      appellation: 'Ticino DOC · Saignée & Direct Press',
      category: 'white-rose',
      categoryLabel: 'Rosé Merlot',
      priceChf: 24,
      aging: '5 months stainless steel & lees',
      alcohol: '12.4%',
      servingTemp: '8.5°C',
      tastingNote:
        'Wild strawberry, blood orange zest, and dry stone minerality—crisp from first sip to last.',
      pairing: 'Pergola aperitivo, cured bresaola, marinated olives',
      soilNote: 'Costa Calcare · 314m east terrace',
      labelTone: 'rose',
    },
  ],
  de: [
    {
      id: 'valmara-riserva',
      name: 'Valmara Merlot Riserva',
      vintage: '2020',
      appellation: 'Ticino DOC · Castel San Pietro',
      category: 'red',
      categoryLabel: 'Roter Merlot',
      priceChf: 42,
      aging: '18 Monate französische Barrique',
      alcohol: '13,8 %',
      servingTemp: '16,5 °C',
      tastingNote:
        'Wilde Brombeere, getrockneter Salbei und zerriebener Graphit mit feinen, kreidigen Tanninen im langen Nachhall.',
      pairing: 'Geschmorte Kalbsbäckchen, reifer Alpe-Piora-Käse, Rosmarin-Polenta',
      soilNote: 'Ronco Alto · 382 m Scaglia-Kalkstein',
      image: IMAGES.wineRiserva,
      labelTone: 'burgundy',
    },
    {
      id: 'bianco-pietra-chiara',
      name: 'Pietra Chiara Bianco di Merlot',
      vintage: '2023',
      appellation: 'Ticino DOC · Ganztraubenpressung',
      category: 'white-rose',
      categoryLabel: 'Weisser Merlot',
      priceChf: 28,
      aging: '7 Monate auf der Feinhefe im Betonei',
      alcohol: '12,6 %',
      servingTemp: '9,5 °C',
      tastingNote:
        'Weisser Pfirsich, Mandelblüte und salzige Frische dank früher Lese in den kühlen Septembermorgen.',
      pairing: 'Eglifilet vom Luganersee, frischer Ziegen-Formaggino, Fenchelsalat',
      soilNote: 'Costa Calcare · 314 m geklüfteter Mergel',
      image: IMAGES.wineBianco,
      labelTone: 'olive',
    },
    {
      id: 'tre-sassi',
      name: 'Tre Sassi Merlot Tradizionale',
      vintage: '2022',
      appellation: 'Ticino DOC · Unfiltriert',
      category: 'red',
      categoryLabel: 'Roter Merlot',
      priceChf: 31,
      aging: '12 Monate grosses slawonisches Holzfass',
      alcohol: '13,2 %',
      servingTemp: '15,5 °C',
      tastingNote:
        'Saftige Schattenmorelle, Zedernrinde und lebendige Johannisbeer-Säure für lange Tafelrunden.',
      pairing: 'Gegrillte Luganighetta, Steinpilz-Risotto, Bauernbrot',
      soilNote: 'Vigna del Torchio · 268 m Schwemmkalk',
      labelTone: 'terracotta',
    },
    {
      id: 'rosato-di-sera',
      name: 'Rosato di Sera',
      vintage: '2024',
      appellation: 'Ticino DOC · Direktpressung',
      category: 'white-rose',
      categoryLabel: 'Rosé Merlot',
      priceChf: 24,
      aging: '5 Monate Edelstahltank auf der Feinhefe',
      alcohol: '12,4 %',
      servingTemp: '8,5 °C',
      tastingNote:
        'Walderdbeere, Blutorangenzeste und trockene Steinmineralität – geradlinig und animierend.',
      pairing: 'Pergola-Apéro, Bündnerfleisch, eingelegte Oliven',
      soilNote: 'Costa Calcare · 314 m Ostterrasse',
      labelTone: 'rose',
    },
  ],
  it: [
    {
      id: 'valmara-riserva',
      name: 'Valmara Merlot Riserva',
      vintage: '2020',
      appellation: 'Ticino DOC · Castel San Pietro',
      category: 'red',
      categoryLabel: 'Merlot Rosso',
      priceChf: 42,
      aging: '18 mesi in barrique francese',
      alcohol: '13,8%',
      servingTemp: '16,5°C',
      tastingNote:
        'Mora selvatica, salvia essiccata e grafite con tannini gessosi, fini e persistenti.',
      pairing: 'Guancetta di vitello brasata, formaggio d’alpe Piora, polenta al rosmarino',
      soilNote: 'Ronco Alto · 382 m calcare scaglioso',
      image: IMAGES.wineRiserva,
      labelTone: 'burgundy',
    },
    {
      id: 'bianco-pietra-chiara',
      name: 'Pietra Chiara Bianco di Merlot',
      vintage: '2023',
      appellation: 'Ticino DOC · Pressatura a grappolo intero',
      category: 'white-rose',
      categoryLabel: 'Merlot Bianco',
      priceChf: 28,
      aging: '7 mesi sulle fecce fini in uovo di cemento',
      alcohol: '12,6%',
      servingTemp: '9,5°C',
      tastingNote:
        'Pesca bianca, fiore di mandorlo e tensione sapida grazie alla raccolta alle prime luci di settembre.',
      pairing: 'Persico del Ceresio, formaggini freschi di capra, insalata di finocchi',
      soilNote: 'Costa Calcare · 314 m marna calcarea',
      image: IMAGES.wineBianco,
      labelTone: 'olive',
    },
    {
      id: 'tre-sassi',
      name: 'Tre Sassi Merlot Tradizionale',
      vintage: '2022',
      appellation: 'Ticino DOC · Non filtrato',
      category: 'red',
      categoryLabel: 'Merlot Rosso',
      priceChf: 31,
      aging: '12 mesi in botte grande di rovere di Slavonia',
      alcohol: '13,2%',
      servingTemp: '15,5°C',
      tastingNote:
        'Marasca succosa, corteccia di cedro e freschezza di ribes rosso pensata per la tavola conviviale.',
      pairing: 'Luganighetta alla brace, risotto ai porcini, pane rustico',
      soilNote: 'Vigna del Torchio · 268 m calcare alluvionale',
      labelTone: 'terracotta',
    },
    {
      id: 'rosato-di-sera',
      name: 'Rosato di Sera',
      vintage: '2024',
      appellation: 'Ticino DOC · Pressatura soffice',
      category: 'white-rose',
      categoryLabel: 'Merlot Rosato',
      priceChf: 24,
      aging: '5 mesi in acciaio sulle fecce fini',
      alcohol: '12,4%',
      servingTemp: '8,5°C',
      tastingNote:
        'Fragolina di bosco, scorza d’arancia rossa e mineralità asciutta dal primo all’ultimo sorso.',
      pairing: 'Aperitivo sotto la pergola, carne secca, olive marinate',
      soilNote: 'Costa Calcare · 314 m terrazza est',
      labelTone: 'rose',
    },
  ],
};

export const PARCELS: Record<Language, ParcelItem[]> = {
  en: [
    {
      id: 'ronco-alto',
      name: 'Ronco Alto',
      altitude: '382 m',
      slope: '28% South-Southwest',
      soil: '18.5% white Scaglia limestone & fractured flint',
      yield: '42.8 hl/ha',
      harvestWindow: 'Late September · 1974 old vines',
      aging: '18 mo. French barrique',
      grapeFocus: 'Valmara Merlot Riserva',
      story:
        'Our highest dry-stone amphitheatre catches the afternoon lake breeze off Mendrisio while cooling sharply after sunset, preserving aromatic lift and taut limestone structure.',
      elevationRatio: 0.92,
    },
    {
      id: 'costa-calcare',
      name: 'Costa Calcare',
      altitude: '314 m',
      slope: '21% Southeast',
      soil: 'Porous Jurassic marl & weathered chalk veins',
      yield: '47.2 hl/ha',
      harvestWindow: 'Early September · Dawn picking',
      aging: '7 mo. concrete egg on lees',
      grapeFocus: 'Pietra Chiara Bianco & Rosato',
      story:
        'Harvested between 06:15 and 09:30 before sun hits the east terrace, keeping berry skins cool so white juice flows crystal-clear straight from whole clusters.',
      elevationRatio: 0.64,
    },
    {
      id: 'vigna-del-torchio',
      name: 'Vigna del Torchio',
      altitude: '268 m',
      slope: '14% Gentle Valley Bench',
      soil: 'Deep calcareous clay over river cobbles',
      yield: '51.4 hl/ha',
      harvestWindow: 'Mid-September · Native yeast',
      aging: '12 mo. Slavonian oak cask',
      grapeFocus: 'Tre Sassi Merlot Tradizionale',
      story:
        'Surrounding the 1894 stone press house, deeper clay holds late-summer moisture and yields generous, supple fruit bottled without fining or filtration.',
      elevationRatio: 0.38,
    },
  ],
  de: [
    {
      id: 'ronco-alto',
      name: 'Ronco Alto',
      altitude: '382 m',
      slope: '28 % Süd-Südwest',
      soil: '18,5 % weisser Scaglia-Kalkstein & Feuerstein',
      yield: '42,8 hl/ha',
      harvestWindow: 'Ende September · Alte Reben (1974)',
      aging: '18 Mon. französische Barrique',
      grapeFocus: 'Valmara Merlot Riserva',
      story:
        'Unser höchstes Trockenstein-Amphitheater fängt den Nachmittagswind ein und kühlt nachts rasch ab – ideal für straffe Kalkstein-Struktur.',
      elevationRatio: 0.92,
    },
    {
      id: 'costa-calcare',
      name: 'Costa Calcare',
      altitude: '314 m',
      slope: '21 % Südost',
      soil: 'Poröser Juramergel & Kreideadern',
      yield: '47,2 hl/ha',
      harvestWindow: 'Anfang September · Morgenlese',
      aging: '7 Mon. Betonei auf Feinhefe',
      grapeFocus: 'Pietra Chiara Bianco & Rosato',
      story:
        'Gelesen zwischen 06:15 und 09:30 Uhr, solange die Beeren kühl sind – so läuft der Most ganzer Trauben glasklar ab.',
      elevationRatio: 0.64,
    },
    {
      id: 'vigna-del-torchio',
      name: 'Vigna del Torchio',
      altitude: '268 m',
      slope: '14 % Sanfte Hangterrasse',
      soil: 'Tiefgründiger Kalklehm über Flusskies',
      yield: '51,4 hl/ha',
      harvestWindow: 'Mitte September · Spontangärung',
      aging: '12 Mon. slawonisches Holzfass',
      grapeFocus: 'Tre Sassi Merlot Tradizionale',
      story:
        'Rund um die alte Steinpresse von 1894 speichert Lehm die Sommerfeuchte und schenkt unfiltrierte, saftige Frucht.',
      elevationRatio: 0.38,
    },
  ],
  it: [
    {
      id: 'ronco-alto',
      name: 'Ronco Alto',
      altitude: '382 m',
      slope: '28% Sud-Sudovest',
      soil: '18,5% calcare bianco scaglioso e selce',
      yield: '42,8 hl/ha',
      harvestWindow: 'Fine settembre · Vigne del 1974',
      aging: '18 mesi barrique francese',
      grapeFocus: 'Valmara Merlot Riserva',
      story:
        'Il nostro anfiteatro più alto riceve la brezza del pomeriggio e rinfresca rapidamente di notte, preservando tensione aromatica e finezza.',
      elevationRatio: 0.92,
    },
    {
      id: 'costa-calcare',
      name: 'Costa Calcare',
      altitude: '314 m',
      slope: '21% Sud-est',
      soil: 'Marna giurassica porosa e vene di gesso',
      yield: '47,2 hl/ha',
      harvestWindow: 'Inizio settembre · Raccolta all’alba',
      aging: '7 mesi uovo di cemento sulle fecce',
      grapeFocus: 'Pietra Chiara Bianco & Rosato',
      story:
        'Vendemmiata tra le 06:15 e le 09:30 prima che il sole scaldi i grappoli, così il mosto fiore resta limpido e vibrante.',
      elevationRatio: 0.64,
    },
    {
      id: 'vigna-del-torchio',
      name: 'Vigna del Torchio',
      altitude: '268 m',
      slope: '14% Terrazza di fondovalle',
      soil: 'Argilla calcarea profonda su ciottoli',
      yield: '51,4 hl/ha',
      harvestWindow: 'Metà settembre · Lieviti indigeni',
      aging: '12 mesi botte di rovere di Slavonia',
      grapeFocus: 'Tre Sassi Merlot Tradizionale',
      story:
        'Attorno all’antico torchio del 1894, l’argilla trattiene l’umidità estiva e dona un frutto pieno, imbottigliato senza filtrazione.',
      elevationRatio: 0.38,
    },
  ],
};

export const PRESS_QUOTES: Record<Language, PressQuote[]> = {
  en: [
    {
      id: 'vinum',
      quote:
        '“Quietly one of Mendrisiotto’s most soulful family cellars—Merlot that speaks of white limestone rather than heavy oak.”',
      publication: 'VINUM',
      detail: 'Swiss Wine Guide · 2025 Cellar Spotlight',
    },
    {
      id: 'falstaff',
      quote:
        '“Under the stone pergola in Castel San Pietro, time slows down. The 2020 Valmara Riserva shows remarkable alpine freshness.”',
      publication: 'FALSTAFF',
      detail: 'Ticino Merlot Tasting · 93 Points',
    },
    {
      id: 'gaultmillau',
      quote:
        '“Unpretentious, deeply local hospitality—Marco and Chiara Bernasconi pour wines of genuine terroir memory.”',
      publication: 'GAULT & MILLAU',
      detail: '150 Best Swiss Winemakers Selection',
    },
  ],
  de: [
    {
      id: 'vinum',
      quote:
        '„Einer der beseeltesten Familienkeller des Mendrisiotto – Merlot, der nach weissem Kalkstein schmeckt statt nach schwerem Holz.“',
      publication: 'VINUM',
      detail: 'Weinführer Schweiz · Keller-Porträt 2025',
    },
    {
      id: 'falstaff',
      quote:
        '„Unter der Steinpergola in Castel San Pietro steht die Zeit still. Der 2020 Valmara Riserva zeigt bemerkenswerte alpine Frische.“',
      publication: 'FALSTAFF',
      detail: 'Tessin Merlot Verkostung · 93 Punkte',
    },
    {
      id: 'gaultmillau',
      quote:
        '„Unaufgeregte, zutiefst lokale Gastfreundschaft – Marco und Chiara Bernasconi schenken Weine voller Herkunft ein.“',
      publication: 'GAULT & MILLAU',
      detail: 'Auswahl 150 beste Schweizer Winzer',
    },
  ],
  it: [
    {
      id: 'vinum',
      quote:
        '«Una delle cantine familiari più autentiche del Mendrisiotto: Merlot che racconta il calcare bianco anziché il legno.»',
      publication: 'VINUM',
      detail: 'Guida Vini Svizzera · Segnalazione 2025',
    },
    {
      id: 'falstaff',
      quote:
        '«Sotto la pergola in pietra a Castel San Pietro il tempo rallenta. Il Valmara Riserva 2020 sorprende per freschezza alpina.»',
      publication: 'FALSTAFF',
      detail: 'Degustazione Merlot Ticino · 93 Punti',
    },
    {
      id: 'gaultmillau',
      quote:
        '«Ospitalità genuina e radicata nel territorio: Marco e Chiara Bernasconi versano vini di sincera memoria contadina.»',
      publication: 'GAULT & MILLAU',
      detail: 'Selezione 150 migliori vignaioli svizzeri',
    },
  ],
};
