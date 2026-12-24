/**
 * The guides in Hausa, for northern Nigeria and Niger.
 *
 * Chosen from what Google autocomplete completes in Hausa (25 December 2026):
 * menene forex trading, yadda ake fara forex trading, yadda ake koyon trading.
 * A small set on the basics; add to it only if Search Console shows it is read.
 *
 * Same rules as everywhere: no promise of a result, no ruling on what is
 * lawful, and a statement about Deriv is what its own pages said on the date
 * in `AN_DUBA`. Trading words stay in English, as traders say them.
 */
import type { GuideBlock, GuideCta, LocalGuide } from "../guides";

const DATE = "2026-12-25";
const AN_DUBA = "25 ga Disamba 2026";

const HADARI: GuideBlock = {
  type: "note",
  title: "Gargaɗin hadari",
  text: "Forex, options da multipliers suna da babban hadari. Za ka iya rasa duk kuɗin da ka saka a ciniki ɗaya, kuma bot zai iya rasa su da sauri fiye da kai. Babu abin da ke wannan shafi da yake shawarar kuɗi. Ka fara gwada komai a demo account.",
};

const TUSHE: GuideBlock = {
  type: "note",
  title: "Inda bayanin ya fito",
  text: `FXNOD kamfani ne mai zaman kansa. Ba mallakar Deriv ba ne, kuma Deriv ba ta amince da shi a hukumance ba. An duba matakan rajista a shafin Deriv ranar ${AN_DUBA}. Deriv na iya canja sharuɗɗanta a kowane lokaci, kuma abin da ya shafe ka ya danganta da ƙasar da kake zaune. Ka tabbatar a deriv.com kafin ka ɗauki mataki.`,
};

export const CTA_HA: GuideCta = {
  title: "Ka gwada a demo account",
  text: "Ka buɗe asusun FXNOD, ka haɗa demo account ɗinka na Deriv, sannan ka yi amfani da duk kayan aikin da kuɗin gwaji. Manhajar tana cikin Turanci a yanzu.",
};

const T_FARKO = "Tushen forex";
const T_CHART = "Karanta chart";
const T_DERIV = "Game da Deriv";

