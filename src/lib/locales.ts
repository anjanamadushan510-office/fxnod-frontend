/**
 * The languages the public guides are written in.
 *
 * A language is a set of pages with their own addresses (/es/guias/...), not
 * a switch that rewrites a page in the browser. A crawler does not run the
 * switch, so text that only exists after it would never be indexed, and one
 * address cannot rank in two languages. Each language is therefore rendered
 * on the server at its own path, and pages that say the same thing point at
 * each other with hreflang.
 *
 * Only the guides are translated. The app behind the login is in English.
 *
 * Adding a language: a content file, an entry in `GUIDE_LABELS` and
 * `PREFIXES` here, an entry in content/localGuides.ts, two thin pages under
 * its prefix, and its paths in `isIndexablePath` (lib/site.ts).
 */
export type Locale = "en" | "es" | "fr" | "si" | "sw" | "ha";
export type LocalLocale = Exclude<Locale, "en">;

export const LOCAL_LOCALES: LocalLocale[] = ["es", "fr", "si", "sw", "ha"];

/** Set on the request by middleware.ts, read by the root layout for <html lang>. */
export const LOCALE_HEADER = "x-locale";

const PREFIXES: { prefix: string; locale: Locale }[] = [
  { prefix: "/es", locale: "es" },
  { prefix: "/fr", locale: "fr" },
  { prefix: "/si", locale: "si" },
  { prefix: "/sw", locale: "sw" },
  { prefix: "/ha", locale: "ha" },
];

export function localeOfPath(pathname: string): Locale {
  const match = PREFIXES.find(({ prefix }) => pathname === prefix || pathname.startsWith(`${prefix}/`));
  return match ? match.locale : "en";
}

/** What the guide pages need to say in each language, and where they live. */
export interface GuideLabels {
  locale: Locale;
  /** The language's own name, for the link that leads to it. */
  name: string;
  /** Open Graph locale, e.g. "es_419". */
  ogLocale: string;
  homePath: string;
  guidesPath: string;
  home: string;
  guides: string;
  updated: string;
  minRead: string;
  byTeam: string;
  questions: string;
  readNext: string;
  /** Heading of the note on how a guide was checked, and of its source list. */
  howChecked: string;
  sources: string;
  allGuides: string;
  getStarted: string;
  /**
   * The box that offers a Deriv account to a reader without one.
   * A language without this shows no box.
   */
  derivSignup?: { title: string; text: string; button: string };
  /** The free-bots card shown while reading (GiftPopup). Needs `derivSignup` too. */
  gift?: { title: string; text: string; button: string; haveAccount: string; risk: string; close: string };
  months: string[];
  /** The index page of this language's guides. */
  index: { title: string; description: string; heading: string; intro: string; collectionName: string; llmsHeading: string };
}

