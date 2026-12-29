export const WHATSAPP_URL = "https://wa.me/31628864744"
export const PHONE = "0628864744"
export const PHONE_TEL = "tel:+31628864744"
export const EMAIL = "slobdienstverlening@gmail.com"
export const EMAIL_MAILTO = `mailto:${EMAIL}`

/** WhatsApp-link met vooringevuld bericht, verlaagt de drempel om contact op te nemen. */
export function whatsappUrl(message: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_QUOTE = whatsappUrl(
  "Hallo Martin, ik zou graag een offerte aanvragen voor mijn project.",
)

export const NAV_LINKS = [
  { label: "Diensten", href: "#diensten" },
  { label: "Projecten", href: "#projecten" },
  { label: "Over Ons", href: "/over-ons", isPage: true },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
]

export type TeamMember = {
  name: string
  role: string
  image?: string
  /** Korte introductie of omschrijving van de werkzaamheden, per alinea. */
  bio?: string[]
}

/** Groepsfoto van het team, o.a. gebruikt in de "Over ons"-sectie op de homepage. */
export const TEAM_PHOTO = "/images/team-groepsfoto.webp"

export const TEAM: TeamMember[] = [
  {
    name: "Martin Slob",
    role: "Eigenaar & Uitvoerder",
    image: "/images/team-martin.webp",
    bio: [
      "Hallo, ik ben Martin Slob en ik kom uit Leerdam. Begin 2025 heb ik het bedrijf Slob Tuinen opgericht.",
      "Wij houden ons bezig met tuinen, groenvoorziening, straatwerk, grondverzet, kraanverhuur, beschoeiingswerk, parken en bedrijventerreinen.",
      "We werken samen met vaste partners waarmee we dit alles mogelijk maken en de juiste kwaliteit kunnen leveren.",
      "We hopen snel bij u langs te mogen komen om uw project te bezichtigen en een offerte te maken!",
    ],
  },
  {
    name: "Rick de Bruijn",
    role: "Straatwerk, Beschoeiing & Grondverzet",
    image: "/images/team-rick.webp",
    bio: [
      "Rick realiseert werkzaamheden in straatwerk, beschoeiingen en grondverzet.",
    ],
  },
  {
    name: "Tieme de Rijke",
    role: "Straatwerk & Beschoeiing",
    image: "/images/team-tieme.webp",
    bio: ["Tieme realiseert werkzaamheden in straatwerk en beschoeiingen."],
  },
  {
    name: "Jesse Pelicaan",
    role: "Groenvoorziening & Tuinaanleg",
    image: "/images/team-jesse.webp",
    bio: [
      "Jesse realiseert werkzaamheden in groenvoorziening, bedrijventerreinen en tuinen.",
    ],
  },
]

export type Service = {
  /** Dient tevens als slug: /diensten/[id] */
  id: string
  title: string
  /** Optionele <title> voor de dienstpagina, afgestemd op waar mensen op zoeken. */
  metaTitle?: string
  image: string
  /** Korte tagline op de dienstenkaart. */
  intro: string
  /** Lead op de dienstpagina, en meta-description als metaDescription ontbreekt. */
  summary: string
  /** Optionele kortere meta-description (max. ~155 tekens) voor Google. */
  metaDescription?: string
  /** Beschrijvende alinea's op de dienstpagina. */
  paragraphs: string[]
  /** Wat wij bieden (bulletlijst). */
  highlights: string[]
  /** Eigen foto's van uitgevoerd werk, getoond als galerij op de dienstpagina. */
  gallery?: string[]
  /** Zoektermen waarop deze dienst gevonden mag worden (voor de meta keywords). */
  keywords?: string[]
  /** Veelgestelde vragen: op de pagina én als FAQ-structured-data voor Google. */
  faq?: { q: string; a: string }[]
}

export const SERVICES: Service[] = [
  {
    id: "tuinaanleg",
    title: "Tuinaanleg",
    // Search Console nov 2026: "tuinontwerpen leerdam" (pos. 25) en "tuinaanleg vianen/gorinchem" (pos. 12-14).
    metaTitle: "Tuinaanleg en tuinontwerp in Leerdam e.o. | Slob Tuinen",
    image: "/images/service-tuinaanleg.webp",
    intro: "Een complete tuin, precies zoals u hem voor ogen heeft.",
    summary:
      "Wij leggen complete tuinen aan in Leerdam en omgeving. Van het eerste idee tot de laatste plant, alles in eigen beheer en klaar om er jaren van te genieten.",
    metaDescription:
      "Tuinaanleg in Leerdam en omgeving, van tuinontwerp tot de laatste plant. Grondwerk, bestrating en beplanting in eigen beheer, met Martin als aanspreekpunt.",
    paragraphs: [
      "Een goede tuin begint met een goed plan. We komen langs, kijken naar uw huis en luisteren naar wat u wilt. Samen bedenken we hoe de tuin ingedeeld kan worden. Een strakke tuin bij huis of juist een ruime, groene tuin: het moet passen bij hoe u buiten leeft.",
      "Daarna doen we alles zelf. Het grondwerk, de bestrating, de beschoeiing en de beplanting. Doordat we het hele werk in eigen hand houden, sluit alles op elkaar aan en heeft u maar één aanspreekpunt: Martin.",
      "We kiezen materialen en planten die tegen een stootje kunnen, zodat uw tuin er over een paar jaar nog net zo goed bij ligt. En als we klaar zijn, is de tuin ook echt af.",
    ],
    highlights: [
      "Tuinontwerp en advies op maat",
      "Grondwerk en egalisatie",
      "Bestrating, paden en terrassen",
      "Beplanting, hagen en borders",
      "Hardhouten vlonders en balustrades",
      "Netjes opgeleverd tot in de details",
    ],
    keywords: [
      "tuinaanleg",
      "tuin aanleggen",
      "hovenier Leerdam",
      "tuinaanleg Leerdam",
      "complete tuin aanleggen",
      "tuinontwerp",
      "achtertuin aanleggen",
      "voortuin aanleggen",
      "vlonder aanleggen",
      "vlonder laten aanleggen Leerdam",
      "hardhouten vlonder",
    ],
    faq: [
      {
        q: "Leggen jullie de hele tuin aan of alleen een deel?",
        a: "Beide kan. We leggen complete tuinen aan, van grondwerk en bestrating tot beplanting, maar we pakken net zo goed een deel van de tuin aan. Alles in eigen beheer, met één aanspreekpunt.",
      },
      {
        q: "Verzorgen jullie ook het ontwerp?",
        a: "Ja. We komen langs, luisteren naar uw wensen en denken met u mee over de indeling en materialen, zodat de tuin bij uw huis en manier van buitenleven past.",
      },
      {
        q: "In welke omgeving leggen jullie tuinen aan?",
        a: "In Leerdam en omgeving, waaronder de Vijfheerenlanden, Vianen, Gorinchem, Culemborg en de Betuwe.",
      },
    ],
  },
  {
    id: "grondverzet",
    title: "Grondverzet",
    image: "/images/project-grondverzet-kopje.webp",
    intro: "Graven, verplaatsen en egaliseren met zwaar materieel.",
    summary:
      "Grondverzet in Leerdam en de Betuwe: ontgraven, ophogen, egaliseren en grond afvoeren. Wij hebben het materieel in huis en leveren uw terrein netjes op.",
    paragraphs: [
      "Klein karwei of groot project, we hebben het materieel en de ervaring om vlot door te werken. Een kavel bouwrijp maken, een vijver uitgraven of een terrein ophogen: we pakken het aan zoals het hoort.",
      "We ontgraven, verplaatsen en egaliseren, en voeren de grond af die u niet meer nodig heeft. Daarbij letten we goed op uw perceel en op de omgeving. We houden rekening met kabels en leidingen en laten het terrein strak achter.",
      "Omdat we ook het grond- en straatwerk doen, kunnen we meteen doorpakken. Zo ligt er een goede basis voor bestrating, beplanting of een aanbouw.",
    ],
    highlights: [
      "Ontgraven en uitgraven",
      "Ophogen en egaliseren",
      "Afvoeren van overtollige grond",
      "Kavels bouwrijp maken",
      "Modern materieel, ervaren uitvoering",
    ],
    gallery: [
      "/images/service-grondverzet-work.webp",
      "/images/project-grondverzet-kopje.webp",
    ],
    keywords: [
      "grondverzet",
      "grondverzet Leerdam",
      "grondwerk en grondverzet",
      "ontgraven",
      "terrein ophogen",
      "grond afvoeren",
      "kavel bouwrijp maken",
      "minigraver huren met machinist",
      "grondverzet Betuwe",
    ],
    faq: [
      {
        q: "Wat valt er allemaal onder grondverzet?",
        a: "Onder grondverzet vallen ontgraven en uitgraven, ophogen en egaliseren, het afvoeren van overtollige grond en bijvoorbeeld een kavel bouwrijp maken. We hebben het materieel in eigen beheer.",
      },
      {
        q: "Voeren jullie ook de grond af?",
        a: "Ja. We voeren de grond af die u niet meer nodig heeft en laten het terrein strak en netjes achter.",
      },
      {
        q: "Houden jullie rekening met kabels en leidingen?",
        a: "Zeker. We werken zorgvuldig en houden rekening met kabels, leidingen en de omgeving, zodat er geen verrassingen ontstaan.",
      },
    ],
  },
  {
    id: "beschoeiingswerk",
    title: "Beschoeiingswerk",
    metaTitle: "Beschoeiing plaatsen & vervangen in Leerdam e.o. | Slob Tuinen",
    image: "/images/service-beschoeiing.webp",
    intro: "Beschoeiing plaatsen en vervangen langs sloot, vijver en watergang.",
    summary:
      "Beschoeiing plaatsen of vervangen in Leerdam, de Vijfheerenlanden en de Betuwe. Wij leggen stevige oeverbeschoeiing aan in hardhout, kunststof of composiet, waterpas, op maat en met een verankering die jarenlang meegaat.",
    metaDescription:
      "Beschoeiing plaatsen of rotte beschoeiing vervangen in Leerdam, Gorinchem en de Vijfheerenlanden. In hardhout, kunststof of composiet, stevig verankerd.",
    paragraphs: [
      "Een goede beschoeiing houdt uw oever op zijn plek en geeft de overgang tussen land en water een strakke, nette rand. In een waterrijk gebied als de Vijfheerenlanden, de Alblasserwaard en het Rivierenland is oeverbeschoeiing geen luxe maar noodzaak: zonder stevige walbeschoeiing kalft de kant af, zakt uw grond weg en loopt de sloot dicht.",
      "Wij plaatsen beschoeiing in hardhout, kunststof (bijvoorbeeld een kunststof damwand) of composiet, afhankelijk van uw situatie, budget en gewenste uitstraling. Hardhout heeft een natuurlijke look en gaat zo'n 20 tot 25 jaar mee; kunststof en composiet zijn onderhoudsvrij en gaan vaak 30 jaar of langer mee. Elke beschoeiing komt waterpas en op maat te staan, met stevige palen en een verankering die de druk van grond en water blijvend opvangt.",
      "Staat uw huidige beschoeiing te rotten, begint de oever te verzakken of hangt het schot scheef? Dan is het tijd om de beschoeiing te vervangen. Wij nemen de oude constructie weg, herstellen de oever en plaatsen een nieuwe, duurzame oeverbescherming, zodat uw kant er weer jaren strak bij ligt.",
      "Of het nu gaat om een slootkant, een vijver in de tuin, een bredere watergang of een oever langs een bedrijfsterrein: wij werken in Leerdam en omgeving, waaronder de Vijfheerenlanden, Vianen, Gorinchem, Culemborg en de Betuwe. We houden rekening met de regels van het waterschap (Rivierenland) en leveren het werk netjes op.",
    ],
    highlights: [
      "Beschoeiing plaatsen én vervangen",
      "Hardhout, kunststof damwand of composiet",
      "Oeverbeschoeiing voor sloot, vijver en watergang",
      "Bescherming tegen afkalven en verzakken",
      "Waterpas, op maat en stevig verankerd",
      "Voor particulier en zakelijk in Leerdam e.o.",
    ],
    gallery: [
      "/images/project-vlonder-maarssen-1.webp",
      "/images/project-vlonder-maarssen-2.webp",
      "/images/project-vlonder-maarssen-3.webp",
    ],
    keywords: [
      "beschoeiing",
      "beschoeiing plaatsen",
      "beschoeiing vervangen",
      "beschoeiingswerk",
      "oeverbeschoeiing",
      "oeverbescherming",
      "walbeschoeiing",
      "houten beschoeiing",
      "hardhouten beschoeiing",
      "kunststof beschoeiing",
      "kunststof damwand",
      "composiet beschoeiing",
      "beschoeiing sloot",
      "vijverbeschoeiing",
      "beschoeiing Leerdam",
      "beschoeiing Gorinchem",
      "slootkant beschoeiing vervangen",
      "beschoeiing Vijfheerenlanden",
      "beschoeiingsbedrijf Betuwe",
    ],
    faq: [
      {
        q: "Welk materiaal kan ik het beste kiezen voor mijn beschoeiing: hout, kunststof of composiet?",
        a: "Dat hangt af van uw situatie en wensen. Hardhout heeft een warme, natuurlijke uitstraling en gaat zo'n 20 tot 25 jaar mee. Kunststof (een kunststof damwand) en composiet zijn onderhoudsvrij en gaan vaak 30 jaar of langer mee. We komen graag langs om samen de beste keuze te maken voor uw oever en budget.",
      },
      {
        q: "Hoe lang gaat een beschoeiing mee?",
        a: "De levensduur hangt af van het materiaal, de grondsoort en de belasting op de oever. Een hardhouten beschoeiing gaat gemiddeld 20 tot 25 jaar mee, kunststof en composiet vaak 30 jaar of langer.",
      },
      {
        q: "Wanneer moet ik mijn beschoeiing vervangen?",
        a: "Tijd om te vervangen is er meestal bij rot of scheuren in het hout, een scheefhangend of loskomend schot, of een oever die begint te verzakken of af te kalven. Wij bekijken uw situatie en adviseren eerlijk of herstel of vervangen verstandiger is.",
      },
      {
        q: "Wat is het verschil tussen een beschoeiing en een damwand?",
        a: "Een beschoeiing is doorgaans lager en houdt de grond langs de waterkant tegen. Een damwand is hoger en zwaarder en wordt gebruikt bij een grotere kerende hoogte. Wij adviseren wat past bij uw oever en de hoogte die gekeerd moet worden.",
      },
      {
        q: "Kan ik houten beschoeiing vervangen door kunststof?",
        a: "Ja. Bij vervangen nemen we de oude houten constructie weg, herstellen we de oever en plaatsen we de nieuwe beschoeiing in het materiaal dat u kiest: hardhout, kunststof (bijvoorbeeld een kunststof damwand) of composiet. Kunststof en composiet zijn onderhoudsvrij en gaan vaak 30 jaar of langer mee.",
      },
      {
        q: "Mijn oever kalft af. Wat kan ik doen?",
        a: "Een oever die afkalft of verzakt, is meestal een teken dat de beschoeiing het niet meer houdt of dat er nooit een heeft gestaan. We komen kijken en adviseren eerlijk of herstel genoeg is of dat er een nieuwe beschoeiing moet komen.",
      },
      {
        q: "Plaatsen jullie ook beschoeiing voor particulieren?",
        a: "Ja. We plaatsen beschoeiing langs de sloot of de vijver bij uw huis, en voor bedrijven langs een watergang of een bedrijfsterrein.",
      },
      {
        q: "Heb ik toestemming van het waterschap nodig?",
        a: "Dat hangt af van de watergang en de plek. Het waterschap legt dat vast in zijn waterschapsverordening; rond Leerdam is dat Waterschap Rivierenland. Vraag het daarom vooraf na bij uw waterschap. Bij de uitvoering houden wij rekening met de regels van het waterschap.",
      },
      {
        q: "Wat kost beschoeiing per meter?",
        a: "De prijs per strekkende meter hangt af van het materiaal, de hoogte, de lengte en de bereikbaarheid van de oever. Wij maken graag een vrijblijvende offerte op maat, zodat u vooraf precies weet waar u aan toe bent.",
      },
      {
        q: "In welke regio plaatsen jullie beschoeiing?",
        a: "Wij werken in Leerdam en omgeving, waaronder de Vijfheerenlanden, Vianen, Gorinchem, Culemborg, de Alblasserwaard en de Betuwe.",
      },
    ],
  },
  {
    id: "groenvoorziening",
    title: "Groenvoorziening",
    image: "/images/service-groenvoorziening.webp",
    intro: "Beplanting, hagen en onderhoud.",
    summary:
      "Groenaanleg en onderhoud in Leerdam en omgeving. Wij planten hagen, borders en bomen, en houden uw groen het hele jaar netjes.",
    paragraphs: [
      "Groen maakt een tuin pas af. We planten hagen, borders, bomen en vaste planten, en weten welke soort waar het beste groeit. Welke grond, hoeveel zon en hoeveel onderhoud er bij komt kijken: daar denken we vooraf over na.",
      "Ook na de aanleg blijven we langskomen als u dat wilt. Snoeien, knippen, schoffelen en het groen op peil houden, zodat u er zelf geen omkijken naar heeft.",
      "Van één haag tot al het groen rond uw huis of bedrijfspand: we doen het met zorg en houden de lange termijn in gedachten.",
    ],
    highlights: [
      "Aanplant van hagen, borders en bomen",
      "De juiste plant op de juiste plek",
      "Snoei- en knipwerk",
      "Structureel groenonderhoud",
      "Voor particulier en zakelijk",
    ],
    keywords: [
      "groenvoorziening",
      "groenvoorziening Leerdam",
      "beplanting",
      "hagen planten",
      "tuinonderhoud",
      "snoeiwerk",
      "groenonderhoud bedrijf",
      "hovenier onderhoud",
    ],
    faq: [
      {
        q: "Doen jullie ook het onderhoud na de aanplant?",
        a: "Ja. Als u dat wilt blijven we langskomen voor snoeien, knippen, schoffelen en het op peil houden van het groen, zodat u er zelf geen omkijken naar heeft.",
      },
      {
        q: "Werken jullie ook voor bedrijven?",
        a: "Zeker. We verzorgen groenaanleg en onderhoud voor zowel particulieren als bedrijven en bedrijventerreinen.",
      },
      {
        q: "Kiezen jullie de beplanting voor mij uit?",
        a: "We adviseren de juiste plant op de juiste plek, op basis van grondsoort, zon en het onderhoud dat erbij past. Zo blijft uw groen jaren mooi.",
      },
    ],
  },
  {
    id: "grondwerk",
    title: "Grondwerk",
    image: "/images/service-grondwerk.webp",
    intro: "De basis die u niet ziet, maar die alles bepaalt.",
    summary:
      "Grondwerk in Leerdam en omgeving: ontgraving, fundering, drainage en een waterpas ondergrond. De basis waar u straks niets meer van ziet, maar die alles bepaalt.",
    metaDescription:
      "Grondwerk in Leerdam en omgeving: ontgraving, fundering, drainage en een waterpas ondergrond. De basis onder elk buitenproject.",
    paragraphs: [
      "Goed grondwerk is de basis van elk buitenproject. Wat er onder de grond gebeurt, bepaalt of uw bestrating vlak blijft liggen en of planten goed groeien. Daar doen we geen concessies aan.",
      "We verzorgen de ontgraving, de fundering, de drainage en een waterpas voorbereide ondergrond. Met de juiste opbouw en afwatering voorkomen we verzakking en wateroverlast, problemen die anders pas later opduiken en dan duur zijn om te herstellen.",
      "U ziet het straks niet meer terug, maar het bepaalt wel het eindresultaat. Met goed grondwerk ligt er een terrein dat jarenlang strak en stabiel blijft.",
      "Daarnaast graven we proefsleuven om kabels en leidingen vrij te leggen voordat er echt gegraven wordt. Dat doen we met een minigraver van 2,5 ton, waarbij we de laatste laag rond de leidingen met de hand afwerken. Voor spoed zijn we 24 uur per dag bereikbaar: bij een lekkage, een storing of een geraakte kabel staan we snel op locatie.",
    ],
    highlights: [
      "Ontgraving en fundering",
      "Drainage en afwatering",
      "Waterpas voorbereide ondergrond",
      "Proefsleuven voor kabels en leidingen",
      "Minigraver van 2,5 ton, ook op krappe plekken",
      "24/7 bereikbaar voor spoed",
      "Voorkomt verzakking en wateroverlast",
      "Basis voor bestrating en beplanting",
    ],
    gallery: [
      "/images/project-grondwerk-proefsleuven-leerdam-1.webp",
      "/images/project-grondwerk-proefsleuven-leerdam-2.webp",
    ],
    keywords: [
      "grondwerk",
      "grondwerk Leerdam",
      "fundering aanleggen",
      "drainage aanleggen",
      "ondergrond voorbereiden",
      "afwatering tuin",
      "bouwrijp maken",
      "grondwerker",
      "proefsleuven graven",
      "kabels en leidingen lokaliseren",
      "proefsleuven Leerdam",
      "spoed grondwerk",
      "minigraver met machinist",
      "graafwerk spoed 24/7",
    ],
    faq: [
      {
        q: "Waarom is goed grondwerk zo belangrijk?",
        a: "Wat er onder de grond gebeurt, bepaalt of uw bestrating vlak blijft liggen en of planten goed groeien. Met de juiste opbouw, fundering en afwatering voorkomen we verzakking en wateroverlast.",
      },
      {
        q: "Leggen jullie ook drainage aan?",
        a: "Ja. We verzorgen drainage en afwatering, zodat regenwater goed wegloopt en u geen wateroverlast krijgt.",
      },
      {
        q: "Graven jullie ook proefsleuven voor kabels en leidingen?",
        a: "Ja. We leggen kabels en leidingen vrij met een minigraver van 2,5 ton en werken de laatste laag rond de leidingen met de hand af, zodat er niets beschadigd raakt. De sleuf zetten we veilig af, zodat verkeer en bewoners erlangs kunnen.",
      },
      {
        q: "Kan ik jullie bellen bij spoed?",
        a: "Voor spoed zijn we 24 uur per dag bereikbaar. Bij een lekkage, een storing of een geraakte kabel komen we met de minigraver ter plaatse om het probleem vrij te graven.",
      },
      {
        q: "Kunnen jullie na het grondwerk ook de bestrating leggen?",
        a: "Zeker. Omdat we ook straatwerk en tuinaanleg doen, pakken we meteen door op een goed voorbereide ondergrond.",
      },
    ],
  },
  {
    id: "straatwerk",
    title: "Straatwerk",
    metaTitle: "Straatwerk & bestrating in Leerdam e.o. | Slob Tuinen",
    image: "/images/service-straatwerk.webp",
    intro: "Strakke opritten, paden en terrassen.",
    summary:
      "Straatwerk en bestrating in Leerdam en omgeving. Strakke opritten, paden en terrassen met nette voegen en een goede afwatering, die blijven liggen.",
    paragraphs: [
      "Bestrating waar u jaren plezier van heeft, begint bij een goede ondergrond en eindigt bij strak gelegde stenen. Een oprit, een terras of een tuinpad: we leggen het netjes en met aandacht.",
      "We doen het hele werk. De ondergrond voorbereiden, zorgen voor de juiste afwatering en de stenen leggen met nette voegen en een goede kantopsluiting. Zo blijft uw bestrating vlak liggen en zakt er niets weg.",
      "Klinkers, betontegels of natuursteen: we helpen u kiezen in materiaal en legpatroon, en leggen straatwerk dat blijft liggen.",
    ],
    highlights: [
      "Opritten, paden en terrassen",
      "Strakke voegen en kantopsluiting",
      "Goede afwatering en afschot",
      "Klinkers, tegels of natuursteen",
      "Degelijke voorbereiding van de ondergrond",
    ],
    gallery: [
      "/images/service-straatwerk-work-1.webp",
      "/images/service-straatwerk-work-2.webp",
      "/images/service-straatwerk-work-3.webp",
    ],
    keywords: [
      "straatwerk",
      "straatwerk Leerdam",
      "bestrating Leerdam",
      "bestrating",
      "oprit bestraten",
      "terras aanleggen",
      "klinkers leggen",
      "sierbestrating",
      "stratenmaker Leerdam",
    ],
    faq: [
      {
        q: "Welke bestrating kan ik kiezen?",
        a: "Klinkers, betontegels of natuursteen. We helpen u kiezen in materiaal en legpatroon dat past bij uw huis en gebruik, en dat blijft liggen.",
      },
      {
        q: "Zorgen jullie ook voor een goede afwatering?",
        a: "Ja. We leggen de bestrating met het juiste afschot en een goede kantopsluiting, zodat regenwater wegloopt en er niets wegzakt.",
      },
      {
        q: "Leggen jullie ook de ondergrond aan?",
        a: "Zeker. We doen het hele werk, van het voorbereiden en verdichten van de ondergrond tot het strak leggen en aftrillen van de stenen.",
      },
    ],
  },
]

export function getServiceById(id: string) {
  return SERVICES.find((s) => s.id === id)
}

export type Project = {
  title: string
  location: string
  image: string
  /** Extra foto's, getoond als galerij op de detailpagina. */
  gallery?: string[]
  size: "tall" | "wide" | "regular"
  /** Wanneer gezet, is de projectkaart klikbaar naar /projecten/[slug]. */
  slug?: string
  /** Opleverdatum (YYYY-MM-DD). Voedt de <lastmod> in de sitemap. */
  date?: string
  /** Korte samenvatting, dient als lead én als SEO meta-description. */
  summary?: string
  /** Beschrijvende alinea's voor de detailpagina. */
  body?: string[]
  /** Uitgevoerde werkzaamheden (bulletlijst). */
  highlights?: string[]
  /** Diensten die bij dit project zijn ingezet. */
  services?: string[]
}

const PROJECT_ENTRIES: Project[] = [
  {
    title: "Oprit bestraten in Asperen",
    location: "Asperen",
    image: "/images/project-oprit-asperen-1.webp",
    gallery: [
      "/images/project-oprit-asperen-1.webp",
      "/images/project-oprit-asperen-2.webp",
      "/images/project-oprit-asperen-3.webp",
      "/images/project-oprit-asperen-4.webp",
      "/images/project-oprit-asperen-5.webp",
      "/images/project-oprit-asperen-6.webp",
      "/images/project-oprit-asperen-7.webp",
      "/images/project-oprit-asperen-voor.webp",
    ],
    size: "wide",
    slug: "oprit-asperen",
    date: "2026-11-05",
    summary:
      "Lange oprit in Asperen bestraat met antraciet kasseien. Strak uitgezet met de bouwlaser, gelegd op een verdicht zandbed en stevig genoeg voor de auto.",
    body: [
      "Deze oprit in Asperen loopt vanaf de straat langs de woning door naar achteren, tot aan de schuur. De wens was een oprit die stevig genoeg is om op te rijden en tegelijk past bij het landelijke karakter van de woning. De keuze viel op donkere kasseien met afgeronde, getrommelde koppen.",
      "We zijn begonnen met het grondwerk. De oprit is uitgegraven en op hoogte gebracht met onze minigraver. Met een bouwlaser op statief hebben we de hoogtes uitgezet, zodat de oprit overal het juiste afschot krijgt en het regenwater weg kan lopen.",
      "Daarna is het zandbed aangebracht, afgereid en verdicht met de trilplaat. De kasseien zijn machinaal gelegd, met een legklem aan de minigraver die telkens een hele laag stenen in één keer neerlegt. Langs een strak gespannen richtsnoer sluiten de lagen precies op elkaar aan en met de rubberen hamer is alles op zijn plek getikt. Door die werkwijze ligt de oprit recht in lijn en blijft de bestrating ook onder het gewicht van een auto vlak liggen.",
      "Het resultaat is een sfeervolle, degelijke oprit van antraciet kasseien die mooi aansluit bij de woning en de groene borders erlangs. Wilt u ook een oprit laten bestraten in Asperen, Leerdam of de rest van de Betuwe? Martin komt graag langs om mee te kijken.",
    ],
    highlights: [
      "Oprit uitgegraven en op hoogte gebracht met de minigraver",
      "Hoogtes en afschot uitgezet met een bouwlaser",
      "Zandbed afgereid en verdicht met de trilplaat",
      "Antraciet kasseien machinaal gelegd met een legklem aan de minigraver",
      "Strak in lijn gelegd langs een richtsnoer",
      "Stevig genoeg om met de auto op te rijden",
    ],
    services: ["Straatwerk", "Grondwerk"],
  },
  {
    title: "Schutting plaatsen in Leerdam",
    location: "Leerdam",
    image: "/images/project-schutting-leerdam-1.webp",
    gallery: [
      "/images/project-schutting-leerdam-1.webp",
      "/images/project-schutting-leerdam-2.webp",
      "/images/project-schutting-leerdam-3.webp",
      "/images/project-schutting-leerdam-4.webp",
      "/images/project-schutting-leerdam-5.webp",
    ],
    size: "wide",
    slug: "schutting-leerdam",
    date: "2026-11-05",
    summary:
      "In Leerdam vervingen wij een oude schutting vol klimop door een strakke schutting met donkere, horizontale planken. Inclusief opruimen en afvoeren.",
    body: [
      "Bij deze woning in Leerdam stond langs het achterpad een oude houten schutting die volledig was overgroeid met klimop. De planken waren aan het eind van hun leven en de begroeiing nam steeds meer ruimte in op het smalle pad. Tijd voor een nieuwe, strakke afscheiding.",
      "We zijn begonnen met opruimen. De klimop, de struiken en de oude schutting zijn verwijderd. Met onze kleine minigraver hebben we de wortels en de oude bestrating en opsluiting eruit gehaald en het puin met de kruiwagen afgevoerd. Zo lag er weer een schone ondergrond om op te bouwen.",
      "Daarna is de nieuwe schutting geplaatst, met donkere, horizontale planken tussen stevige staanders. De schutting staat recht in lijn langs het pad en sluit netjes aan op de bestaande bestrating. Het achterpad is daardoor weer ruim, verzorgd en goed begaanbaar.",
      "Het resultaat is een moderne schutting die jarenlang privacy geeft en geen onderhoud aan klimop meer vraagt. Wilt u ook een schutting laten plaatsen in Leerdam of omgeving? Bel of app Martin voor een vrijblijvende offerte.",
    ],
    highlights: [
      "Oude, overwoekerde schutting verwijderd",
      "Klimop, struiken en wortels opgeruimd",
      "Oude bestrating en opsluiting uitgegraven met de minigraver",
      "Nieuwe schutting met donkere, horizontale planken",
      "Recht in lijn langs het achterpad geplaatst",
    ],
    services: ["Schuttingwerk", "Grondverzet", "Tuinaanleg"],
  },
  {
    title: "Grondwerk in Bleskensgraaf",
    location: "Bleskensgraaf",
    image: "/images/project-grondwerk-bleskensgraaf-1.webp",
    gallery: [
      "/images/project-grondwerk-bleskensgraaf-1.webp",
      "/images/project-grondwerk-bleskensgraaf-2.webp",
      "/images/project-grondwerk-bleskensgraaf-3.webp",
      "/images/project-grondwerk-bleskensgraaf-4.webp",
    ],
    size: "wide",
    slug: "grondwerk-bleskensgraaf",
    date: "2026-11-05",
    summary:
      "Grondwerk bij nieuwbouw in Bleskensgraaf. De grond langs de woningen is afgegraven, op hoogte gebracht en vlak afgewerkt, klaar voor de inrichting.",
    body: [
      "In Bleskensgraaf, in de Alblasserwaard, mochten we het grondwerk doen bij nieuwbouwwoningen. Na de bouw lag de strook naast de woningen er ongelijk bij, met bouwzand, sporen van het bouwverkeer en hoogteverschillen. Voordat daar iets aangelegd kan worden, moet de ondergrond eerst goed op orde zijn.",
      "Met onze minishovel hebben we de grond afgegraven en verplaatst. Daarna is het hele vlak op de juiste hoogte gebracht ten opzichte van de bestaande bestrating en de borders. Met een gespannen koord als leidraad hebben we de lijnen en hoogtes strak uitgezet.",
      "Tot slot is de grond vlak afgewerkt, zodat hij netjes aansluit op de opsluiting van de bestrating en op de beplanting langs de erfgrens. Zo ligt er een strakke, gelijkmatige ondergrond die klaar is voor de verdere inrichting.",
      "Goed grondwerk zie je later niet meer terug, maar het bepaalt wel of een tuin of bestrating jaren mooi blijft. Heeft u grondwerk nodig in Bleskensgraaf, Molenlanden of elders in de Alblasserwaard? Martin denkt graag met u mee.",
    ],
    highlights: [
      "Grondwerk bij nieuwbouwwoningen",
      "Grond afgegraven en verplaatst met de minishovel",
      "Vlak op hoogte gebracht en strak uitgezet met een koord",
      "Netjes aansluitend op bestaande bestrating en borders",
    ],
    services: ["Grondwerk", "Grondverzet"],
  },
  {
    title: "Vlonder Leerdam",
    location: "Leerdam",
    image: "/images/project-vlonder-leerdam-1.webp",
    gallery: [
      "/images/project-vlonder-leerdam-1.webp",
      "/images/project-vlonder-leerdam-2.webp",
      "/images/project-vlonder-leerdam-3.webp",
      "/images/project-vlonder-leerdam-4.webp",
      "/images/project-vlonder-leerdam-5.webp",
    ],
    size: "wide",
    slug: "vlonder-leerdam",
    date: "2026-10-08",
    summary:
      "In Leerdam legden wij een ruime hardhouten vlonder aan met een balustrade, ingebouwde verlichting en boomvakken rond de bestaande leibomen, met vrij uitzicht op het water.",
    body: [
      "Deze tuin in Leerdam ligt aan het water en heeft een verhoogd terras direct aan de woning. De wens was een vlonder die de hele breedte van het terras benut, veilig is aan de randen en de bestaande elementen in de tuin een plek geeft: de houten staanders van de overkapping en de rij leibomen langs de schutting.",
      "We zijn begonnen met een waterpas gestelde onderconstructie, met genoeg ruimte onder de planken zodat het hout kan ventileren en drogen. Daarop zijn de geribbelde hardhouten vlonderplanken gelegd, die stroef blijven als het nat is. Rond de staanders van de overkapping zijn de planken netjes ingepast, en in de vlonder zijn spots ingebouwd zodat het terras ook 's avonds bruikbaar is.",
      "Langs de randen staat een hardhouten balustrade met een stevige handregel en een tussenregel. Die zorgt voor veiligheid bij het hoogteverschil naar het lagere terras, zonder het uitzicht op het water weg te nemen. De bestaande leibomen kregen elk een eigen boomvak in de vlonder, zodat de stammen de ruimte houden en de bomen gewoon kunnen blijven staan.",
      "Het resultaat is een vlonderterras van hardhout dat jarenlang meegaat: ruim, veilig, mooi verlicht en met de bomen en het water als vanzelfsprekend onderdeel van de tuin. Wilt u ook een vlonder laten aanleggen in Leerdam of omgeving? Martin komt graag langs om mee te kijken.",
    ],
    highlights: [
      "Hardhouten vlonder met geribbelde, stroeve planken",
      "Waterpas onderconstructie met ventilatie onder de planken",
      "Hardhouten balustrade met handregel en tussenregel",
      "Inbouwspots in de vlonder voor sfeer en veiligheid",
      "Boomvakken rond de bestaande leibomen",
      "Planken ingepast rond de staanders van de overkapping",
    ],
    services: ["Tuinaanleg"],
  },
  {
    title: "Tuinaanleg Dalem",
    location: "Dalem",
    image: "/images/project-dalem-1.webp",
    gallery: [
      "/images/project-dalem-1.webp",
      "/images/project-dalem-2.webp",
      "/images/project-dalem-3.webp",
    ],
    size: "wide",
    slug: "tuinaanleg-dalem",
    date: "2026-07-09",
    summary:
      "In Dalem legden wij een complete achtertuin aan: een strakke bestrating van getrommelde klinkers en een warm hardhouten vlonder rond de bestaande bomen.",
    body: [
      "Voor deze tuin in Dalem mochten we de hele achtertuin opnieuw inrichten. De wens was een onderhoudsarme tuin met een warme, natuurlijke uitstraling waar het fijn zitten is, met behoud van de bestaande leibomen tegen de schutting.",
      "We zijn begonnen met het grondwerk en een goed voorbereide, waterpas ondergrond. Daarna hebben we de bestrating gelegd met getrommelde klinkers in een rustig legverband, met nette kantopsluiting zodat alles strak blijft liggen. Rond de bomen legden we een hardhouten vlonder, netjes ingepast met uitsparingen zodat de stammen de ruimte houden om te groeien.",
      "Het resultaat is een complete, gebruiksklare tuin: een ruim terras om te zitten, een warm houten vlonder en genoeg plek voor potten en beplanting. Onderhoudsarm en klaar om jaren van te genieten.",
    ],
    highlights: [
      "Grondwerk en waterpas voorbereide ondergrond",
      "Bestrating met getrommelde klinkers en nette kantopsluiting",
      "Hardhouten vlonder, ingepast rond de bestaande bomen",
      "Ruimte voor beplanting en potten",
      "Onderhoudsarm en strak opgeleverd",
    ],
    services: ["Grondwerk", "Straatwerk", "Tuinaanleg"],
  },
  {
    title: "Tuinaanleg Vianen",
    location: "Vianen",
    image: "/images/project-tuinaanleg-vianen-1.webp",
    gallery: [
      "/images/project-tuinaanleg-vianen-1.webp",
      "/images/project-tuinaanleg-vianen-2.webp",
    ],
    size: "wide",
    slug: "tuinaanleg-vianen",
    date: "2026-07-09",
    summary:
      "In Vianen legden wij een strak terras met grootformaat tegels aan, met bestrating langs de woning en een nette afwerking tegen de schutting.",
    body: [
      "Voor deze tuin in Vianen was de wens een strak, onderhoudsarm terras waar het fijn zitten is. We begonnen met een goed voorbereide, waterpas ondergrond zodat de tegels vlak blijven liggen en het water goed wegloopt.",
      "Het terras is gelegd met grootformaat tegels in een rustige tint, netjes ingepast tegen de schutting en de woning. Langs de zijkant zorgden we voor bestrating met een nette kantopsluiting, zodat het geheel strak op elkaar aansluit.",
    ],
    highlights: [
      "Waterpas voorbereide ondergrond",
      "Terras met grootformaat tegels",
      "Bestrating langs de woning",
      "Nette kantopsluiting",
      "Strak en onderhoudsarm opgeleverd",
    ],
    services: ["Tuinaanleg", "Straatwerk"],
  },
  {
    title: "Tuinaanleg Dussen",
    location: "Dussen",
    image: "/images/project-tuinaanleg-dussen-1.webp",
    gallery: [
      "/images/project-tuinaanleg-dussen-1.webp",
      "/images/project-tuinaanleg-dussen-2.webp",
      "/images/project-tuinaanleg-dussen-3.webp",
    ],
    size: "regular",
    slug: "tuinaanleg-dussen",
    date: "2026-07-09",
    summary:
      "Een onderhoudsarme voortuin in Dussen met siergrind, strakke plantenbakken van betonblokken en een net pad naar de voordeur.",
    body: [
      "Voor deze voortuin in Dussen was de wens een verzorgde, onderhoudsarme uitstraling met weinig omkijken. We hebben de tuin opnieuw ingericht met een basis van siergrind en strakke plantvakken.",
      "De plantenbakken zijn opgebouwd uit nette betonblokken in grijs en antraciet, gevuld met aarde en klaar voor beplanting. Een strak pad leidt naar de voordeur, met de bestrating netjes aangesloten op de bestaande stoep.",
    ],
    highlights: [
      "Onderhoudsarme voortuin",
      "Siergrind als basis",
      "Plantenbakken van betonblokken",
      "Net toegangspad naar de voordeur",
      "Strak en verzorgd afgewerkt",
    ],
    services: ["Tuinaanleg", "Groenvoorziening", "Straatwerk"],
  },
  {
    title: "Straatwerk Gouda",
    location: "Gouda",
    image: "/images/project-straatwerk-gouda-1.webp",
    gallery: [
      "/images/project-straatwerk-gouda-1.webp",
      "/images/project-straatwerk-gouda-2.webp",
      "/images/project-straatwerk-gouda-3.webp",
      "/images/project-straatwerk-gouda-4.webp",
    ],
    size: "wide",
    slug: "straatwerk-gouda",
    date: "2026-07-09",
    summary:
      "Een ruime oprit in Gouda opnieuw bestraat: van egaliseren en zandbed tot een strak gelegde, egale verharding rond het huis.",
    body: [
      "Voor deze woning in Gouda mochten we de ruime oprit opnieuw bestraten. We zijn begonnen met het opnemen van de oude verharding, het egaliseren van de ondergrond en het aanbrengen van een goed verdicht zandbed.",
      "Daarna hebben we de bestrating strak gelegd, netjes ingepast rond de bestaande bomen en de gevel. Het resultaat is een egale, ruime oprit met volop plek om te parkeren, die vlak blijft liggen en jaren meegaat.",
    ],
    highlights: [
      "Opnemen van de oude verharding",
      "Egaliseren en verdicht zandbed",
      "Bestrating strak gelegd rond bestaande bomen",
      "Ruime, egale parkeerruimte",
      "Vlak en degelijk opgeleverd",
    ],
    services: ["Straatwerk", "Grondwerk", "Grondverzet"],
  },
  {
    title: "Schutting Dalem",
    location: "Dalem",
    image: "/images/project-schutting-dalem-1.webp",
    gallery: [
      "/images/project-schutting-dalem-1.webp",
      "/images/project-schutting-dalem-2.webp",
    ],
    size: "regular",
    slug: "schutting-dalem",
    date: "2026-07-09",
    summary:
      "In Dalem plaatsten wij een strakke hardhouten schutting met stevige antracieten palen, die de tuin een nette, afgeschermde rand geeft.",
    body: [
      "Voor deze nieuwbouwtuin in Dalem plaatsten we een strakke hardhouten schutting. De houten schermen zijn gecombineerd met stevige antracieten palen, wat een moderne, verzorgde uitstraling geeft.",
      "Alles is waterpas en op maat geplaatst, met een stevige verankering die de schermen jarenlang op hun plek houdt. Zo krijgt de tuin een nette afscheiding en meer privacy, klaar om verder ingericht te worden.",
    ],
    highlights: [
      "Hardhouten schermen",
      "Stevige antracieten palen",
      "Waterpas en op maat geplaatst",
      "Stevige verankering",
      "Strakke, moderne uitstraling",
    ],
    services: ["Schuttingwerk", "Tuinaanleg"],
  },
  {
    title: "Plantenbakken op maat",
    location: "Leerdam e.o.",
    image: "/images/project-plantenbakken-1.webp",
    gallery: [
      "/images/project-plantenbakken-1.webp",
      "/images/project-plantenbakken-2.webp",
    ],
    size: "wide",
    slug: "plantenbakken-op-maat",
    date: "2026-07-16",
    summary:
      "Op maat gemetselde plantenbakken van stapelblokken, afgewerkt met een strakke hardstenen rand die netjes is gelijmd en afgekit.",
    body: [
      "Voor deze klus maakten wij drie plantenbakken volledig op maat. De bakken zijn opgebouwd uit stapelblokken en waterpas gelijmd, zodat ze strak en stevig staan en jarenlang op hun plek blijven.",
      "De bovenrand is afgewerkt met natuursteen (hardsteen), netjes op verstek gezaagd in de hoeken en strak op de bakken gelijmd. Alle naden zijn zorgvuldig afgekit voor een verzorgde, waterdichte afwerking. De bakken zijn gevuld met tuinaarde en klaar voor beplanting.",
      "Het resultaat is een set robuuste, onderhoudsarme plantenbakken die de tuin een luxe, strakke uitstraling geven en perfect aansluiten op de bestaande bestrating.",
    ],
    highlights: [
      "Drie plantenbakken volledig op maat",
      "Stapelblokken waterpas gelijmd",
      "Hardstenen rand, op verstek en strak gelijmd",
      "Naden netjes afgekit en waterdicht afgewerkt",
      "Gevuld met tuinaarde, klaar voor beplanting",
    ],
    services: ["Tuinaanleg", "Straatwerk"],
  },
  {
    title: "Straatwerk Nieuwegein",
    location: "Nieuwegein",
    image: "/images/project-straatwerk-nieuwegein-1.webp",
    gallery: ["/images/project-straatwerk-nieuwegein-1.webp"],
    size: "tall",
    slug: "straatwerk-nieuwegein",
    date: "2026-07-16",
    summary:
      "Een nieuwe oprit in Nieuwegein bestraat met gebakken klinkers in een strak legverband, afgewerkt met een contrasterende kantband rondom.",
    body: [
      "Voor deze woning in Nieuwegein legden wij de oprit volledig opnieuw aan. We begonnen met het opnemen van de oude situatie, het egaliseren van de ondergrond en het aanbrengen van een goed verdicht zandbed, zodat de bestrating vlak blijft liggen en het water goed wegloopt.",
      "De oprit is bestraat met gebakken klinkers in een warme, genuanceerde kleur, gelegd in een strak halfsteensverband. Rondom brachten we een contrasterende kantband aan die het geheel netjes omlijst en de verharding stevig op zijn plek houdt.",
      "Het resultaat is een verzorgde, egale oprit met een tijdloze uitstraling, ruim genoeg om op te parkeren en klaar om jaren mee te gaan.",
    ],
    highlights: [
      "Opnemen van de oude verharding",
      "Egaliseren en verdicht zandbed",
      "Gebakken klinkers in strak halfsteensverband",
      "Contrasterende kantband rondom",
      "Vlak en degelijk opgeleverd",
    ],
    services: ["Straatwerk", "Grondwerk"],
  },
  {
    title: "Terras met flagstones",
    location: "Leerdam e.o.",
    image: "/images/project-flagstones-1.webp",
    gallery: ["/images/project-flagstones-1.webp"],
    size: "tall",
    slug: "tuinaanleg-flagstones",
    date: "2026-07-16",
    summary:
      "Een ruim terras aangelegd met natuurstenen flagstones, strak afgevoegd met vloeibare voegmortel voor een naadloze, onderhoudsarme afwerking.",
    body: [
      "Voor deze karakteristieke woning legden wij een ruim terras aan met natuurstenen flagstones. De onregelmatige natuursteen geeft het terras een warme, landelijke uitstraling die perfect past bij het pand.",
      "We begonnen met een goed voorbereide, stabiele ondergrond zodat de stenen vlak liggen en het water goed wegloopt. De flagstones zijn met zorg gepast en gelegd, en vervolgens volledig afgevoegd met vloeibare voegmortel. Die afwerking zorgt voor een strakke, gesloten voeg waar geen onkruid tussen groeit en die jarenlang mooi blijft.",
      "Het resultaat is een sfeervol en onderhoudsarm terras met een natuurlijke look, klaar om van te genieten.",
    ],
    highlights: [
      "Terras van natuurstenen flagstones",
      "Stabiel voorbereide ondergrond",
      "Flagstones met zorg gepast en gelegd",
      "Volledig afgevoegd met vloeibare voegmortel",
      "Onderhoudsarm en onkruidvrij afgewerkt",
    ],
    services: ["Tuinaanleg", "Straatwerk"],
  },
  {
    title: "Tuinaanleg Gorinchem",
    location: "Gorinchem",
    image: "/images/project-gorinchem-3.webp",
    gallery: [
      "/images/project-gorinchem-3.webp",
      "/images/project-gorinchem-2.webp",
      "/images/project-gorinchem-4.webp",
      "/images/project-gorinchem-5.webp",
      "/images/project-gorinchem-1.webp",
    ],
    size: "wide",
    slug: "tuinaanleg-gorinchem",
    date: "2026-07-16",
    summary:
      "Een complete achtertuin in Gorinchem: het terras opgehoogd met een houten damwand en keramische tegels, waaltjespaden door de tuin en een onderheide betonvloer als stevige basis.",
    body: [
      "Voor deze woning in Gorinchem hebben wij de complete achtertuin opnieuw aangelegd. Omdat het terras op hoogte moest komen, plaatsten we een stevige houten damwand als keerwand, waarmee we de tuin netjes op niveau brachten.",
      "Het verhoogde terras werd afgewerkt met keramische tegels, strak gelegd en afgevoegd voor een moderne, onderhoudsarme uitstraling. Een hardhouten trap verbindt het terras met de rest van de tuin. Door de tuin legden we sfeervolle paden van waaltjes, netjes ingepast met een strakke kantopsluiting.",
      "Daarnaast realiseerden we een onderheide betonvloer als stevige, zakvrije basis, bijvoorbeeld voor een overkapping of berging. Zo kreeg de tuin een complete, duurzame inrichting die jaren meegaat.",
    ],
    highlights: [
      "Houten damwand als keerwand voor een verhoogd terras",
      "Keramische tegels, strak gelegd en afgevoegd",
      "Hardhouten trap naar de tuin",
      "Sfeervolle waaltjespaden met kantopsluiting",
      "Onderheide betonvloer als stevige basis",
    ],
    services: ["Tuinaanleg", "Straatwerk", "Grondwerk"],
  },
  {
    title: "Tuinaanleg Leerdam",
    location: "Leerdam",
    image: "/images/project-leerdam-3.webp",
    gallery: [
      "/images/project-leerdam-3.webp",
      "/images/project-leerdam-1.webp",
      "/images/project-leerdam-4.webp",
      "/images/project-leerdam-2.webp",
    ],
    size: "wide",
    slug: "tuinaanleg-leerdam",
    date: "2026-07-16",
    summary:
      "Een strak vernieuwde achtertuin in Leerdam met een ruim terras, nette borders en grindpaden met kantopsluiting, klaar voor beplanting en gazon.",
    body: [
      "Voor deze tuin in Leerdam legden wij een compleet nieuwe achtertuin aan. Het ruime terras is bestraat met strakke tegels in een donkere tint, netjes ingepast tegen de woning en de schutting.",
      "Door de tuin maakten we nette grindpaden, afgezet met een strakke kantopsluiting zodat alles mooi gescheiden blijft. Langs de randen legden we borders aan, voorbereid en gevuld met tuinaarde en klaar voor beplanting. Ook de composieten schutting zorgt voor een verzorgde, onderhoudsarme afscheiding.",
      "Het resultaat is een strakke, onderhoudsarme tuin met een duidelijke indeling van terras, paden en groen, klaar om verder in te richten en van te genieten.",
    ],
    highlights: [
      "Ruim terras met strakke tegels",
      "Grindpaden met nette kantopsluiting",
      "Borders voorbereid voor beplanting",
      "Onderhoudsarme composieten schutting",
      "Strakke, duidelijke tuinindeling",
    ],
    services: ["Tuinaanleg", "Straatwerk", "Groenvoorziening"],
  },
  {
    title: "Betonvloer Arkel",
    location: "Arkel",
    image: "/images/project-betonvloer-arkel-3.webp",
    gallery: [
      "/images/project-betonvloer-arkel-3.webp",
      "/images/project-betonvloer-arkel-1.webp",
      "/images/project-betonvloer-arkel-2.webp",
      "/images/project-betonvloer-arkel-4.webp",
    ],
    size: "wide",
    slug: "betonvloer-arkel",
    date: "2026-07-16",
    summary:
      "Een gewapende betonvloer in Arkel, vakkundig gestort en strak gevlinderd voor een egale, sterke en onderhoudsarme ondervloer.",
    body: [
      "Voor deze klus in Arkel legden wij een gewapende betonvloer aan als stevige, duurzame basis, bijvoorbeeld voor een overkapping, tuinhuis of berging. We begonnen met het uitgraven en waterpas voorbereiden van de ondergrond en het plaatsen van een nette bekisting.",
      "Vervolgens brachten we de wapening (betonstaal) aan, zodat de vloer sterk is en niet scheurt. De beton is in één keer gestort en zorgvuldig uitgevlakt. Daarna hebben we de vloer machinaal gevlinderd voor een strakke, egale en gladde afwerking.",
      "Het resultaat is een vlakke, gewapende betonvloer die tegen een stootje kan en jarenlang meegaat, klaar om op te bouwen.",
    ],
    highlights: [
      "Ondergrond uitgegraven en waterpas voorbereid",
      "Nette bekisting geplaatst",
      "Gewapend met betonstaal tegen scheuren",
      "In één keer gestort en uitgevlakt",
      "Strak machinaal gevlinderd",
    ],
    services: ["Grondwerk", "Grondverzet"],
  },
  {
    title: "Straatwerk Lexmond",
    location: "Lexmond",
    image: "/images/project-straatwerk-lexmond-3.webp",
    gallery: [
      "/images/project-straatwerk-lexmond-3.webp",
      "/images/project-straatwerk-lexmond-1.webp",
      "/images/project-straatwerk-lexmond-2.webp",
    ],
    size: "wide",
    slug: "straatwerk-lexmond",
    date: "2026-07-16",
    summary:
      "Compleet straatwerk in Lexmond: een ruime, strak bestrate oprit met nieuwe parkeervakken en een border met staptegels rondom het huis.",
    body: [
      "Voor deze woning in Lexmond verzorgden wij het complete straatwerk. We begonnen met het bouwrijp maken en waterpas voorbereiden van de ondergrond met een goed verdicht zandbed, zodat de bestrating vlak blijft liggen en het water goed wegloopt.",
      "De ruime oprit is bestraat met gebakken klinkers in een strak keperverband, met duidelijk afgezette parkeervakken in een contrasterende steen. Rondom het huis legden we een nette border met grind en staptegels, die het geheel afmaakt en een verzorgde looproute langs de gevel geeft.",
      "Het resultaat is een ruime, praktische en verzorgde bestrating met volop parkeerruimte, die vlak blijft liggen en jaren meegaat.",
    ],
    highlights: [
      "Ondergrond bouwrijp gemaakt en verdicht zandbed",
      "Oprit in gebakken klinkers, strak keperverband",
      "Duidelijke parkeervakken in contrasterende steen",
      "Border met grind en staptegels rondom het huis",
      "Ruim, praktisch en netjes opgeleverd",
    ],
    services: ["Straatwerk", "Grondwerk"],
  },
  {
    title: "Groenvoorziening Schelluinen",
    location: "Schelluinen",
    image: "/images/project-groen-schelluinen-1.webp",
    gallery: [
      "/images/project-groen-schelluinen-1.webp",
      "/images/project-groen-schelluinen-2.webp",
      "/images/project-groen-schelluinen-3.webp",
      "/images/project-groen-schelluinen-4.webp",
      "/images/project-groen-schelluinen-5.webp",
      "/images/project-groen-schelluinen-6.webp",
    ],
    size: "wide",
    slug: "groenvoorziening-schelluinen",
    date: "2026-07-16",
    summary:
      "Groenonderhoud in Schelluinen: hagen en struiken strak in bolvorm gesnoeid en de tuin netjes winterklaar gemaakt.",
    body: [
      "Voor deze tuin in Schelluinen verzorgden wij het groenonderhoud. De aanwezige hagen en struiken hebben we strak in bolvorm gesnoeid, waardoor de tuin een verzorgde, speelse en tijdloze uitstraling krijgt.",
      "Naast het vormsnoeien hebben we de tuin volledig winterklaar gemaakt: snoeiafval afgevoerd, randen netjes afgestoken en het groen teruggebracht in model. Zo staat de tuin er het hele seizoen verzorgd bij en komt hij in het voorjaar sterk terug.",
      "Het resultaat is een strak onderhouden, groene tuin die met minimaal onderhoud jaarrond mooi blijft.",
    ],
    highlights: [
      "Hagen en struiken strak in bolvorm gesnoeid",
      "Vormsnoei voor een verzorgde uitstraling",
      "Snoeiafval afgevoerd",
      "Randen afgestoken en groen in model",
      "Tuin volledig winterklaar gemaakt",
    ],
    services: ["Groenvoorziening"],
  },
  {
    title: "Voortuin Dalem",
    location: "Dalem",
    image: "/images/project-dalem2-3.webp",
    gallery: [
      "/images/project-dalem2-3.webp",
      "/images/project-dalem2-1.webp",
      "/images/project-dalem2-2.webp",
    ],
    size: "wide",
    slug: "voortuin-dalem",
    date: "2026-08-01",
    summary:
      "Een strakke, onderhoudsarme voortuin in Dalem met grijze bestrating, een sfeervol plantvak met olijfbomen in gemetselde plantenbakken en warme tuinverlichting.",
    body: [
      "Voor deze nieuwbouwwoning in Dalem legden wij de complete voortuin aan. De wens was een strakke, onderhoudsarme tuin met een warme uitstraling en volop ruimte om te parkeren en te zitten.",
      "We hebben de voortuin bestraat met grijze tegels in een strak verband, met een nette kantopsluiting rondom. In het hart van de tuin maakten we een plantvak met gemetselde plantenbakken van stapelblokken, afgetopt met wit split en beplant met sfeervolle olijfbomen. Daaromheen kwam een gevarieerde border met lavendel, siergrassen en vaste planten.",
      "Met de ingebouwde grondverlichting komt de tuin ook 's avonds prachtig tot z'n recht. Het resultaat is een verzorgde, onderhoudsarme voortuin met karakter, klaar om jaren van te genieten.",
    ],
    highlights: [
      "Grijze bestrating in strak verband met kantopsluiting",
      "Plantvak met gemetselde plantenbakken van stapelblokken",
      "Olijfbomen met wit split als blikvanger",
      "Gevarieerde border met lavendel en vaste planten",
      "Sfeervolle grondverlichting",
    ],
    services: ["Tuinaanleg", "Straatwerk", "Groenvoorziening"],
  },
  {
    title: "Straatwerk Leerdam",
    location: "Leerdam",
    image: "/images/project-straatwerk-leerdam-2.webp",
    gallery: [
      "/images/project-straatwerk-leerdam-2.webp",
      "/images/project-straatwerk-leerdam-1.webp",
    ],
    size: "wide",
    slug: "straatwerk-leerdam",
    date: "2026-09-02",
    summary:
      "Openbaar straatwerk in Leerdam: het trottoir langs de straat volledig opnieuw bestraat met nieuwe betontegels, strak en vlak opgeleverd terwijl het verkeer gewoon door kon rijden.",
    body: [
      "In Leerdam verzorgden wij het herbestraten van het trottoir langs een woonstraat. De oude verharding is opgenomen, de ondergrond opnieuw geëgaliseerd en verdicht, en daarna is het trottoir strak herstraat met nieuwe betontegels.",
      "Omdat het werk midden in een woonwijk plaatsvond, hebben we het werkvak netjes afgezet met bebording en geleidebakens, zodat het verkeer en de bewoners er veilig langs konden. Per vak werkten we het trottoir af, inclusief nette aansluitingen op inritten, straatmeubilair en lichtmasten.",
      "Het resultaat is een vlak, strak en veilig begaanbaar trottoir dat weer jaren meekan. Dit soort openbaar straatwerk voeren we uit voor gemeenten, aannemers en bedrijven in Leerdam en omgeving.",
    ],
    highlights: [
      "Oude verharding opgenomen en afgevoerd",
      "Ondergrond geëgaliseerd en verdicht",
      "Trottoir strak herstraat met betontegels",
      "Nette aansluitingen op inritten en lichtmasten",
      "Veilige afzetting, verkeer kon doorrijden",
    ],
    services: ["Straatwerk", "Grondwerk"],
  },
  {
    title: "Straatwerk Groot-Ammers",
    location: "Groot-Ammers",
    image: "/images/project-straatwerk-groot-ammers-1.webp",
    gallery: [
      "/images/project-straatwerk-groot-ammers-1.webp",
      "/images/project-straatwerk-groot-ammers-2.webp",
      "/images/project-straatwerk-groot-ammers-3.webp",
      "/images/project-straatwerk-groot-ammers-4.webp",
      "/images/project-straatwerk-groot-ammers-5.webp",
      "/images/project-straatwerk-groot-ammers-6.webp",
      "/images/project-straatwerk-groot-ammers-7.webp",
      "/images/project-straatwerk-groot-ammers-8.webp",
      "/images/project-straatwerk-groot-ammers-9.webp",
      "/images/project-straatwerk-groot-ammers-10.webp",
    ],
    size: "wide",
    slug: "straatwerk-groot-ammers",
    date: "2026-09-02",
    summary:
      "Een compleet nieuw erf in Groot-Ammers: een ruim bestraat terrein rond een nieuwbouwwoning, met rode gebakken klinkers in visgraatverband en een strakke antracieten omlijsting.",
    body: [
      "Bij deze nieuwbouwwoning in Groot-Ammers mochten wij het complete erf bestraten. Rondom het huis lag alleen nog zand, dus we begonnen bij het begin: de ondergrond op hoogte brengen, egaliseren en goed verdichten. Met een afreirei en trilplaat hebben we het hele terrein waterpas afgewerkt, zodat de bestrating vlak blijft liggen en het water overal goed wegloopt.",
      "Rondom brachten we een stevige kantopsluiting van betonbanden aan en langs de gevel legden we een lijngoot, zodat het regenwater netjes wordt afgevoerd en niet tegen het huis blijft staan. Zo ligt er een basis die niet gaat zakken of uitzakken aan de randen.",
      "Het vlak zelf is bestraat met rode gebakken klinkers in een strak visgraatverband, omlijst door een brede rand van antracieten stenen in halfsteensverband. Dat kleurcontrast geeft het erf rust en maakt het geheel af. Ook de aansluitingen op de betonvloer bij de schuur en de inrit zijn netjes op elkaar afgestemd.",
      "Het resultaat is een ruim, vlak en verzorgd erf met volop plek om te parkeren en te manoeuvreren, degelijk aangelegd en klaar om jaren mee te gaan.",
    ],
    highlights: [
      "Ondergrond op hoogte gebracht, geëgaliseerd en verdicht",
      "Kantopsluiting met betonbanden rondom",
      "Lijngoot langs de gevel voor goede afwatering",
      "Rode gebakken klinkers in strak visgraatverband",
      "Brede antracieten rand als contrasterende omlijsting",
      "Ruim erf met volop parkeer- en manoeuvreerruimte",
    ],
    services: ["Straatwerk", "Grondwerk", "Grondverzet"],
  },
  {
    title: "Grondverzet Leerdam",
    location: "Leerdam",
    image: "/images/project-grondverzet-leerdam-1.webp",
    gallery: [
      "/images/project-grondverzet-leerdam-1.webp",
      "/images/project-grondverzet-leerdam-2.webp",
    ],
    size: "wide",
    slug: "grondverzet-leerdam",
    date: "2026-09-08",
    summary:
      "Bij een nieuwbouwwoning in Leerdam groeven wij de tuin af en brachten we het hele perceel op hoogte, klaar om te bestraten en te beplanten.",
    body: [
      "Bij oplevering lag deze tuin in Leerdam er nog bij zoals de aannemer hem achterliet: bouwzand, puinresten en een terrein dat alle kanten op liep. Voordat er iets van bestrating of beplanting in kan, moet zo'n tuin eerst helemaal opnieuw worden opgebouwd.",
      "We hebben de tuin afgegraven met onze minigraver van 2,5 ton. Die komt door een normale poort naar achteren en laat het terrein heel, wat op een pas opgeleverd perceel scheelt. De overtollige grond en het bouwpuin zijn afgevoerd, waarna we het hele vlak op de juiste hoogte hebben gebracht ten opzichte van de dorpels en de erfgrens.",
      "Daarna is het terrein geëgaliseerd en verdicht, met voldoende afschot van de woning af zodat regenwater de goede kant op loopt. Zo ligt er een vlakke, stevige ondergrond waar de bestrating en de beplanting zo op kunnen.",
    ],
    highlights: [
      "Tuin afgegraven met minigraver van 2,5 ton",
      "Bouwpuin en overtollige grond afgevoerd",
      "Terrein op hoogte gebracht ten opzichte van dorpels en erfgrens",
      "Geëgaliseerd en verdicht met afschot van de woning af",
      "Klaar om te bestraten en te beplanten",
    ],
    services: ["Grondverzet", "Grondwerk"],
  },
  {
    title: "Vlonder Maarssen",
    location: "Maarssen",
    image: "/images/project-vlonder-maarssen-1.webp",
    gallery: [
      "/images/project-vlonder-maarssen-1.webp",
      "/images/project-vlonder-maarssen-2.webp",
      "/images/project-vlonder-maarssen-3.webp",
    ],
    size: "wide",
    slug: "vlonder-maarssen",
    date: "2026-09-08",
    summary:
      "Aan het water in Maarssen legden wij een hardhouten vlonder aan met een nieuwe beschoeiing langs de oever, ingepast rond de bestaande boom en strak aansluitend op de bestrating.",
    body: [
      "Deze tuin in Maarssen grenst aan het water. De oude oever was toe aan vervanging en de hoek bij het water werd nauwelijks gebruikt, terwijl daar juist het mooiste uitzicht is. De wens was een plek om aan het water te zitten, zonder dat de kant verder zou afkalven.",
      "We zijn onderin begonnen: eerst een nieuwe beschoeiing langs de waterkant, zodat de oever weer vastligt en de grond niet in de sloot zakt. Daarop is de onderconstructie van de vlonder gesteld, waterpas en met genoeg ruimte onder de planken zodat het hout kan drogen en lucht houdt.",
      "De vlonder zelf is gelegd in hardhout, met een uitsparing rond de bestaande boom zodat die de ruimte houdt om verder te groeien. De rand loopt in een ronding mee met de bestaande sierbestrating, waardoor het terras natuurlijk overgaat in het bestaande pad in plaats van er hard tegenaan te stoppen.",
      "Wat overblijft is een ruim vlonderterras aan het water, met de boom er middenin en een oever die weer jaren mee kan.",
    ],
    highlights: [
      "Nieuwe beschoeiing langs de waterkant",
      "Hardhouten vlonder op een waterpas onderconstructie",
      "Uitsparing rond de bestaande boom",
      "Gebogen rand, strak aansluitend op de bestaande bestrating",
      "Oever weer vastgelegd tegen afkalven",
    ],
    services: ["Beschoeiingswerk", "Tuinaanleg"],
  },
  {
    title: "Proefsleuven Leerdam",
    location: "Leerdam",
    image: "/images/project-grondwerk-proefsleuven-leerdam-1.webp",
    gallery: [
      "/images/project-grondwerk-proefsleuven-leerdam-1.webp",
      "/images/project-grondwerk-proefsleuven-leerdam-2.webp",
    ],
    size: "wide",
    slug: "proefsleuven-leerdam",
    date: "2026-09-08",
    summary:
      "In een woonstraat in Leerdam groeven wij proefsleuven om kabels en leidingen vrij te leggen, met een minigraver van 2,5 ton en een veilige afzetting zodat het verkeer kon doorrijden.",
    body: [
      "Voordat er in de openbare ruimte gegraven kan worden, moet duidelijk zijn wat er precies in de grond ligt. Tekeningen geven een richting aan, maar de werkelijkheid ligt er vaak net anders bij. Met proefsleuven leggen we kabels en leidingen daadwerkelijk vrij, zodat de aannemer weet waar hij aan toe is en er niets geraakt wordt.",
      "We graven met onze minigraver van 2,5 ton en werken de laatste laag rond de leidingen met de hand af. Zo komt er geen schade aan gasleidingen, waterleidingen of datakabels. De sleuf is afgeschoten met schotten en gestempeld, zodat de kanten blijven staan en er veilig in gewerkt kan worden.",
      "Omdat dit werk midden in een woonstraat plaatsvond, hebben we het terrein afgezet met hekken en bakens en de doorgang vrijgehouden. Bewoners konden erlangs en het verkeer kon doorrijden. Na afloop is de sleuf weer aangevuld en verdicht en is de bestrating netjes teruggelegd.",
      "Voor spoed zijn we 24/7 bereikbaar. Bij een lekkage, een storing of een kabel die geraakt is, kunnen we er snel bij zijn met de minigraver en het probleem vrijgraven.",
    ],
    highlights: [
      "Proefsleuven graven om kabels en leidingen vrij te leggen",
      "Minigraver van 2,5 ton, laatste laag met de hand",
      "Sleuf afgeschoten en gestempeld voor veilig werken",
      "Veilige afzetting, verkeer en bewoners konden erlangs",
      "Sleuf aangevuld, verdicht en bestrating teruggelegd",
      "24/7 bereikbaar voor spoed",
    ],
    services: ["Grondwerk", "Grondverzet"],
  },
]

/**
 * Nieuwste werk eerst: de carrousel op de homepage en de projectlijsten volgen
 * deze volgorde, zodat een nieuw project vooraan verschijnt in plaats van
 * achteraan. Projecten met dezelfde datum houden de volgorde hierboven.
 */
export const PROJECTS: Project[] = [...PROJECT_ENTRIES].sort((a, b) =>
  (b.date ?? "").localeCompare(a.date ?? ""),
)

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug)
}

