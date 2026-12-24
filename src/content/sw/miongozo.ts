/**
 * The guides in Swahili, for Kenya and Tanzania.
 *
 * Chosen from what Google autocomplete completes in Swahili (25 December
 * 2026): forex ni nini, jinsi ya kuanza biashara ya forex, biashara ya forex
 * inalipa, jifunze forex kwa kiswahili. Deriv questions are mostly typed in
 * English there, so only the sign-up guide is about Deriv.
 *
 * Same rules as everywhere: no promise of a result, no ruling on what is
 * lawful, and a statement about Deriv is what its own pages said on the date
 * in `ILIYOKAGULIWA`. Trading words traders use in English (stop loss, spread,
 * demo) stay in English. FXNOD's screens are in English, and the guides say so.
 */
import type { GuideBlock, GuideCta, LocalGuide } from "../guides";

const DATE = "2026-12-25";
const ILIYOKAGULIWA = "25 Desemba 2026";

const HATARI: GuideBlock = {
  type: "note",
  title: "Onyo la hatari",
  text: "Forex, options na multipliers ni bidhaa zenye hatari kubwa. Unaweza kupoteza pesa yote uliyoweka kwenye biashara, na roboti inaweza kuipoteza haraka kuliko wewe mwenyewe. Hakuna kilicho kwenye ukurasa huu ambacho ni ushauri wa kifedha. Jaribu kila kitu kwanza kwenye akaunti ya demo.",
};

const CHANZO: GuideBlock = {
  type: "note",
  title: "Taarifa hizi zimetoka wapi",
  text: `FXNOD ni bidhaa huru. Haimilikiwi, haiendeshwi wala haijaidhinishwa na Deriv. Hatua za kujisajili zilikaguliwa kwenye tovuti ya Deriv tarehe ${ILIYOKAGULIWA}. Deriv inaweza kubadilisha masharti yake wakati wowote, na kinachokuhusu kinategemea nchi unayoishi. Thibitisha kwenye deriv.com kabla ya kuchukua hatua.`,
};

export const CTA_SW: GuideCta = {
  title: "Jaribu kwenye akaunti ya demo",
  text: "Fungua akaunti ya FXNOD, unganisha akaunti yako ya demo ya Deriv, kisha tumia zana zote kwa pesa za mfano. Programu yenyewe iko kwa Kiingereza kwa sasa.",
};

const T_MSINGI = "Misingi ya forex";
const T_CHATI = "Kusoma chati";
const T_DERIV = "Kuhusu Deriv";