export const GUIDE_LABELS: Record<Locale, GuideLabels> = {
  en: {
    locale: "en",
    name: "English",
    ogLocale: "en_US",
    homePath: "/",
    guidesPath: "/guides",
    home: "Home",
    guides: "Guides",
    updated: "Updated",
    minRead: "min read",
    byTeam: "By the FXNOD team",
    questions: "Questions people ask",
    readNext: "Read next",
    howChecked: "How this guide was checked",
    sources: "Sources",
    allGuides: "All guides",
    getStarted: "Get started",
    derivSignup: {
      title: "No Deriv account yet?",
      text: "FXNOD works with your own Deriv account. You open it on Deriv's website, where Deriv decides who it accepts in each country. Start with the demo account, which uses virtual money, then come back and connect it.",
      button: "Create a Deriv account",
    },
    gift: {
      title: "A gift for you: free trading bots",
      text: "Open a free Deriv account and connect it to FXNOD. Our paid bots are free right now: over 50 ready-made bots, and a builder for your own.",
      button: "Create a free account",
      haveAccount: "I have a Deriv account: get the bots",
      risk: "Bots can lose money. Start on demo.",
      close: "Close",
    },
    months: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
    index: {
      title: "Guides: trading bots, risk and the Deriv tools",
      description:
        "Guides to trading and trading bots: how FXNOD's Deriv tools work, how to choose, test and limit a bot, and the basics of charts, risk and discipline.",
      heading: "Trading, bots and the tools.",
      intro: "",
      collectionName: "FXNOD guides",
      llmsHeading: "Guides",
    },
  },
  es: {
    locale: "es",
    name: "Español",
    ogLocale: "es_419",
    homePath: "/",
    guidesPath: "/es/guias",
    home: "Inicio",
    guides: "Guías",
    updated: "Actualizado",
    minRead: "min de lectura",
    byTeam: "Por el equipo de FXNOD",
    questions: "Preguntas frecuentes",
    readNext: "Sigue leyendo",
    howChecked: "Cómo se comprobó esta guía",
    sources: "Fuentes",
    allGuides: "Todas las guías",
    getStarted: "Empezar",
    derivSignup: {
      title: "¿Aún no tienes cuenta en Deriv?",
      text: "FXNOD funciona con tu propia cuenta de Deriv. La abres en el sitio de Deriv, que decide a quién acepta en cada país. Empieza con la cuenta demo, que usa dinero virtual, y luego vuelve y conéctala.",
      button: "Crear una cuenta en Deriv",
    },
    gift: {
      title: "Un regalo: bots de trading gratis",
      text: "Abre una cuenta gratuita en Deriv y conéctala a FXNOD. Nuestros bots de pago ahora son gratis: más de 50 listos para usar y un creador para hacer el tuyo.",
      button: "Crear una cuenta gratis",
      haveAccount: "Ya tengo cuenta en Deriv: quiero los bots",
      risk: "Un bot puede perder dinero. Empieza en demo.",
      close: "Cerrar",
    },
    months: ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"],
    index: {
      title: "Guías en español: Deriv, índices sintéticos y bots de trading",
      description:
        "Guías en español sobre Deriv y los bots de trading: qué es Deriv, cómo operar, depositar y retirar, índices sintéticos, y cómo elegir y probar un bot.",
      heading: "Deriv y bots de trading, en claro.",
      intro:
        "Respuestas directas a lo que se pregunta en español: qué es Deriv, cómo operar, depositar y retirar, qué son los índices sintéticos y cómo elegir y probar un bot de trading.",
      collectionName: "Guías de FXNOD en español",
      llmsHeading: "Guías en español",
    },
  },
  fr: {
    locale: "fr",
    name: "Français",
    ogLocale: "fr_FR",
    homePath: "/",
    guidesPath: "/fr/guides",
    home: "Accueil",
    guides: "Guides",
    updated: "Mis à jour le",
    minRead: "min de lecture",
    byTeam: "Par l'équipe FXNOD",
    questions: "Questions fréquentes",
    readNext: "À lire ensuite",
    howChecked: "Comment ce guide a été vérifié",
    sources: "Sources",
    allGuides: "Tous les guides",
    getStarted: "Commencer",
    derivSignup: {
      title: "Pas encore de compte Deriv ?",
      text: "FXNOD fonctionne avec votre propre compte Deriv. Vous l'ouvrez sur le site de Deriv, qui décide qui il accepte dans chaque pays. Commencez par le compte démo, en argent virtuel, puis revenez le connecter.",
      button: "Créer un compte Deriv",
    },
    gift: {
      title: "Un cadeau : des robots de trading gratuits",
      text: "Ouvrez un compte Deriv gratuit et connectez-le à FXNOD. Nos robots payants sont gratuits en ce moment : plus de 50 robots prêts à l'emploi, et un outil pour créer le vôtre.",
      button: "Créer un compte gratuit",
      haveAccount: "J'ai déjà un compte Deriv : obtenir les robots",
      risk: "Un robot peut perdre de l'argent. Commencez en démo.",
      close: "Fermer",
    },
    months: ["JANV.", "FÉVR.", "MARS", "AVR.", "MAI", "JUIN", "JUIL.", "AOÛT", "SEPT.", "OCT.", "NOV.", "DÉC."],
    index: {
      title: "Guides en français : Deriv, indices synthétiques et robots de trading",
      description:
        "Guides en français sur Deriv et les robots de trading : ce qu'est Deriv, comment trader, déposer et retirer, les indices synthétiques, choisir et tester un robot.",
      heading: "Deriv et les robots de trading, clairement.",
      intro:
        "Des réponses directes aux questions posées en français : ce qu'est Deriv, comment trader, déposer et retirer, ce que sont les indices synthétiques, et comment choisir et tester un robot de trading.",
      collectionName: "Guides FXNOD en français",
      llmsHeading: "Guides en français",
    },
  },
  si: {
    locale: "si",
    name: "සිංහල",
    ogLocale: "si_LK",
    homePath: "/",
    guidesPath: "/si/guides",
    home: "මුල් පිටුව",
    guides: "Guides",
    updated: "යාවත්කාලීන කළේ",
    minRead: "විනාඩි කියවීමක්",
    byTeam: "FXNOD කණ්ඩායම",
    questions: "නිතර අහන ප්‍රශ්න",
    readNext: "ඊළඟට කියවන්න",
    howChecked: "මේ guide එක පරීක්ෂා කළ ආකාරය",
    sources: "මූලාශ්‍ර",
    allGuides: "සියලු guides",
    getStarted: "පටන් ගන්න",
    months: ["ජන", "පෙබ", "මාර්", "අප්‍රේ", "මැයි", "ජූනි", "ජූලි", "අගෝ", "සැප්", "ඔක්", "නොවැ", "දෙසැ"],
    index: {
      title: "Trading Sinhala guides: Deriv, forex සහ trading bots සිංහලෙන්",
      description:
        "Deriv trading, forex trading, binary trading සහ trading bots ගැන සිංහල guides: account එකක් හදන හැටි, deposit සහ withdraw, risk, සහ bot එකක් තෝරන හැටි.",
      heading: "Deriv සහ trading bots, සිංහලෙන් පැහැදිලිව.",
      intro:
        "ලංකාවේ traders ලා අහන ප්‍රශ්න වලට කෙලින් උත්තර: Deriv වල trade කරන හැටි, account එකක් හදන හැටි, deposit සහ withdraw, forex සහ binary trading කියන්නේ මොකක්ද, සහ trading bot එකක් තෝරලා test කරන හැටි.",
      collectionName: "FXNOD සිංහල guides",
      llmsHeading: "සිංහල guides (Sinhala)",
    },
  },
  sw: {
    locale: "sw",
    name: "Kiswahili",
    ogLocale: "sw_KE",
    homePath: "/",
    guidesPath: "/sw/miongozo",
    home: "Mwanzo",
    guides: "Miongozo",
    updated: "Imesasishwa",
    minRead: "dakika za kusoma",
    byTeam: "Na timu ya FXNOD",
    questions: "Maswali yanayoulizwa sana",
    readNext: "Soma pia",
    howChecked: "Jinsi mwongozo huu ulivyokaguliwa",
    sources: "Vyanzo",
    allGuides: "Miongozo yote",
    getStarted: "Anza",
    derivSignup: {
      title: "Bado huna akaunti ya Deriv?",
      text: "FXNOD hufanya kazi na akaunti yako mwenyewe ya Deriv. Unaifungua kwenye tovuti ya Deriv, na Deriv ndiyo huamua inamkubali nani katika kila nchi. Anza na akaunti ya demo yenye pesa za mfano, kisha rudi uiunganishe.",
      button: "Fungua akaunti ya Deriv",
    },
    gift: {
      title: "Zawadi yako: roboti za biashara bure",
      text: "Fungua akaunti ya Deriv bure na uiunganishe na FXNOD. Roboti zetu za kulipia sasa ni bure: zaidi ya 50 zilizo tayari, na zana ya kutengeneza yako.",
      button: "Fungua akaunti ya bure",
      haveAccount: "Nina akaunti ya Deriv: nipe roboti",
      risk: "Roboti inaweza kupoteza pesa. Anza na demo.",
      close: "Funga",
    },
    months: ["JAN", "FEB", "MAC", "APR", "MEI", "JUN", "JUL", "AGO", "SEP", "OKT", "NOV", "DES"],
    index: {
      title: "Miongozo ya forex kwa Kiswahili: jifunze forex bure",
      description:
        "Jifunze forex kwa Kiswahili bure: forex ni nini, jinsi ya kuanza, kusoma candlestick, technical analysis, kudhibiti hatari, na kufungua akaunti ya Deriv.",
      heading: "Forex kwa Kiswahili rahisi.",
      intro:
        "Majibu ya moja kwa moja kwa maswali ya wanaoanza Kenya na Tanzania: forex ni nini, jinsi ya kuanza, kusoma chati, kudhibiti hatari, na jinsi roboti zinavyofanya kazi.",
      collectionName: "Miongozo ya FXNOD kwa Kiswahili",
      llmsHeading: "Miongozo kwa Kiswahili (Swahili)",
    },
  },
  ha: {
    locale: "ha",
    name: "Hausa",
    ogLocale: "ha_NG",
    homePath: "/",
    guidesPath: "/ha/jagora",
    home: "Gida",
    guides: "Jagora",
    updated: "An sabunta",
    minRead: "minti na karatu",
    byTeam: "Daga tawagar FXNOD",
    questions: "Tambayoyin da ake yawan yi",
    readNext: "Karanta kuma",
    howChecked: "Yadda aka duba wannan jagora",
    sources: "Majiyoyi",
    allGuides: "Duk jagororin",
    getStarted: "Fara",
    derivSignup: {
      title: "Ba ka da asusun Deriv tukuna?",
      text: "FXNOD yana aiki da asusunka na Deriv. Kana buɗe shi a shafin Deriv, kuma Deriv ce ke yanke wa take karɓa a kowace ƙasa. Ka fara da demo account mai kuɗin gwaji, sannan ka dawo ka haɗa shi.",
      button: "Buɗe asusun Deriv",
    },
    gift: {
      title: "Kyauta gare ka: bots na trading kyauta",
      text: "Ka buɗe asusun Deriv kyauta ka haɗa shi da FXNOD. Bots ɗinmu na kuɗi yanzu kyauta ne: fiye da 50 a shirye, da kayan aikin gina naka.",
      button: "Buɗe asusu kyauta",
      haveAccount: "Ina da asusun Deriv: a ba ni bots",
      risk: "Bot zai iya yin asara. Ka fara da demo.",
      close: "Rufe",
    },
    months: ["JAN", "FAB", "MAR", "AFI", "MAY", "YUN", "YUL", "AGU", "SAT", "OKT", "NUW", "DIS"],
    index: {
      title: "Jagorar forex da Hausa: koyon trading kyauta",
      description:
        "Koyon forex trading da Hausa kyauta: menene forex, yadda ake farawa a Najeriya, karanta chart, takaita hadari, da buɗe asusun Deriv.",
      heading: "Forex da Hausa mai sauƙi.",
      intro:
        "Amsoshi kai tsaye ga tambayoyin masu farawa: menene forex, yadda ake farawa, yadda ake karanta chart, da yadda za ka kare kuɗinka.",
      collectionName: "Jagororin FXNOD da Hausa",
      llmsHeading: "Jagora da Hausa (Hausa)",
    },
  },
};

/** "2026-10-06" -> "6 OCT 2026" in the page's language. No time zone is involved. */
export function formatGuideDateIn(iso: string, labels: GuideLabels): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${labels.months[month - 1]} ${year}`;
}