export const PROJECT_SLUGS = PROJECTS.flatMap((p) => (p.slug ? [p.slug] : []))

/** Dienstpagina bij een dienstnaam uit Project.services (niet elke naam heeft er een). */
export function getServiceByTitle(title: string) {
  return SERVICES.find((s) => s.title === title)
}

/** Projecten met een eigen pagina waarbij deze dienst is ingezet, nieuwste eerst. */
export function getProjectsByService(title: string) {
  return PROJECTS.filter((p) => p.slug && p.services?.includes(title))
}

/**
 * Projecten die het meest lijken op dit project (meeste gedeelde diensten),
 * voor de interne links onderaan een projectpagina.
 */
export function getRelatedProjects(project: Project, limit = 3) {
  const services = project.services ?? []
  return PROJECTS.filter((p) => p.slug && p.slug !== project.slug)
    .map((p) => ({
      p,
      shared: (p.services ?? []).filter((s) => services.includes(s)).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, limit)
    .map(({ p }) => p)
}

export type Review = {
  name: string
  quote: string
  rating: number
}

export const REVIEWS: Review[] = [
  {
    name: "Francis Kosterman",
    quote:
      "Fijne ondernemer met vakkennis die er blijk van gaf goed met klanten te kunnen communiceren. Werkzaamheden zijn goed en volgens afspraak uitgevoerd.",
    rating: 5,
  },
  {
    name: "Sandra Schuilenburg",
    quote:
      "We zijn blij met het straatwerk dat door Martin is gerealiseerd. We hebben weer een supermooie oprit.",
    rating: 5,
  },
  {
    name: "Jitse Straub",
    quote: "Vakman! Communicatie goed en alles volledig naar wens gemaakt!",
    rating: 5,
  },
  {
    name: "Damiaen Peters",
    quote: "Uitstekend vakmanschap. Een dikke vijf sterren waard.",
    rating: 5,
  },
]

export type Location = {
  /** Dient tevens als slug: /hovenier/[plaats] */
  slug: string
  /** Plaatsnaam zoals we die in lopende tekst gebruiken. */
  name: string
  /** Lead op de plaatspagina, en meta-description als metaDescription ontbreekt. */
  summary: string
  /** Optionele kortere meta-description (max. ~155 tekens) voor Google. */
  metaDescription?: string
  /** Beschrijvende alinea's op de plaatspagina. */
  paragraphs: string[]
  /** Wijken, buurtschappen en dorpen die we vanuit hier meepakken. */
  nearby: string[]
  /** Slugs uit PROJECTS die we als bewijs op deze pagina tonen. */
  projectSlugs: string[]
  /** Optionele lichtere versie (4:3, max. 1000 px) van de eerste projectfoto voor de hero. */
  heroImage?: string
  /** Zoektermen waarop deze plaats gevonden mag worden. */
  keywords: string[]
  /** Veelgestelde vragen: op de pagina én als FAQ-structured-data. */
  faq: { q: string; a: string }[]
  /** false = niet in het werkgebied-lijstje op de homepage (Michael: home visueel niet wijzigen). */
  opHome?: boolean
}

export const LOCATIONS: Location[] = [
  {
    slug: "gorinchem",
    name: "Gorinchem",
    summary:
      "Hovenier in Gorinchem voor tuinaanleg, straatwerk, grondwerk en groenvoorziening. Slob Tuinen werkt vanuit Leerdam, op een kwartier rijden, en heeft in Gorinchem en Dalem al meerdere tuinen en opritten opgeleverd.",
    metaDescription:
      "Hovenier in Gorinchem voor tuinaanleg, straatwerk, schuttingen en grondwerk. In Gorinchem en Dalem legden we al tuinen, opritten en een schutting aan.",
    paragraphs: [
      "Gorinchem ligt op een kwartier rijden van onze standplaats in Leerdam. Daardoor komen we er vaak: voor een complete tuin, een nieuwe oprit, grondwerk achter de woning of het onderhoud van een bedrijventerrein. Kort op de weg betekent ook dat we makkelijk even langskomen om mee te kijken voordat er iets op papier staat.",
      "In de oudere wijken binnen de vesting werken we vaak op krappe plekken, waar het materieel niet zomaar de tuin in rijdt en de aanvoer via de voordeur of een smalle steeg gaat. In de nieuwbouw rond Hoog Dalem is het andere werk: daar ligt de tuin er bij oplevering kaal en ongelijk bij, en moet er eerst goed grondwerk komen voordat de bestrating en de beplanting erin kunnen.",
      "Wat het ook is, we doen het in eigen beheer. Het grondwerk, de bestrating, de beschoeiing en het groen komen van hetzelfde team, dus u heeft één aanspreekpunt: Martin. Dat scheelt afstemming, en het voorkomt dat het ene werk het andere in de weg zit.",
      "In Gorinchem legden we een complete achtertuin opnieuw aan. Het terras moest hoger komen te liggen, dus plaatsten we eerst een houten damwand als keerwand. Daarna volgden keramische tegels, een hardhouten trap en paden van waaltjes. In Dalem deden we onder meer een achtertuin met getrommelde klinkers en een hardhouten vlonder rond de bestaande leibomen, een voortuin met olijfbomen en een schutting van hardhout met antraciet palen.",
      "Ook als de tuin er al ligt, kunt u ons bellen. In Schelluinen snoeiden we hagen en struiken strak in bolvorm, staken we de randen af en maakten we de tuin winterklaar. Het snoeiafval namen we mee.",
    ],
    nearby: ["Dalem", "Hoog Dalem", "Arkel", "Schelluinen", "Hardinxveld", "Spijk"],
    heroImage: "/images/project-gorinchem-3-hero.webp",
    projectSlugs: [
      "tuinaanleg-gorinchem",
      "voortuin-dalem",
      "tuinaanleg-dalem",
      "schutting-dalem",
      "betonvloer-arkel",
      "groenvoorziening-schelluinen",
    ],
    keywords: [
      "hovenier Gorinchem",
      "tuinaanleg Gorinchem",
      "straatwerk Gorinchem",
      "bestrating Gorinchem",
      "grondwerk Gorinchem",
      "groenvoorziening Gorinchem",
      "tuin laten aanleggen Gorinchem",
      "hovenier Dalem",
    ],
    faq: [
      {
        q: "Werken jullie ook in de kern van Gorinchem?",
        a: "Ja. We werken zowel in de binnenstad als in de nieuwere wijken. Op krappe plekken in de vesting voeren we materiaal met kleiner materieel of met de hand aan, zodat we ook achter een smalle doorgang uit de voeten kunnen.",
      },
      {
        q: "Hoe snel kunnen jullie langskomen?",
        a: "Gorinchem ligt op een kwartier rijden vanaf Leerdam, dus langskomen om mee te kijken is zo geregeld. Bel of app Martin, dan plannen we een moment dat u uitkomt.",
      },
      {
        q: "Doen jullie ook alleen het straatwerk of alleen de beplanting?",
        a: "Dat kan. We leggen complete tuinen aan, maar u kunt ons net zo goed inschakelen voor alleen de oprit, alleen het grondwerk of alleen het groen.",
      },
      {
        // dec 2026: "groenonderhoud gorinchem", "schutting plaatsen gorinchem" en "tuinarchitect gorinchem" komen hier binnen.
        q: "Doen jullie ook groenonderhoud in Gorinchem?",
        a: "Ja, voor particulieren en bedrijven. We snoeien, knippen en schoffelen en houden het groen op peil. In Schelluinen, vlak bij Gorinchem, snoeiden we hagen en struiken in vorm en maakten we de tuin winterklaar.",
      },
      {
        q: "Kunnen jullie een schutting plaatsen in Gorinchem?",
        a: "Ja. In Dalem plaatsten we een hardhouten schutting met antraciet palen, waterpas en op maat. In Leerdam vervingen we een oude schutting vol klimop en voerden we het puin af. De schutting kan los of samen met de rest van de tuin.",
      },
      {
        q: "Heb ik een tuinarchitect nodig of denken jullie mee over het ontwerp?",
        a: "We denken mee. We komen langs, luisteren naar uw wensen en bespreken de indeling en de materialen. Daarna voeren we het werk zelf uit. Heeft u al een tekening, laat die dan zien als we langskomen.",
      },
    ],
  },
  {
    slug: "vianen",
    name: "Vianen",
    summary:
      "Hovenier in Vianen voor tuinaanleg, straatwerk, grondwerk en groenvoorziening. Slob Tuinen werkt vanuit Leerdam in de hele Vijfheerenlanden en legde in Vianen onder meer een strak terras met grootformaat tegels aan.",
    metaDescription:
      "Hovenier in Vianen voor tuinaanleg, straatwerk en grondwerk. Slob Tuinen werkt in de hele Vijfheerenlanden en Martin komt graag langs om mee te kijken.",
    paragraphs: [
      "Vianen hoort bij de Vijfheerenlanden, net als Leerdam, en dat is precies ons werkgebied. We rijden er zonder omweg naartoe, wat het makkelijk maakt om een werk in etappes te doen of nog even terug te komen voor de laatste details.",
      "Het werk in Vianen loopt uiteen. In de tuinen rond de oude kern gaat het vaak om een terras vervangen, een oprit opnieuw leggen of een tuin die na jaren is verzakt weer waterpas krijgen. In de nieuwere wijken en op de bedrijventerreinen langs de A2 gaat het eerder om grondwerk, bestrating over een groter oppervlak en het groen dat daarbij hoort.",
      "We beginnen altijd onderin. Een goed voorbereide, waterpas ondergrond bepaalt of bestrating over vijf jaar nog vlak ligt en of het water wegloopt waar het hoort. Dat deel zie je later niet meer terug, maar het is wel het deel waar het op aankomt.",
    ],
    nearby: ["Lexmond", "Hagestein", "Everdingen", "Meerkerk", "Nieuwegein", "Hoef en Haag"],
    projectSlugs: [
      "tuinaanleg-vianen",
      "straatwerk-lexmond",
      "straatwerk-nieuwegein",
    ],
    keywords: [
      "hovenier Vianen",
      "tuinaanleg Vianen",
      "straatwerk Vianen",
      "bestrating Vianen",
      "grondwerk Vianen",
      "hovenier Vijfheerenlanden",
      "tuin laten aanleggen Vianen",
      "hovenier Lexmond",
    ],
    faq: [
      {
        q: "Werken jullie in de hele Vijfheerenlanden?",
        a: "Ja. Vianen, Leerdam, Meerkerk, Lexmond, Hagestein en de dorpen daartussen liggen allemaal in ons vaste werkgebied.",
      },
      {
        q: "Kunnen jullie een verzakt terras of een verzakte oprit herstellen?",
        a: "Dat doen we regelmatig. We halen de bestrating eruit, brengen de ondergrond weer op hoogte en leggen het geheel opnieuw met een nette kantopsluiting, zodat het strak blijft liggen.",
      },
      {
        q: "Doen jullie ook werk voor bedrijven?",
        a: "Ja. Naast particuliere tuinen verzorgen we grondwerk, bestrating en groenvoorziening op bedrijventerreinen en bij bedrijfspanden.",
      },
    ],
  },
  {
    // dec 2026: zoektermen uit Bleskensgraaf, Molenaarsgraaf en Groot-Ammers ("schutting bleskengraaf",
    // "grondwerk bleskensgraaf", "grondwerk molenaarsgraaf") komen nu alleen op losse projectpagina's binnen.
    slug: "molenlanden",
    name: "Molenlanden",
    opHome: false,
    summary:
      "Hovenier in Molenlanden voor grondwerk, straatwerk, tuinaanleg en groenvoorziening. Slob Tuinen werkt vanuit Leerdam ook in de Alblasserwaard, met opgeleverd werk in Groot-Ammers, Bleskensgraaf, Schelluinen en Arkel.",
    metaDescription:
      "Hovenier in Molenlanden voor grondwerk, straatwerk en tuinaanleg. Werk opgeleverd in Groot-Ammers, Bleskensgraaf, Schelluinen en Arkel. Vraag Martin om advies.",
    paragraphs: [
      "Molenlanden grenst aan de Vijfheerenlanden, het gebied waar we vanuit Leerdam het meest werken. De dorpen in de Alblasserwaard horen daarom gewoon bij ons werkgebied: van Arkel en Schelluinen tot Bleskensgraaf, Molenaarsgraaf en Groot-Ammers.",
      "Een deel van ons werk hier begint bij nieuwbouw. In Groot-Ammers bestraatten we het complete erf rond een nieuwe woning, in Bleskensgraaf deden we het grondwerk naast een rij nieuwbouwwoningen. Na de bouw ligt de grond er ongelijk bij, met bouwzand en sporen van het bouwverkeer. Eerst moet de ondergrond op hoogte en goed verdicht zijn, pas daarna komen de bestrating, de schutting of het groen.",
      "We doen het werk in eigen beheer. Grondwerk, straatwerk, beschoeiing en groen komen van hetzelfde team, met Martin als vast aanspreekpunt. In een polder met veel sloten en kavelranden is dat handig: het grondwerk en de afwerking langs de waterkant sluiten dan vanzelf op elkaar aan.",
    ],
    nearby: ["Groot-Ammers", "Bleskensgraaf", "Molenaarsgraaf", "Arkel", "Schelluinen", "Noordeloos", "Hoornaar", "Giessenburg"],
    heroImage: "/images/project-groot-ammers-1-hero.webp",
    projectSlugs: [
      "straatwerk-groot-ammers",
      "grondwerk-bleskensgraaf",
      "groenvoorziening-schelluinen",
      "betonvloer-arkel",
    ],
    keywords: [
      "hovenier Molenlanden",
      "hovenier Alblasserwaard",
      "hovenier Bleskensgraaf",
      "grondwerk Bleskensgraaf",
      "grondwerk Molenaarsgraaf",
      "schutting Bleskensgraaf",
      "straatwerk Groot-Ammers",
      "bestrating Alblasserwaard",
    ],
    faq: [
      {
        q: "Werken jullie in de hele Alblasserwaard?",
        a: "Ja. Molenlanden en de dorpen in de Alblasserwaard horen bij ons werkgebied, naast Leerdam, de Vijfheerenlanden, Gorinchem en de Betuwe.",
      },
      {
        q: "Kunnen jullie het grondwerk bij een nieuwbouwwoning doen?",
        a: "Dat doen we regelmatig. We graven af, brengen de grond op hoogte en werken het vlak strak af, zodat de bestrating en de beplanting er goed op kunnen. In Bleskensgraaf en Groot-Ammers deden we precies dat.",
      },
      {
        q: "Doen jullie ook alleen de oprit of alleen een schutting?",
        a: "Dat kan. We leggen complete tuinen aan, maar u kunt ons net zo goed inschakelen voor alleen het straatwerk, alleen de schutting of alleen het grondwerk.",
      },
    ],
  },
]

export function getLocationBySlug(slug: string) {
  return LOCATIONS.find((l) => l.slug === slug)
}

export const LOCATION_SLUGS = LOCATIONS.map((l) => l.slug)

/** Plaatspagina waarop dit project als voorbeeld staat, als die er is. */
export function getLocationForProject(slug: string) {
  return LOCATIONS.find((l) => l.projectSlugs.includes(slug))
}

/** Veelgestelde vragen over Slob Tuinen, voor llms.txt (AI-zoekmachines). */
export const HOME_FAQ: { q: string; a: string }[] = [
  {
    q: "Wat doet Slob Tuinen?",
    a: "Slob Tuinen is een hovenier uit Leerdam. We doen tuinaanleg, straatwerk en bestrating, beschoeiingswerk, grondverzet, grondwerk en groenvoorziening, voor particulieren en bedrijven.",
  },
  {
    q: "In welke plaatsen werken jullie?",
    a: "We werken vanuit Leerdam in de hele Vijfheerenlanden en de regio eromheen, waaronder Vianen, Gorinchem, Culemborg, de Alblasserwaard en de Betuwe.",
  },
  {
    q: "Is een offerte vrijblijvend?",
    a: "Ja. We komen graag langs om uw situatie te bekijken en maken daarna een vrijblijvende offerte op maat, zodat u vooraf weet waar u aan toe bent.",
  },
  {
    q: "Hoe vraag ik een offerte aan?",
    a: "Via het offerteformulier op deze website, via WhatsApp of door Martin te bellen op 06 28 86 47 44. U krijgt snel en eerlijk antwoord.",
  },
  {
    q: "Voeren jullie het werk zelf uit?",
    a: "Ja. Grondwerk, bestrating, beschoeiing en beplanting doen we in eigen beheer, met onze eigen ploeg. U heeft één aanspreekpunt van begin tot eind: Martin.",
  },
  {
    q: "Kunnen jullie ook een deel van de tuin aanpakken?",
    a: "Zeker. We leggen complete tuinen aan, maar u kunt ons net zo goed inschakelen voor alleen een oprit, een terras, een vlonder, een beschoeiing of alleen het grondwerk.",
  },
]