export const SW_GUIDES: LocalGuide[] = [
  {
    slug: "forex-ni-nini",
    title: "Forex ni nini? Maelezo rahisi kwa Kiswahili",
    description:
      "Forex ni biashara ya kubadilisha sarafu moja kwa nyingine. Jifunze jozi za sarafu, pip, spread na leverage kwa mifano rahisi ya Kiswahili.",
    tag: T_MSINGI,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-1.jpg",
    signupFirst: true,
    answer:
      "Forex ni soko la kubadilisha sarafu moja kwa nyingine, kwa mfano dola kwa euro. Mfanyabiashara hununua sarafu akitarajia thamani yake ipande, au huuza akitarajia ishuke. Tofauti ya bei ndiyo faida au hasara yake. Soko hufanya kazi saa 24 kuanzia Jumatatu hadi Ijumaa, na watu wengi wanaoanza hupoteza pesa.",
    body: [
      { type: "h2", text: "Mfano rahisi" },
      {
        type: "p",
        text: "Ukibadilisha shilingi kuwa dola leo, kisha dola ikapanda thamani, utapata shilingi nyingi zaidi ukirudisha. Hiyo ndiyo dhana ya forex. Tofauti ni kwamba kwenye mtandao hushiki pesa taslimu: unafuata mwendo wa bei kupitia broker.",
      },
      { type: "h2", text: "Maneno ya kujua kwanza" },
      {
        type: "table",
        head: ["Neno", "Maana"],
        rows: [
          ["Jozi (pair)", "Sarafu mbili zinazolinganishwa, kama EUR/USD"],
          ["Pip", "Hatua ndogo ya mabadiliko ya bei"],
          ["Spread", "Tofauti kati ya bei ya kununua na ya kuuza; ni gharama yako"],
          ["Leverage", "Kudhibiti kiasi kikubwa kwa pesa kidogo; huongeza faida na hasara"],
          ["Stop loss", "Bei ambayo biashara hufungwa yenyewe ili kupunguza hasara"],
          ["Demo", "Akaunti ya mazoezi yenye pesa za mfano"],
        ],
      },
      { type: "h2", text: "Kwa nini bei hubadilika" },
      {
        type: "list",
        items: [
          "Viwango vya riba vya benki kuu.",
          "Takwimu za uchumi, kama ajira na mfumuko wa bei.",
          "Matukio ya kisiasa na habari za ghafla.",
          "Idadi ya wanaonunua na wanaouza kwa wakati huo.",
        ],
      },
      { type: "h2", text: "Forex si nini" },
      {
        type: "p",
        text: "Forex si mpango wa kuwekeza unaolipa riba kila wiki, na si njia ya haraka ya utajiri. Mtu akikuambia utume pesa ili akufanyie biashara na akulipe faida ya uhakika, hiyo ni dalili ya utapeli.",
      },
      HATARI,
    ],
    faq: [
      { q: "Forex trading ni nini kwa Kiswahili?", a: "Ni biashara ya kununua na kuuza sarafu za kigeni kwa lengo la kupata faida kutokana na mabadiliko ya bei." },
      { q: "Je, forex ni kamari?", a: "Ukifanya bila mpango wala kikomo cha hasara, inafanana na kamari. Hata ukiwa na mpango, hatari haiondoki." },
      { q: "Naweza kufanya forex kwa simu?", a: "Ndiyo. Majukwaa mengi hufanya kazi kwenye kivinjari au programu ya simu." },
    ],
    related: ["jinsi-ya-kuanza-biashara-ya-forex", "biashara-ya-forex-inalipa", "jifunze-forex-kwa-kiswahili"],
  },

  {
    slug: "jinsi-ya-kuanza-biashara-ya-forex",
    title: "Jinsi ya kuanza biashara ya forex hatua kwa hatua",
    description:
      "Hatua za kuanza biashara ya forex Kenya au Tanzania: jifunze misingi, kagua broker, fungua demo bure, weka kikomo cha hasara, kisha anza na kiasi kidogo.",
    tag: T_MSINGI,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-2.jpg",
    signupFirst: true,
    answer:
      "Kuanza biashara ya forex, jifunze maneno ya msingi, kagua broker kwenye orodha ya mamlaka ya nchi yako, kisha fungua akaunti ya demo ya bure. Fanya mazoezi kwa wiki kadhaa kwa kanuni ulizoandika. Baada ya hapo weka kiasi kidogo ambacho unaweza kukipoteza chote, na jaribu kutoa pesa mapema.",
    body: [
      { type: "h2", text: "Hatua sita" },
      {
        type: "steps",
        items: [
          { title: "Jifunze misingi", text: "Jozi, pip, spread, leverage na stop loss. Usiweke pesa kabla ya kuyaelewa." },
          { title: "Kagua broker", text: "Kenya, Capital Markets Authority huchapisha orodha ya broker wenye leseni. Tanzania, soma matangazo ya Benki Kuu na CMSA kwenye tovuti zao." },
          { title: "Fungua akaunti ya demo", text: "Ni bure, na pesa zake ni za mfano." },
          { title: "Chagua jozi moja na muda mmoja", text: "Usifuate masoko kumi kwa wakati mmoja." },
          { title: "Andika kila biashara", text: "Sababu ya kuingia, stop loss, na matokeo." },
          { title: "Anza na kiasi kidogo", text: "Weka pesa kidogo, fanya biashara, kisha toa kidogo ili kuthibitisha njia ya malipo." },
        ],
      },
      { type: "h2", text: "Unahitaji mtaji kiasi gani?" },
      {
        type: "p",
        text: "Kujifunza ni bure. Kwa pesa halisi, kiasi sahihi ni kile ambacho ukikipoteza chote hakitagusa kodi, chakula au ada ya shule. Hatarisha takriban asilimia 1 ya akaunti kwa kila biashara. Usikope ili kufanya forex.",
      },
      { type: "h2", text: "Makosa ya wanaoanza" },
      {
        type: "list",
        items: [
          "Kutumia leverage kubwa kwa sababu mtaji ni mdogo.",
          "Kuongeza kiasi baada ya kupoteza.",
          "Kumpa mtu mwingine neno la siri la akaunti.",
          "Kutuma pesa kwa namba iliyotolewa kwenye kundi la WhatsApp au Telegram.",
        ],
      },
      HATARI,
    ],
    faq: [
      { q: "Je, forex ni halali Kenya na Tanzania?", a: "Mwongozo huu hautoi uamuzi wa kisheria. Kenya, broker wa forex mtandaoni huhitaji leseni ya Capital Markets Authority. Tanzania, angalia taarifa za Benki Kuu na CMSA moja kwa moja." },
      { q: "Naweza kuanza forex bila pesa?", a: "Ndiyo, kwenye akaunti ya demo. Faida ya demo haiwezi kutolewa." },
      { q: "Inachukua muda gani kujifunza?", a: "Maneno huchukua siku chache. Kufuata kanuni zako hata unapopoteza huchukua miezi." },
    ],
    related: ["forex-ni-nini", "kudhibiti-hatari-kwenye-forex", "jinsi-ya-kufungua-akaunti-ya-deriv"],
  },

  {
    slug: "biashara-ya-forex-inalipa",
    title: "Je, biashara ya forex inalipa? Ukweli bila kupamba",
    description:
      "Ukweli kuhusu biashara ya forex: kwa nini wengi hupoteza, hesabu ya kushinda na kushindwa, na dalili za matapeli wanaoahidi faida ya uhakika.",
    tag: T_MSINGI,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-3.jpg",
    answer:
      "Forex inaweza kulipa kwa wachache wenye nidhamu, lakini wafanyabiashara wengi wadogo hupoteza pesa. Hakuna mtu anayeweza kuahidi mapato ya kila wiki. Matokeo yanategemea ukubwa wa hasara zako ukilinganisha na faida zako, gharama za kila biashara, na uwezo wa kufuata kanuni. Ichukulie kama ujuzi, si mshahara.",
    body: [
      { type: "h2", text: "Hesabu inayosahaulika" },
      {
        type: "table",
        head: ["Kati ya biashara 10", "Faida au hasara kwa kila moja", "Jumla"],
        rows: [
          ["Unashinda 7, unapoteza 3", "Faida 100, hasara 300", "Hasara 200"],
          ["Unashinda 4, unapoteza 6", "Faida 200, hasara 100", "Faida 200"],
        ],
      },
      {
        type: "p",
        text: "Kushinda mara nyingi hakutoshi. Mfanyabiashara wa kwanza alishinda mara saba na bado akapoteza. Hesabu hii pia haijahesabu spread, ambayo hulipwa kwenye kila biashara.",
      },
      { type: "h2", text: "Kwa nini wengi hupoteza" },
      {
        type: "list",
        items: [
          "Hufanya biashara kubwa kuliko akaunti inavyoweza kubeba.",
          "Hawatumii stop loss, au huisogeza wanapopoteza.",
          "Hubadilisha mbinu kila wiki.",
          "Hujaribu kurudisha hasara siku hiyo hiyo.",
        ],
      },
      { type: "h2", text: "Dalili za utapeli" },
      {
        type: "list",
        items: [
          "Faida ya uhakika kila siku au kila wiki.",
          "Picha za faida bila hasara hata moja.",
          "Ada ya kulipa kabla ya kutoa pesa zako.",
          "Mtu anayeomba PIN ya M-Pesa au neno la siri.",
        ],
      },
      { type: "h2", text: "Jinsi ya kujua kama inakufaa" },
      {
        type: "p",
        text: "Fanya biashara 50 kwenye demo kwa kanuni moja, ukiandika kila moja. Kisha jumlisha faida, hasara na gharama. Namba zako mwenyewe zitakuambia zaidi kuliko ahadi ya mtu yeyote.",
      },
      HATARI,
    ],
    faq: [
      { q: "Naweza kupata kiasi gani kwa siku?", a: "Hakuna namba ya kweli ya kuahidi. Siku nyingine utapata faida, siku nyingine hasara, na wengi hupoteza kwa jumla." },
      { q: "Je, naweza kuacha kazi nifanye forex?", a: "Si busara kwa anayeanza. Kuhitaji pesa ya kodi kutokana na biashara humfanya mtu achukue hatari kubwa." },
      { q: "Je, roboti huhakikisha faida?", a: "Hapana. Roboti hufuata kanuni bila kuchoka, lakini haiwezi kuzuia soko kwenda kinyume." },
    ],
    related: ["kudhibiti-hatari-kwenye-forex", "roboti-za-forex", "jinsi-ya-kuanza-biashara-ya-forex"],
  },

  {
    slug: "jifunze-forex-kwa-kiswahili",
    title: "Jifunze forex kwa Kiswahili bure: mpango wa wiki sita",
    description:
      "Mpango wa bure wa wiki sita wa kujifunza forex kwa Kiswahili: misingi, candlestick, uchambuzi wa chati, stop loss na mazoezi ya demo.",
    tag: T_MSINGI,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-1.jpg",
    signupFirst: true,
    en: "how-to-start-learning-trading",
    answer:
      "Unaweza kujifunza forex kwa Kiswahili bure kwa kufuata mpango wa wiki sita: misingi, candlestick, mwelekeo na viwango vya bei, kiashiria kimoja, udhibiti wa hatari, kisha mapitio. Fanya mazoezi kwenye akaunti ya demo kila wiki. Huhitaji kulipia kundi la signals wala kitabu cha siri.",
    body: [
      { type: "h2", text: "Mpango wa wiki sita" },
      {
        type: "table",
        head: ["Wiki", "Jifunze", "Fanya"],
        rows: [
          ["1", "Jozi, pip, spread, leverage", "Fungua demo, fanya biashara tano"],
          ["2", "Candlestick", "Eleza mishumaa 20 kwa maneno yako"],
          ["3", "Mwelekeo, support na resistance", "Chora viwango kwenye chati kumi"],
          ["4", "Kiashiria kimoja, kama moving average", "Andika kanuni moja ya kuingia na moja ya kutoka"],
          ["5", "Stop loss na ukubwa wa biashara", "Fuata kanuni kwa hatari ya asilimia 1"],
          ["6", "Mapitio", "Tafuta kosa linalojirudia na uliondoe"],
        ],
      },
      { type: "h2", text: "Kuhusu vitabu vya PDF" },
      {
        type: "p",
        text: "Watu wengi hutafuta kitabu cha forex kwa Kiswahili PDF. Kitabu kinaweza kusaidia, lakini mafaili yanayosambazwa kwenye makundi yanaweza kuwa na virusi, na mengi huishia kuuza signals. Dakika 30 za mazoezi ya demo kwa siku zinafundisha zaidi kuliko kusoma tu.",
      },
      { type: "h2", text: "Uko tayari kwa pesa halisi?" },
      {
        type: "list",
        items: [
          "Umefanya angalau biashara 50 za demo kwa kanuni moja.",
          "Unajua mfululizo wako mrefu zaidi wa hasara.",
          "Umeandika kiasi ambacho ukipoteza utaacha.",
          "Pesa utakayoweka haina kazi nyingine.",
        ],
      },
      HATARI,
    ],
    faq: [
      { q: "Je, kuna kozi ya forex ya bure kwa Kiswahili?", a: "Miongozo ya ukurasa huu ni ya bure, na akaunti ya demo ni ya bure. Cheti cha kozi hakifanyi biashara zishinde." },
      { q: "Je, ninahitaji kujua Kiingereza?", a: "Majukwaa mengi yako kwa Kiingereza, kwa hiyo ni vizuri kujua maneno ya msingi kama buy, sell na stop loss." },
    ],
    related: ["uchambuzi-wa-kiufundi-forex", "jinsi-ya-kusoma-candlestick", "kudhibiti-hatari-kwenye-forex"],
  },

  {
    slug: "uchambuzi-wa-kiufundi-forex",
    title: "Technical analysis kwa Kiswahili: uchambuzi wa chati za forex",
    description:
      "Technical analysis ni nini, jinsi ya kutambua mwelekeo, support na resistance, na kutumia viashiria kama RSI na moving average bila kuchanganyikiwa.",
    tag: T_CHATI,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-2.jpg",
    signupFirst: true,
    answer:
      "Technical analysis, au uchambuzi wa kiufundi, ni kusoma bei zilizopita kwenye chati ili kupanga biashara. Hukusaidia kutambua mwelekeo wa soko, viwango ambavyo bei iligeuka, na mahali pa kuweka stop loss. Haitabiri siku zijazo kwa uhakika. Kazi yake ni kukupa mpango unaoweza kuurudia na kuupima.",
    body: [
      { type: "h2", text: "Hatua nne za kusoma chati" },
      {
        type: "steps",
        items: [
          { title: "Tambua mwelekeo", text: "Vilele na mabonde vinavyopanda ni mwelekeo wa juu. Vinavyoshuka ni wa chini. Bila mpangilio, soko linakwenda pembeni." },
          { title: "Weka alama za viwango", text: "Support ni eneo ambalo bei iliacha kushuka. Resistance ni eneo ambalo iliacha kupanda." },
          { title: "Subiri ishara", text: "Kwa mfano, mshumaa unaokataa kiwango." },
          { title: "Panga kutoka kabla ya kuingia", text: "Stop loss na lengo la faida viwe tayari kabla ya kubonyeza kitufe." },
        ],
      },
      { type: "h2", text: "Viashiria vinavyotumika sana" },
      {
        type: "table",
        head: ["Kiashiria", "Kinaonyesha", "Udhaifu"],
        rows: [
          ["Moving average", "Wastani wa bei na mwelekeo", "Huchelewa"],
          ["RSI", "Kama bei imepanda au kushuka haraka sana", "Inaweza kubaki juu kwa muda mrefu"],
          ["Bollinger Bands", "Jinsi soko linavyotikisika", "Haisemi upande"],
          ["MACD", "Kasi ya mwelekeo", "Ishara nyingi za uongo soko likiwa pembeni"],
        ],
      },
      {
        type: "p",
        text: "Viashiria vyote huhesabiwa kutokana na bei zilizopita. Kuweka vitano hakuongezi taarifa mpya. Chagua kimoja au viwili na ujue vinaposhindwa.",
      },
      { type: "h2", text: "Je, hufanya kazi kwenye synthetic indices?" },
      {
        type: "p",
        text: "Kuwa mwangalifu. Synthetic indices huzalishwa na mfumo wa namba za nasibu, si wanunuzi na wauzaji. Mfululizo wa zamani hauwezi kukuambia tick ijayo. Kwenye forex, chati huonyesha tabia za watu halisi, ingawa bado hakuna uhakika.",
      },
      HATARI,
    ],
    faq: [
      { q: "Ni kiashiria gani bora kwa anayeanza?", a: "Moving average ni rahisi kueleweka. Hakuna kiashiria kinachoshinda kila mara." },
      { q: "Timeframe ipi inafaa?", a: "Chati ya saa moja au saa nne hukupa muda wa kufikiri. Chati ya dakika moja ni ya haraka na ina kelele nyingi." },
    ],
    related: ["jinsi-ya-kusoma-candlestick", "kudhibiti-hatari-kwenye-forex", "masaa-ya-soko-la-forex"],
  },

  {
    slug: "jinsi-ya-kusoma-candlestick",
    title: "Jinsi ya kusoma candlestick kwenye chati ya forex",
    description:
      "Elewa sehemu za candlestick, rangi zake, na mifumo ya doji, hammer na engulfing kwa Kiswahili rahisi, pamoja na makosa ya kuepuka.",
    tag: T_CHATI,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-3.jpg",
    en: "how-to-read-candlestick-charts",
    answer:
      "Candlestick moja huonyesha bei nne za kipindi kimoja: ya kufungua, ya juu zaidi, ya chini zaidi na ya kufunga. Mwili mnene huonyesha umbali kati ya kufungua na kufunga. Mistari myembamba, au wicks, huonyesha bei zilizofikiwa kisha zikakataliwa. Mshumaa wa kijani kwa kawaida umefunga juu ya ulipofungulia; mwekundu umefunga chini.",
    body: [
      { type: "h2", text: "Sehemu za mshumaa" },
      {
        type: "table",
        head: ["Sehemu", "Inakuambia"],
        rows: [
          ["Mwili mrefu", "Upande mmoja ulikuwa na nguvu"],
          ["Mwili mfupi", "Hakuna aliyeshinda"],
          ["Wick ndefu juu", "Bei ilipanda kisha ikasukumwa chini"],
          ["Wick ndefu chini", "Bei ilishuka kisha ikasukumwa juu"],
        ],
      },
      { type: "h2", text: "Mifumo mitatu ya kuanza nayo" },
      {
        type: "list",
        items: [
          "Doji: bei ya kufungua na kufunga karibu sawa. Soko linasita.",
          "Hammer: mwili mdogo juu na wick ndefu chini, baada ya bei kushuka. Wanunuzi walijitokeza.",
          "Engulfing: mshumaa unaofunika kabisa mwili wa uliotangulia. Nguvu inaweza kuwa imebadilika.",
        ],
      },
      { type: "h2", text: "Jinsi ya kuitumia" },
      {
        type: "steps",
        items: [
          { title: "Angalia mwelekeo kwanza", text: "Hammer katikati ya soko lisilo na mwelekeo haina maana kubwa." },
          { title: "Angalia mahali", text: "Mfumo kwenye support au resistance una uzito zaidi." },
          { title: "Subiri mshumaa ufunge", text: "Kabla ya kufunga, umbo linaweza kubadilika." },
          { title: "Weka stop loss", text: "Mara nyingi nyuma ya wick, pale ambapo wazo lako litakuwa limekosea." },
        ],
      },
      HATARI,
    ],
    faq: [
      { q: "Je, candlestick hutabiri bei?", a: "Hapana. Huonyesha kilichotokea. Mfumo unaweza kushindwa, ndiyo maana stop loss inahitajika." },
      { q: "Rangi zinamaanisha nini?", a: "Kwa kawaida kijani ni bei imepanda na nyekundu ni imeshuka, lakini unaweza kubadilisha rangi kwenye jukwaa lako." },
    ],
    related: ["uchambuzi-wa-kiufundi-forex", "jifunze-forex-kwa-kiswahili"],
  },

  {
    slug: "kudhibiti-hatari-kwenye-forex",
    title: "Jinsi ya kudhibiti hatari kwenye forex",
    description:
      "Kanuni ya asilimia 1, stop loss, ukubwa wa biashara na kikomo cha hasara cha siku, kwa mifano ya shilingi. Linda mtaji wako kabla ya kutafuta faida.",
    tag: T_MSINGI,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-1.jpg",
    answer:
      "Kudhibiti hatari kwenye forex ni kuamua hasara kabla ya kuingia. Hatarisha takriban asilimia 1 ya akaunti kwa kila biashara, weka stop loss kila mara, na acha biashara ukifikia kikomo cha hasara cha siku. Hivi haviongezi ushindi. Vinahakikisha mfululizo wa hasara haumalizi akaunti yako.",
    body: [
      { type: "h2", text: "Baada ya kupoteza mara kumi mfululizo" },
      {
        type: "table",
        head: ["Hatari kwa kila biashara", "Salio kutoka shilingi 10,000"],
        rows: [
          ["Asilimia 1", "Takriban 9,044"],
          ["Asilimia 5", "Takriban 5,987"],
          ["Asilimia 10", "Takriban 3,487"],
          ["Asilimia 20", "Takriban 1,074"],
        ],
      },
      { type: "h2", text: "Hesabu ya ukubwa wa biashara" },
      {
        type: "steps",
        items: [
          { title: "Kiasi cha hatari", text: "Akaunti ya 10,000 kwa asilimia 1 ni 100." },
          { title: "Umbali wa stop loss", text: "Kwa mfano, pips 20." },
          { title: "Gawanya", text: "100 kwa 20 ni 5 kwa kila pip. Chagua ukubwa ambao pip moja ina thamani hiyo." },
        ],
      },
      { type: "h2", text: "Kanuni za kuandika ukutani" },
      {
        type: "list",
        items: [
          "Sisogezi stop loss mbali zaidi baada ya kuingia.",
          "Siongezi kiasi ili kurudisha hasara.",
          "Naacha baada ya hasara ya asilimia 3 kwa siku.",
          "Sifanyi biashara nikiwa na hasira au uchovu.",
        ],
      },
      { type: "h2", text: "Kuhusu martingale" },
      {
        type: "p",
        text: "Martingale ni kuongeza dau mara mbili kila unapopoteza. Kuanzia 10, hasara ya nane mfululizo inakufikisha kwenye jumla ya 2,550 iliyopotea. Hushinda mara nyingi kiasi kidogo, kisha hupoteza kikubwa mara moja.",
      },
      HATARI,
    ],
    faq: [
      { q: "Stop loss ni nini?", a: "Ni agizo linalofunga biashara bei ikifika mahali ulipochagua. Soko likiruka ghafla, inaweza kufungwa kwa bei mbaya zaidi." },
      { q: "Je, akaunti ndogo inaweza kufuata asilimia 1?", a: "Mara nyingi ni vigumu kwa sababu kiasi cha chini cha biashara ni kikubwa kuliko asilimia 1. Hiyo ni sababu nzuri ya kubaki kwenye demo zaidi." },
    ],
    related: ["biashara-ya-forex-inalipa", "jinsi-ya-kuanza-biashara-ya-forex", "roboti-za-forex"],
  },

  {
    slug: "jinsi-ya-kufungua-akaunti-ya-deriv",
    title: "Jinsi ya kufungua akaunti ya Deriv bure",
    description:
      "Hatua za kufungua akaunti ya Deriv: chagua nchi, jisajili kwa Google, Facebook, Apple, barua pepe au simu, kisha anza na akaunti ya demo.",
    tag: T_DERIV,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-2.jpg",
    signupFirst: true,
    en: "how-to-create-a-deriv-account",
    answer:
      "Kufungua akaunti ya Deriv, nenda kwenye ukurasa wa kujisajili wa Deriv, chagua nchi unayoishi, kisha jisajili kwa Google, Facebook, Apple, barua pepe au namba ya simu. Kufungua akaunti ni bure na hakuhitaji kuweka pesa. Lazima uwe na umri wa miaka 18 au zaidi. Anza na akaunti ya demo.",
    body: [
      { type: "h2", text: "Hatua" },
      {
        type: "steps",
        items: [
          { title: "Fungua ukurasa wa kujisajili", text: "Tumia kitufe kwenye ukurasa huu au andika deriv.com mwenyewe. Hakikisha anwani ni ya deriv.com." },
          { title: "Chagua nchi unayoishi", text: "Chagua nchi yako ya kweli, kwa sababu nyaraka zako lazima zilingane nayo." },
          { title: "Chagua njia ya kujisajili", text: "Google, Facebook, Apple, barua pepe au simu. Utaitumia tena kuingia." },
          { title: "Fuata maelekezo ya Deriv", text: "Tumia jina lako halisi kama lilivyo kwenye kitambulisho." },
          { title: "Anza na demo", text: "Ina pesa za mfano. Hakuna haja ya kuweka pesa ili kujifunza." },
        ],
      },
      { type: "h2", text: "Nyaraka utakazoombwa baadaye" },
      {
        type: "list",
        items: [
          "Kitambulisho, leseni ya udereva au pasipoti.",
          "Uthibitisho wa anwani, kama bili ya umeme au taarifa ya benki.",
        ],
      },
      { type: "h2", text: "Epuka matatizo" },
      {
        type: "list",
        items: [
          "Mtu mmoja anaruhusiwa akaunti moja tu ya Deriv.",
          "Usitumie VPN wala nchi isiyo yako.",
          "Usimruhusu mtu mwingine akufungulie akaunti au ajue neno lako la siri.",
          "Kama nchi yako haipo kwenye orodha, Deriv haikupi huduma.",
        ],
      },
      { type: "h2", text: "Baada ya kufungua" },
      {
        type: "p",
        text: "Unaweza kufanya biashara kwenye majukwaa ya Deriv yenyewe, au kuunganisha akaunti na FXNOD, jukwaa huru lenye biashara ya mkono na roboti zilizo tayari. Unaidhinisha muunganisho kwenye ukurasa wa Deriv, na salio lako linabaki Deriv.",
      },
      CHANZO,
      HATARI,
    ],
    faq: [
      { q: "Je, kufungua akaunti ya Deriv ni bure?", a: "Ndiyo. Unahitaji pesa tu unapotaka kufanya biashara halisi." },
      { q: "Naweza kutumia M-Pesa?", a: "Angalia sehemu ya cashier kwenye akaunti yako. Njia zinazoonekana hutegemea nchi na akaunti. Usitumie namba ya paybill iliyotumwa na mtu." },
      { q: "Je, naweza kuwa na akaunti mbili?", a: "Hapana. Deriv inasema kila mtu anaweza kuwa na akaunti moja. Demo na akaunti halisi ziko ndani ya hiyo moja." },
    ],
    related: ["jinsi-ya-kuanza-biashara-ya-forex", "roboti-za-forex", "kudhibiti-hatari-kwenye-forex"],
  },

  {
    slug: "roboti-za-forex",
    title: "Roboti za forex na trading bots: zinafanyaje kazi?",
    description:
      "Roboti ya biashara ni nini, inaweza na haiwezi kufanya nini, jinsi ya kuijaribu kwenye demo, na dalili za roboti za kitapeli.",
    tag: T_MSINGI,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-3.jpg",
    signupFirst: true,
    en: "what-is-automated-trading",
    answer:
      "Roboti ya biashara ni programu inayofungua na kufunga biashara kwa kanuni ulizoweka. Haichoki, haina hasira, na hufuata stop loss. Lakini haijui yajayo: kanuni mbaya hupoteza pesa kwa haraka zaidi. Ijaribu kwenye akaunti ya demo na uelewe kanuni zake kabla ya kutumia pesa halisi.",
    body: [
      { type: "h2", text: "Inaweza na haiwezi" },
      {
        type: "table",
        head: ["Inaweza", "Haiwezi"],
        rows: [
          ["Kufuata kanuni kila mara", "Kuhakikisha faida"],
          ["Kufanya kazi ukiwa umelala", "Kubadilisha kanuni mbaya kuwa nzuri"],
          ["Kusimama kwenye kikomo cha hasara", "Kuzuia hasara zote"],
        ],
      },
      { type: "h2", text: "Jinsi ya kujaribu" },
      {
        type: "steps",
        items: [
          { title: "Soma kanuni zake", text: "Inaingia lini, inaweka kiasi gani, inaacha lini? Kama hujibiwi, usiitumie." },
          { title: "Iendeshe kwenye demo", text: "Kwa siku kadhaa, hadi uone siku ya hasara pia." },
          { title: "Weka stop loss na lengo", text: "Kabla ya kuianzisha." },
          { title: "Anza na dau dogo", text: "Matokeo ya demo si ahadi ya matokeo halisi." },
        ],
      },
      { type: "h2", text: "Dalili za roboti ya kitapeli" },
      {
        type: "list",
        items: [
          "Inadai kushinda asilimia 95 au zaidi.",
          "Haionyeshi hasara.",
          "Inataka neno la siri la akaunti yako.",
          "Inaficha kwamba huongeza dau kila inapopoteza.",
        ],
      },
      { type: "h2", text: "Roboti za FXNOD" },
      {
        type: "p",
        text: "FXNOD ina roboti zilizo tayari na zana ya kutengeneza yako bila kuandika code. Zinafanya biashara kwenye akaunti yako ya Deriv na haziwezi kuanza bila stop loss. Tangu 22 Desemba 2026 zana zote ni za bure kutumia. Skrini ziko kwa Kiingereza.",
      },
      HATARI,
    ],
    faq: [
      { q: "Je, roboti ya bure ni salama?", a: "Bure au ya kulipia, soma kanuni zake kwanza. Usipakue mafaili kutoka kwenye makundi usiyoyajua." },
      { q: "Je, simu ikizima roboti huacha?", a: "Inategemea. Roboti inayofanya kazi kwenye kivinjari chako huacha. Roboti za FXNOD hufanya kazi kwenye seva zake na huendelea na mipaka yake." },
    ],
    related: ["kudhibiti-hatari-kwenye-forex", "biashara-ya-forex-inalipa", "jinsi-ya-kufungua-akaunti-ya-deriv"],
  },

  {
    slug: "masaa-ya-soko-la-forex",
    title: "Masaa ya soko la forex kwa saa za Afrika Mashariki",
    description:
      "Saa za London, New York na Tokyo kwa saa za Kenya na Tanzania, wakati wenye shughuli nyingi, na nini hutokea wikendi.",
    tag: T_MSINGI,
    published: DATE,
    updated: DATE,
    image: "/assets/login-slide-1.jpg",
    en: "forex-trading-hours-in-kenya",
    answer:
      "Kwa saa za Afrika Mashariki, soko la London huwa na shughuli takriban 11:00 hadi 20:00 na New York 16:00 hadi 01:00 wakati wa majira ya baridi ya kaskazini. Majira yao ya joto, yote huanza saa moja mapema. Wakati wenye shughuli nyingi ni yanapokutana, takriban 16:00 hadi 20:00 au 15:00 hadi 19:00.",
    body: [
      { type: "h2", text: "Ratiba (mfumo wa saa 24)" },
      {
        type: "table",
        head: ["Soko", "Majira ya baridi ya kaskazini", "Majira ya joto ya kaskazini"],
        rows: [
          ["Tokyo", "03:00 hadi 12:00", "03:00 hadi 12:00"],
          ["London", "11:00 hadi 20:00", "10:00 hadi 19:00"],
          ["New York", "16:00 hadi 01:00", "15:00 hadi 00:00"],
          ["London na New York pamoja", "16:00 hadi 20:00", "15:00 hadi 19:00"],
        ],
      },
      {
        type: "p",
        text: "Jedwali linatumia saa za kimataifa, si saa za Kiswahili: 16:00 ni saa kumi jioni. Kenya na Tanzania hazibadilishi saa, lakini London na New York hubadilisha, kwa tarehe tofauti.",
      },
      { type: "h2", text: "Uchague wakati gani?" },
      {
        type: "list",
        items: [
          "Unafanya kazi mchana: jioni, London na New York zinapokutana.",
          "Uko huru asubuhi: subiri London ifungue.",
          "Usiku wa manane: shughuli ni ndogo na spread inaweza kupanuka.",
          "Wakati wa habari kubwa za Marekani: kama unaanza, kaa pembeni.",
        ],
      },
      { type: "h2", text: "Wikendi" },
      {
        type: "p",
        text: "Forex hufungwa usiku wa Ijumaa na hufunguliwa usiku wa Jumapili. Synthetic indices ni masoko ya kuigiza yanayofanya kazi wikendi pia. Kwa sababu hayafungwi, ni rahisi kufanya biashara kupita kiasi.",
      },
      HATARI,
    ],
    faq: [
      { q: "Soko la forex hufunguliwa saa ngapi Kenya na Tanzania?", a: "Wiki huanza usiku wa Jumapili au baada tu ya usiku wa manane, kulingana na majira na broker." },
      { q: "Je, naweza kufanya forex Jumamosi?", a: "Hapana, soko la sarafu limefungwa." },
    ],
    related: ["jinsi-ya-kuanza-biashara-ya-forex", "uchambuzi-wa-kiufundi-forex"],
  },
];