export const HA_GUIDES: LocalGuide[] = [
  {
    slug: "menene-forex-trading",
    title: "Menene forex trading? Bayani mai sauƙi da Hausa",
    description:
      "Forex trading shi ne saye da sayar da kuɗaɗen ƙasashe. Ka koyi ma'anar pair, pip, spread, leverage da stop loss da Hausa mai sauƙi.",
    tag: T_FARKO,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-1.jpg",
    signupFirst: true,
    answer:
      "Forex trading shi ne saye da sayar da kuɗin wata ƙasa da na wata, misali dala da euro. Idan ka saya kuma farashi ya hau, ka ci riba. Idan ya sauka, ka yi asara. Kasuwar tana aiki awa 24 daga Litinin zuwa Juma'a. Yawancin masu farawa suna yin asara, don haka ka fara da demo account.",
    body: [
      { type: "h2", text: "Misali mai sauƙi" },
      {
        type: "p",
        text: "Idan ka canja naira zuwa dala yau, sannan dala ta ƙara daraja, za ka samu naira fiye da ta farko idan ka mayar. Wannan ne tunanin forex. A intanet kuma, ba ka riƙe kuɗin a hannu: kana bin motsin farashi ne ta hannun broker.",
      },
      { type: "h2", text: "Kalmomin da za ka fara sani" },
      {
        type: "table",
        head: ["Kalma", "Ma'ana"],
        rows: [
          ["Pair", "Kuɗi biyu da ake kwatantawa, kamar EUR/USD"],
          ["Pip", "Ƙaramin mataki na canjin farashi"],
          ["Spread", "Bambancin farashin saye da na sayarwa; kuɗin da kake biya ne"],
          ["Leverage", "Yin babban ciniki da ƙaramin kuɗi; yana ƙara riba da asara"],
          ["Stop loss", "Farashin da ciniki zai rufe kansa don takaita asara"],
          ["Demo account", "Asusun gwaji mai kuɗin gwaji"],
        ],
      },
      { type: "h2", text: "Me ke motsa farashi?" },
      {
        type: "list",
        items: [
          "Kuɗin ruwa da manyan bankunan ƙasashe ke sakawa.",
          "Labaran tattalin arziki, kamar aikin yi da hauhawar farashi.",
          "Siyasa da labarai na ba zato.",
        ],
      },
      { type: "h2", text: "Abin da forex ba shi ba ne" },
      {
        type: "p",
        text: "Ba hanyar samun arziki cikin sauri ba ce. Idan wani ya ce ka tura masa kuɗi ya yi maka trading, kuma ya yi alƙawarin riba kowane mako, wannan alamar damfara ce.",
      },
      HADARI,
    ],
    faq: [
      { q: "Zan iya yin forex da waya?", a: "E. Yawancin dandamali suna aiki a browser ko manhajar waya." },
      { q: "Shin forex halal ne ko haram?", a: "Tambaya ce ta addini, kuma malamai suna da ra'ayoyi daban-daban, musamman kan kuɗin ruwa da leverage. Ka tambayi malamin da ka amince da shi." },
      { q: "Shin forex yana da riba?", a: "Wasu suna samu, amma yawancin ƙananan 'yan kasuwa suna yin asara. Babu mai iya tabbatar maka da riba." },
    ],
    related: ["yadda-ake-fara-forex-trading", "yadda-ake-koyon-trading", "takaita-hadari-a-trading"],
  },

  {
    slug: "yadda-ake-fara-forex-trading",
    title: "Yadda ake fara forex trading a Najeriya",
    description:
      "Matakan fara forex trading a Najeriya: koyon tushe, duba rajistar SEC, buɗe demo account kyauta, saka stop loss, da farawa da ƙaramin kuɗi.",
    tag: T_FARKO,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-2.jpg",
    signupFirst: true,
    en: "how-to-start-forex-trading-in-nigeria",
    answer:
      "Don fara forex trading, ka koyi kalmomin farko, ka duba ko dandamalin yana da rajista da hukumar SEC, sannan ka buɗe demo account kyauta. Ka yi gwaji na makonni da dokokin da ka rubuta. Bayan haka ka saka ƙaramin kuɗin da za ka iya rasawa gaba ɗaya, kuma ka gwada cire kuɗi da wuri.",
    body: [
      { type: "h2", text: "Matakai shida" },
      {
        type: "steps",
        items: [
          { title: "Koyi tushe", text: "Pair, pip, spread, leverage da stop loss. Kada ka saka kuɗi kafin ka fahimce su." },
          { title: "Duba rajista", text: "Ka nemi sunan dandamalin a shafin Securities and Exchange Commission (SEC) na Najeriya, ka karanta gargaɗinsu." },
          { title: "Buɗe demo account", text: "Kyauta ne, kuma kuɗin gwaji ne a ciki." },
          { title: "Zaɓi pair ɗaya", text: "Ka koyi yadda yake motsawa kafin ka ƙara wani." },
          { title: "Rubuta kowane ciniki", text: "Dalilin shiga, stop loss, da sakamako." },
          { title: "Fara da kaɗan", text: "Ka saka kaɗan, sannan ka cire kaɗan don ka tabbatar kuɗi na dawowa bankinka." },
        ],
      },
      { type: "h2", text: "Abin da hukuma ta ce" },
      {
        type: "p",
        text: "SEC ta Najeriya ta ce, a ƙarƙashin dokar Investments and Securities Act 2025, laifi ne a gudanar da dandamalin forex na intanet ba tare da rajista da ita ba. Broker da yawa na ƙasashen waje suna ƙarƙashin hukumomin wasu ƙasashe. Wannan jagora ba ya yanke hukuncin doka. Ka duba shafin SEC da kanka.",
      },
      { type: "h2", text: "Nawa ake buƙata?" },
      {
        type: "p",
        text: "Koyo kyauta ne. Don ciniki na gaske, ka yi amfani da kuɗin da idan ka rasa su duka ba za su shafi abinci, haya ko kuɗin makaranta ba. Ka saka kusan kashi 1 cikin 100 na asusunka a hadari a kowane ciniki. Kada ka ci bashi don trading.",
      },
      { type: "h2", text: "Kurakuran masu farawa" },
      {
        type: "list",
        items: [
          "Amfani da babban leverage saboda kuɗi kaɗan ne.",
          "Ninka ciniki bayan asara.",
          "Ba wa wani password ɗin asusu.",
          "Tura kuɗi zuwa asusun bankin wani mutum.",
        ],
      },
      HADARI,
    ],
    faq: [
      { q: "Zan iya farawa ba tare da kuɗi ba?", a: "E, a demo account. Ribar demo ba ta gaske ba ce, ba za a iya cire ta ba." },
      { q: "Wane lokaci ne ya fi kyau a Najeriya?", a: "Da rana, lokacin da London da New York suke aiki tare: kusan 14:00 zuwa 18:00, ko 13:00 zuwa 17:00 a lokacin zafi na ƙasashensu." },
    ],
    related: ["menene-forex-trading", "takaita-hadari-a-trading", "yadda-ake-bude-asusun-deriv"],
  },

  {
    slug: "yadda-ake-koyon-trading",
    title: "Yadda ake koyon trading kyauta: tsarin makonni shida",
    description:
      "Tsarin koyon trading kyauta da Hausa na makonni shida: tushe, candlestick, support da resistance, stop loss, da gwaji a demo account.",
    tag: T_FARKO,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-3.jpg",
    signupFirst: true,
    en: "learn-forex-trading-in-nigeria-free",
    answer:
      "Za ka iya koyon trading kyauta cikin kusan makonni shida: tushe, candlestick, trend da matakan farashi, indicator ɗaya, takaita hadari, sannan bita. Ka riƙa gwadawa a demo account kowane mako. Ba ka buƙatar biyan kuɗin signals ko ajin sirri kafin ka fara.",
    body: [
      { type: "h2", text: "Makonni shida" },
      {
        type: "table",
        head: ["Mako", "Ka koyi", "Ka yi"],
        rows: [
          ["1", "Pair, pip, spread, leverage", "Buɗe demo, yi ciniki biyar"],
          ["2", "Candlestick", "Bayyana candle 20 da bakinka"],
          ["3", "Trend, support da resistance", "Zana matakai a chart goma"],
          ["4", "Indicator ɗaya, kamar moving average", "Rubuta dokar shiga da ta fita"],
          ["5", "Stop loss da girman ciniki", "Bi dokar da hadarin kashi 1"],
          ["6", "Bita", "Nemo kuskuren da ke maimaituwa ka gyara shi"],
        ],
      },
      { type: "h2", text: "Abin da za ka bari" },
      {
        type: "list",
        items: [
          "Indicator biyar a chart ɗaya.",
          "Signals da ba ka san dalilinsu ba.",
          "Fayilolin PDF ko bot daga ƙungiyoyin da ba ka sani ba.",
          "Canja dabara bayan asara uku.",
        ],
      },
      { type: "h2", text: "Ka shirya yin ciniki na gaske?" },
      {
        type: "list",
        items: [
          "Ka yi aƙalla ciniki 50 a demo da doka ɗaya.",
          "Ka san jerin asararka mafi tsawo.",
          "Ka rubuta adadin da idan ka rasa za ka tsaya.",
        ],
      },
      HADARI,
    ],
    faq: [
      { q: "Ina buƙatar malami?", a: "Ba dole ba. Malami na gaskiya yana nuna asararsa, kuma ba ya neman password ɗinka." },
      { q: "Ina buƙatar Turanci?", a: "Yawancin dandamali da Turanci suke, don haka ka koyi kalmomi kamar buy, sell da stop loss." },
    ],
    related: ["menene-technical-analysis", "menene-forex-trading", "takaita-hadari-a-trading"],
  },

  {
    slug: "menene-technical-analysis",
    title: "Menene technical analysis? Yadda ake karanta chart da Hausa",
    description:
      "Technical analysis da Hausa: yadda ake gane trend, support da resistance, karanta candlestick, da amfani da RSI da moving average.",
    tag: T_CHART,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-1.jpg",
    signupFirst: true,
    answer:
      "Technical analysis shi ne karanta farashin da ya wuce a chart don tsara ciniki. Yana taimaka maka ka gane inda kasuwa ta nufa, wuraren da farashi ya juya, da inda za ka saka stop loss. Ba ya faɗin gaba da tabbas. Amfaninsa shi ne ya ba ka tsari ɗaya da za ka iya maimaitawa ka auna.",
    body: [
      { type: "h2", text: "Karanta candlestick" },
      {
        type: "table",
        head: ["Abin da ka gani", "Abin da yake nufi"],
        rows: [
          ["Jiki mai tsawo", "Ɓangare ɗaya ya fi ƙarfi"],
          ["Jiki gajere", "Babu wanda ya yi nasara"],
          ["Dogon wick a sama", "Farashi ya hau, aka turo shi ƙasa"],
          ["Dogon wick a ƙasa", "Farashi ya sauka, aka turo shi sama"],
        ],
      },
      { type: "h2", text: "Matakai huɗu" },
      {
        type: "steps",
        items: [
          { title: "Gane trend", text: "Idan kololuwa da gangare suna hawa, trend na sama ne. Idan suna sauka, na ƙasa ne." },
          { title: "Zana matakai", text: "Support shi ne inda farashi ya daina sauka. Resistance shi ne inda ya daina hawa." },
          { title: "Jira alama", text: "Ka bar candle ya rufe kafin ka yanke shawara." },
          { title: "Tsara fita kafin shiga", text: "Stop loss da inda za ka ɗauki riba." },
        ],
      },
      { type: "h2", text: "Indicators da aka fi amfani da su" },
      {
        type: "list",
        items: [
          "Moving average: matsakaicin farashi. Yana nuna trend amma a makare.",
          "RSI: yana nuna ko farashi ya yi sauri sosai. Zai iya daɗewa a sama.",
          "Bollinger Bands: yana nuna yadda kasuwa ke girgiza, ba inda za ta ba.",
        ],
      },
      {
        type: "p",
        text: "Dukansu ana ƙididdige su ne daga farashin da ya wuce. Ɗaya ko biyu sun isa.",
      },
      HADARI,
    ],
    faq: [
      { q: "Shin technical analysis yana aiki?", a: "Yana taimakawa wajen tsari, amma ba ya tabbatar da riba. Kowace alama za ta iya kasawa." },
      { q: "Wane timeframe zan fara da shi?", a: "Awa ɗaya ko awa huɗu, domin suna ba ka lokacin tunani." },
    ],
    related: ["yadda-ake-koyon-trading", "takaita-hadari-a-trading"],
  },

  {
    slug: "takaita-hadari-a-trading",
    title: "Yadda ake takaita hadari a trading",
    description:
      "Dokar kashi 1, stop loss, girman ciniki da iyakar asara ta rana, da misalan naira. Ka kare kuɗinka kafin ka nemi riba.",
    tag: T_FARKO,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-2.jpg",
    answer:
      "Takaita hadari a trading shi ne ka yanke adadin asara kafin ka shiga ciniki. Ka saka kusan kashi 1 cikin 100 na asusunka a hadari, ka yi amfani da stop loss kullum, kuma ka tsaya idan ka kai iyakar asara ta rana. Wannan ba ya ƙara nasara. Yana hana jerin asara ya cinye asusunka.",
    body: [
      { type: "h2", text: "Bayan asara goma a jere daga ₦50,000" },
      {
        type: "table",
        head: ["Hadari a kowane ciniki", "Abin da ya rage"],
        rows: [
          ["Kashi 1", "Kusan ₦45,219"],
          ["Kashi 5", "Kusan ₦29,937"],
          ["Kashi 10", "Kusan ₦17,434"],
          ["Kashi 20", "Kusan ₦5,369"],
        ],
      },
      { type: "h2", text: "Dokoki" },
      {
        type: "list",
        items: [
          "Ka saka stop loss a lokacin da ka buɗe ciniki.",
          "Kada ka ƙara nisantar da stop loss.",
          "Kada ka ninka ciniki don mayar da asara.",
          "Ka tsaya bayan asarar kashi 3 a rana.",
          "Kada ka yi trading cikin fushi ko gajiya.",
        ],
      },
      { type: "h2", text: "Hadarin martingale" },
      {
        type: "p",
        text: "Martingale shi ne ninka kuɗin ciniki bayan kowace asara. Idan ka fara da ₦100, asara takwas a jere za ta ci jimillar ₦25,500. Yana cin ƙananan riba sau da yawa, sannan ya yi babbar asara sau ɗaya.",
      },
      { type: "h2", text: "Ka yi hattara da masu damfara" },
      {
        type: "list",
        items: [
          "Alƙawarin riba kowane mako.",
          "Kuɗin da za ka biya kafin ka cire kuɗinka.",
          "Hotunan riba ba tare da asara ba.",
          "Mai neman password ko lambar OTP.",
        ],
      },
      HADARI,
    ],
    faq: [
      { q: "Menene stop loss?", a: "Umarni ne da ke rufe ciniki idan farashi ya kai inda ka zaɓa. Idan kasuwa ta yi tsalle, zai iya rufewa a farashi mafi muni." },
      { q: "Shin bot yana hana asara?", a: "A'a. Bot yana bin dokoki, amma ba ya iya hana kasuwa ta juya." },
    ],
    related: ["yadda-ake-fara-forex-trading", "menene-technical-analysis"],
  },

  {
    slug: "yadda-ake-bude-asusun-deriv",
    title: "Yadda ake buɗe asusun Deriv kyauta",
    description:
      "Matakan buɗe asusun Deriv: zaɓi ƙasarka, yi rajista da Google, Facebook, Apple, imel ko lambar waya, sannan ka fara da demo account.",
    tag: T_DERIV,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-3.jpg",
    signupFirst: true,
    en: "how-to-create-a-deriv-account",
    answer:
      "Don buɗe asusun Deriv, ka je shafin rajista na Deriv, ka zaɓi ƙasar da kake zaune, sannan ka yi rajista da Google, Facebook, Apple, imel ko lambar waya. Buɗe asusu kyauta ne kuma ba ya buƙatar saka kuɗi. Dole ne ka kai shekara 18. Ka fara da demo account.",
    body: [
      { type: "h2", text: "Matakai" },
      {
        type: "steps",
        items: [
          { title: "Buɗe shafin rajista", text: "Ka yi amfani da maɓallin da ke wannan shafi ko ka rubuta deriv.com da kanka. Ka tabbatar adireshin na deriv.com ne." },
          { title: "Zaɓi ƙasarka", text: "Ka zaɓi ƙasar da kake zaune da gaske, domin takardunka dole su dace da ita." },
          { title: "Zaɓi hanyar rajista", text: "Google, Facebook, Apple, imel ko waya. Da ita za ka riƙa shiga." },
          { title: "Bi umarnin Deriv", text: "Ka rubuta sunanka kamar yadda yake a katin shaidarka." },
          { title: "Fara da demo", text: "Akwai kuɗin gwaji a ciki. Ba ka buƙatar saka kuɗi don koyo." },
        ],
      },
      { type: "h2", text: "Takardun da za a iya nema daga baya" },
      {
        type: "list",
        items: [
          "Katin shaida, lasisin tuƙi ko fasfo.",
          "Shaidar adireshi, kamar kuɗin wuta ko bayanin banki.",
        ],
      },
      { type: "h2", text: "Ka kula" },
      {
        type: "list",
        items: [
          "Mutum ɗaya, asusun Deriv ɗaya.",
          "Kada ka yi amfani da VPN ko ƙasar da ba taka ba.",
          "Kada ka bar wani ya buɗe maka asusu ko ya san password ɗinka.",
          "Idan ƙasarka ba ta cikin jerin, Deriv ba ta ba ka sabis.",
        ],
      },
      { type: "h2", text: "Bayan ka buɗe" },
      {
        type: "p",
        text: "Za ka iya yin ciniki a dandamalin Deriv, ko ka haɗa asusun da FXNOD, dandamali mai zaman kansa da ke da ciniki da hannu da kuma shirye-shiryen bots. Ka amince da haɗin a shafin Deriv, kuma kuɗinka suna nan a Deriv. Tun daga 22 ga Disamba 2026, duk kayan aikin FXNOD kyauta ne.",
      },
      TUSHE,
      HADARI,
    ],
    faq: [
      { q: "Shin buɗe asusun Deriv kyauta ne?", a: "E. Kana buƙatar kuɗi ne kawai idan za ka yi ciniki na gaske." },
      { q: "Akwai asusun naira a Deriv?", a: "A'a, ana canja naira zuwa kuɗin asusun. Ka duba hanyoyin da ke cashier na asusunka." },
      { q: "Zan iya buɗe asusu biyu?", a: "A'a. Deriv ta ce kowane mutum yana da asusu ɗaya. Demo da na gaske duka suna cikinsa." },
    ],
    related: ["yadda-ake-fara-forex-trading", "takaita-hadari-a-trading"],
  },
];
