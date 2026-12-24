// ============================================================================
// ASHTRUTH — Bilingual Dictionary & Locale Formatters (Czech default / English)
// Zero dependencies, used directly by app.js
// ============================================================================

export const SUPPORTED_LANGS = ['cs', 'en'];
export const DEFAULT_LANG = 'cs';

const NUMBER_FORMATS = {
  cs: new Intl.NumberFormat('cs-CZ'),
  en: new Intl.NumberFormat('en-US')
};

export function pluralCs(n, one, few, many) {
  const abs = Math.abs(Math.round(n));
  if (abs === 1) return one;
  if (abs >= 2 && abs <= 4) return few;
  return many;
}

export function getNumberFormat(lang) {
  return NUMBER_FORMATS[lang] || NUMBER_FORMATS[DEFAULT_LANG];
}

export function formatDecimal(value, digits, lang) {
  const str = Number(value).toFixed(digits);
  return lang === 'cs' ? str.replace('.', ',') : str;
}

export function formatLifeLost(totalMinutes, lang) {
  const days = totalMinutes / 1440;
  if (lang === 'cs') {
    if (days >= 365) {
      const y = Math.round((days / 365) * 10) / 10;
      return Number.isInteger(y)
        ? `${y} ${pluralCs(y, 'rok', 'roky', 'let')}`
        : `${formatDecimal(y, 1, 'cs')} roku`;
    }
    if (days >= 2) {
      const d = Math.round(days * 10) / 10;
      return Number.isInteger(d)
        ? `${d} ${pluralCs(d, 'den', 'dny', 'dní')}`
        : `${formatDecimal(d, 1, 'cs')} dne`;
    }
    const h = Math.round(totalMinutes / 60);
    return `${h} ${pluralCs(h, 'hodina', 'hodiny', 'hodin')}`;
  }

  if (days >= 365) {
    const y = Math.round((days / 365) * 10) / 10;
    return y === 1 ? '1 year' : `${y.toFixed(1)} years`;
  }
  if (days >= 2) {
    return `${days.toFixed(1)} days`;
  }
  const h = Math.round(totalMinutes / 60);
  return `${h} ${h === 1 ? 'hour' : 'hours'}`;
}

export function formatWater(liters, lang) {
  if (liters >= 1_000_000) {
    return lang === 'cs'
      ? `${formatDecimal(liters / 1_000_000, 2, 'cs')} mil. L`
      : `${(liters / 1_000_000).toFixed(2)}M L`;
  }
  return `${getNumberFormat(lang).format(liters)} L`;
}

export const TRANSLATIONS = {
  cs: {
    meta: {
      title: 'Než si zapálíš další — Skutečná cena kouření',
      description:
        'Díky, že neházíš nedopalky na zem. Teď se podívej na tvrdá čísla o tom, co kouření stojí tvoje tělo, peněženku i planetu.',
      ogTitle: 'Než si zapálíš další — Skutečná cena kouření',
      ogDescription:
        '20 minut života za každou cigaretu. 7 000+ chemikálií. 4,5 bilionu odhozených nedopalků. Interaktivní kalkulačka nákladů a ověřená fakta.'
    },
    text: {
      skip_link: 'Přejít na obsah',
      sources_btn: 'Zdroje',
      hero_eyebrow: 'QR kapesního popelníku · Ověřená data',
      hero_thanks: 'Díky, že tenhle nedopalek nekončí na zemi.',
      hero_lead:
        'Žádné kázání. Jen nefiltrovaná čísla od Světové zdravotnické organizace (WHO), CDC a University College London — ať přesně znáš skutečnou cenu každé cigarety.',
      live_badge: 'ŽIVĚ OD NASKENOVÁNÍ',
      hero_cta_numbers: 'Ukázat tvrdá čísla',
      hero_cta_calc: 'Spočítat moji cenu',
      sec1_kicker: '01 · TVRDÁ ČÍSLA',
      sec1_title: 'Šest čísel, na která tabákové firmy raději neupozorňují',
      sec1_sub: 'Každý údaj níže pochází z recenzovaných studií nebo předních zdravotnických institucí.',
      stat1_tag: 'DÉLKA ŽIVOTA',
      stat1_heading: 'Ztraceno každou jednou cigaretou',
      stat2_tag: 'GLOBÁLNÍ DAŇ',
      stat2_heading: 'Úmrtí každý jediný rok',
      stat3_tag: 'CHEMIE',
      stat3_heading: 'Chemikálií v každém potáhnutí',
      stat4_tag: 'TVŮJ POPELNÍK MÁ SMYSL',
      stat4_heading: 'Nedopalků pohozených za rok',
      stat5_tag: 'TOXICITA PRO VODU',
      stat5_heading: 'Vody kontaminované 1 nedopalkem',
      stat6_tag: 'RIZIKO',
      stat6_heading: 'Celoživotních kuřáků zemře předčasně',
      chem_title: 'Co vlastně vdechuješ v tom kouři?',
      chem_hint: 'Klepni na látku a podívej se, kde jinde se používá:',
      chem_chip_arsenic: 'Arsen',
      chem_chip_formaldehyde: 'Formaldehyd',
      chem_chip_polonium: 'Polonium-210',
      chem_chip_co: 'Oxid uhelnatý',
      chem_chip_cyanide: 'Kyanovodík',
      chem_chip_benzene: 'Benzen',
      chem_chip_ammonia: 'Amoniak',
      sec2_kicker: '02 · PŘEPOČÍTEJ SI TO NA SEBE',
      sec2_sub: 'Posuň posuvníky podle svého návyku. Podívej se, jak rychle naskakují peníze, ztracený čas i toxické filtry.',
      preset_5: '5 / den',
      preset_10: '10 / den',
      preset_20: '1 krabička',
      preset_30: '1,5 krabičky',
      calc_cigs_label: 'Cigaret za den',
      calc_price_label: 'Cena za krabičku (20 ks)',
      horizon_1: '1 rok',
      horizon_5: '5 let',
      horizon_10: '10 let',
      res_money_label: 'Peníze doslova v kouři',
      res_life_label: 'Ztracená délka života',
      res_life_note: 'Podle 20 min / cigaretu (UCL)',
      res_cigs_label: 'Vykouřených cigaret',
      sec3_kicker: '03 · OD HLAVY K PATĚ',
      sec3_title: 'Co kouření potichu ničí uvnitř tvého těla',
      sec3_sub: 'Kouření neškodí jen plicím — během několika sekund po potáhnutí ovlivňuje téměř každý orgánový systém.',
      impacts_count: '7 zasažených oblastí',
      expand_all: 'Rozbalit vše',
      collapse_all: 'Sbalit vše',
      impact1_title: 'Plíce a dýchací cesty',
      impact1_tag: '85 % rakovin plic',
      impact2_title: 'Srdce a cévy',
      impact2_tag: '2–4× vyšší riziko infarktu',
      impact3_title: 'Mozek a 10sekundová past',
      impact3_tag: 'Únos dopaminu',
      impact4_title: 'Kůže, zuby a viditelné stárnutí',
      impact4_tag: 'Rozpad kolagenu',
      impact5_title: 'Plodnost, sexuální zdraví a DNA',
      impact5_tag: 'Cévní a genetické poškození',
      impact6_title: 'Pasivní a „třetí“ kouření',
      impact6_tag: '1,6 mil. nekuřáků/rok',
      impact7_title: 'Planeta a proč tvůj popelník pomáhá',
      impact7_tag: '4,5 bil. nedopalků/rok',
      sec4_kicker: '04 · DOBRÁ ZPRÁVA',
      sec4_sub: 'Bez ohledu na to, jak dlouho kouříš, skončit spouští okamžitý biologický obrat. Klepni na milník:',
      tl_pill_0: '20 min',
      tl_pill_1: '12 hod',
      tl_pill_2: '48 hod',
      tl_pill_3: '2–12 týdnů',
      tl_pill_4: '1 rok',
      tl_pill_5: '10 let',
      action_title: 'Ještě nechceš přestat dnes? To je v pořádku.',
      action_help_btn: 'Bezplatná pomoc a tipy',
      action_share_btn: 'Poslat stránku známým',
      footer_note:
        'Data vycházejí ze statistik Světové zdravotnické organizace (WHO), amerického CDC, National Cancer Institute, NHS a University College London (Addiction, 2024).',
      footer_sources_btn: 'Zobrazit všechny vědecké zdroje →',
      nav_numbers: 'Čísla',
      nav_calculator: 'Moje cena',
      nav_body: 'Tělo',
      nav_recovery: 'Obnova',
      sources_title: 'Ověřené vědecké zdroje',
      help_title: 'Bezplatná pomoc při odvykání',
      help_tips_title: 'Jak zvládnout chuť za 3 minuty (4 kroky)',
      help_resources_title: 'Bezplatná a důvěrná pomoc'
    },
    html: {
      hero_title: 'Teď se podívej, co dělá <span class="text-ember">druhý konec</span> s tebou.',
      live_deaths_label: 'Úmrtí na následky tabáku ve světě<br><small>(1 každých 4,5 s)</small>',
      live_butts_label: 'Plastových nedopalků pohozeno<br><small>(142\u00A0694 za sekundu)</small>',
      stat2_num: '7+ <span class="stat-card__unit">mil.</span>',
      stat3_num: '7\u00A0000+',
      stat4_num: '4,5 <span class="stat-card__unit">bil.</span>',
      stat5_num: '1\u00A0000 <span class="stat-card__unit">L</span>',
      stat6_num: '1 ze 2',
      stat1_body:
        'Studie University College London z roku 2024 zjistila, že každá cigareta zkracuje život v průměru o ~20 minut (17 min u mužů, 22 min u žen). <strong>Jedna krabička (20 ks) tě stojí skoro 7 hodin života.</strong>',
      stat2_body:
        'Přes 7 milionů lidí ročně zemře následkem tabáku — z toho <strong>1,6 milionu nekuřáků</strong> vystavených pasivnímu kouření.',
      stat3_body:
        'Nejméně <strong>250 látek je prokazatelně škodlivých</strong> a <strong>70+ přímo způsobuje rakovinu</strong> — včetně arsenu, formaldehydu, benzenu a radioaktivního polonia-210.',
      stat4_body:
        '<strong>Nejčastěji odhazovaný odpad na Zemi.</strong> Filtry nejsou z papíru ani bavlny — jsou z plastu (acetátu celulózy) tvořeného více než 15\u00A0000 mikroplastovými vlákny.',
      stat5_body:
        'Jediný odhozený filtr uvolňuje nikotin, těžké kovy a arsen — dost na kontaminaci až 1\u00A0000 litrů vody a ohrožení vodních organismů.',
      stat6_body:
        'Až polovina dlouhodobých kuřáků, kteří nepřestanou, zemře na nemoc související s tabákem a v průměru přijde o <strong>10 let života</strong>.',
      sec2_title: 'Kolik kouření stojí <em>tebe</em>?',
      impact1_body:
        '<p>Během pár minut po potáhnutí kouř ochromí mikroskopické <strong>řasinky</strong>, které vymetají hlen a toxiny z dýchacích cest. Lepkavý dehet pokrývá plicní sklípky (alveoly) a ničí jejich pružnost.</p><ul><li>Způsobuje <strong>~85 % všech případů rakoviny plic</strong> a drtivou většinu případů CHOPN (chronické bronchitidy a rozedmy).</li><li>Plicní buňky kuřáka nasbírají zhruba <strong>150 trvalých mutací DNA ročně</strong> při jedné krabičce denně.</li><li>Nižší kapacita plic dělá i obyčejné schody, sport a regeneraci znatelně těžší — dokonce i u mladých lidí.</li></ul>',
      impact2_body:
        '<p>Každá cigareta spustí okamžitý výkyv adrenalinu, zúží tepny a nutí srdce bít rychleji, zatímco <strong>oxid uhelnatý vytlačuje kyslík</strong> z červených krvinek.</p><ul><li>I <strong>1 cigareta denně</strong> nese skoro polovinu zvýšeného rizika srdečního onemocnění oproti celé krabičce (BMJ).</li><li>Krev houstne a rychleji se tvoří aterosklerotické pláty — riziko infarktu a mrtvice roste <strong>2× až 4×</strong>.</li><li>Horší prokrvení způsobuje studené ruce a nohy a zvyšuje riziko onemocnění tepen dolních končetin.</li></ul>',
      impact3_body:
        '<p>Vdechnutý nikotin dorazí do mozku za <strong>10 sekund</strong> — rychleji než injekce do žíly — zaplaví dopaminové receptory a přepíše centra odměny.</p><ul><li><strong>Iluze úlevy od stresu:</strong> Kouření stres ve skutečnosti neřeší; jen na chvíli uleví od abstinenčního napětí, které vyvolala předchozí cigareta.</li><li>Dlouhodobé kouření zrychluje úbytek mozkové tkáně a zvyšuje riziko mrtvice i demence o <strong>30–40 %</strong>.</li></ul>',
      impact4_body:
        '<p>Zúžené mikroskopické cévy připravují kůži o kyslík a vitamín C, zatímco toxiny z tabáku aktivují enzymy, které přímo rozkládají <strong>kolagen a elastin</strong>.</p><ul><li>Předčasné hluboké vrásky kolem očí a úst, zašedlý tón pleti a pomalejší hojení ran.</li><li><strong>2–3× vyšší riziko</strong> závažné paradentózy, ustupujících dásní, chronického zápachu z úst, žloutnutí a předčasné ztráty zubů.</li></ul>',
      impact5_body:
        '<p>Protože sexuální vzrušení přímo závisí na zdravém průtoku krve, poškození cév se projeví dříve, než většina lidí čeká.</p><ul><li>Téměř <strong>zdvojnásobuje riziko erektilní dysfunkce</strong>, a to i u mužů ve 20 a 30 letech.</li><li>Snižuje počet spermií a zvyšuje poškození jejich DNA; snižuje ženskou plodnost a posouvá menopauzu o <strong>1–4 roky dříve</strong>.</li><li>V těhotenství omezuje přísun kyslíku plodu a zvyšuje riziko předčasného porodu i nízké porodní váhy.</li></ul>',
      impact6_body:
        '<p>Neexistuje <strong>žádná bezpečná úroveň</strong> vystavení pasivnímu kouři. Hořící špička cigarety uvolňuje nefiltrovaný kouř, který má u řady toxinů ještě vyšší koncentrace než vdechovaný kouř.</p><ul><li>Každý rok zabije přes <strong>1,6 milionu nekuřáků po celém světě</strong> (WHO).</li><li><strong>„Třetí“ kouření (thirdhand smoke)</strong> — toxické zbytky usazené v oblečení, vlasech, autech a sedačkách — reaguje se vzduchem v místnosti a vytváří nové karcinogeny, kterých se celé měsíce dotýkají a vdechují je děti i domácí mazlíčci.</li></ul>',
      impact7_body:
        '<p>Každý nedopalek odhozený na chodník se spláchne do kanalizace, řek a oceánů — rozpadá se na mikroplasty a přes deset let uvolňuje koncentrované jedy.</p><ul><li>Pěstování tabáku ročně vykácí <strong>600 milionů stromů</strong> a spotřebuje <strong>22 miliard litrů vody</strong>.</li><li><strong>Používej dál tenhle kapesní popelník:</strong> zadržením nedopalků bráníš úniku toxických výluhů a plastových vláken do půdy a vody právě teď.</li></ul>',
      sec4_title: 'Tvoje tělo se začne hojit už <span class="text-teal">20 minut</span> po poslední cigaretě',
      action_body:
        'Pomáhá i omezení nebo odložení další cigarety o 5 minut — většina silných chutí vyvrcholí a odezní během <strong>3 až 5 minut</strong>. A kdykoli si zapálíš, hoď nedopalek do tohohle kapesního popelníku místo na ulici.',
      footer_brand: '<strong>ASHTRUTH</strong> · Osvěta přes kapesní popelníky',
      source_1:
        '<strong>20 minut života ztracených na jednu cigaretu:</strong>Jackson, S. E., Jarvis, M. J., &amp; West, R. (2024). <em>The price of a cigarette: 20 minutes of life?</em> Addiction Journal / University College London.',
      source_2:
        '<strong>7+ mil. úmrtí celkem a 1,6 mil. obětí pasivního kouření:</strong>Světová zdravotnická organizace (WHO) — <em>Tobacco Key Facts &amp; Global Report on Trends in Tobacco Use</em>.',
      source_3:
        '<strong>7\u00A0000+ chemikálií a 70+ karcinogenů:</strong>Americké CDC &amp; National Cancer Institute — <em>Harms of Cigarette Smoking and Health Benefits of Quitting</em>.',
      source_4:
        '<strong>4,5 bilionu odhozených nedopalků a kontaminace vody:</strong>WHO — <em>Tobacco: Poisoning Our Planet</em> &amp; výzkum výluhů z acetátu celulózy (až 1\u00A0000 L kontaminované vody na nedopalek).',
      source_5:
        '<strong>Riziko pro srdce při 1 cigaretě denně:</strong>Hackshaw et al., <em>BMJ</em> — Low cigarette consumption and risk of coronary heart disease and stroke.',
      source_6:
        '<strong>Časová osa regenerace těla:</strong>American Cancer Society, WHO a britská NHS — <em>Health Benefits of Quitting Smoking Over Time</em>.',
      tip_1: '<strong>Odlož to:</strong> Počkej 5 minut. Většina chutí rychle vyvrcholí a odezní.',
      tip_2: '<strong>Zhluboka se nadechni:</strong> Pomalu se nadechni na 4 sekundy a vydechuj 6 sekund.',
      tip_3: '<strong>Napij se vody:</strong> Upíjení studené vody zaměstná ruce i ústa.',
      tip_4: '<strong>Dělej něco jiného:</strong> Projdi se, dej si žvýkačku nebo napiš kamarádovi.'
    },
    aria: {
      brand_aria: 'ASHTRUTH — zpět nahoru',
      lang_switch_aria: 'Výběr jazyka',
      share_aria: 'Sdílet tuto stránku',
      chem_group_aria: 'Toxické látky v cigaretovém kouři',
      presets_aria: 'Rychlé předvolby počtu cigaret',
      currency_aria: 'Výběr měny',
      horizon_aria: 'Časový horizont',
      timeline_aria: 'Milníky regenerace těla',
      bottom_nav_aria: 'Sekce stránky',
      close_sources_aria: 'Zavřít zdroje',
      close_help_aria: 'Zavřít pomoc při odvykání'
    },
    chemicals: {
      arsenic: {
        name: 'Arsen',
        also: 'Najdeš i v: Jedech na krysy a impregnaci dřeva',
        effect:
          'Rostliny tabáku ho vstřebávají z pesticidů v půdě. Poškozuje cévy, srdeční tkáň a narušuje schopnost buněk opravovat DNA.'
      },
      formaldehyde: {
        name: 'Formaldehyd',
        also: 'Najdeš i v: Balzamovacích roztocích a průmyslových pryskyřicích',
        effect:
          'Prokázaný lidský karcinogen skupiny 1. Dráždí dýchací cesty, ničí ochranné řasinky a souvisí s leukémií i rakovinou hrdla.'
      },
      polonium: {
        name: 'Polonium-210',
        also: 'Najdeš i v: Radioaktivních produktech rozpadu jader',
        effect:
          'Radioaktivní alfa-zářič vstřebávaný z fosfátových hnojiv. Usazuje se přímo v plicní tkáni — při krabičce denně znamená zátěž srovnatelnou s ~300 rentgeny hrudníku ročně.'
      },
      co: {
        name: 'Oxid uhelnatý',
        also: 'Najdeš i v: Výfukových plynech aut',
        effect:
          'Váže se na červené krvinky 200× silněji než kyslík — okrádá srdce, mozek i svaly o kyslík a nutí srdce pracovat přesčas.'
      },
      cyanide: {
        name: 'Kyanovodík',
        also: 'Najdeš i v: Chemických zbraních a průmyslových fumigantech',
        effect:
          'Jedna z nejjedovatějších látek v cigaretovém kouři. Rychle ochromuje samočisticí řasinky v plicích, takže ostatní jedy zůstávají uvězněné v dýchacích cestách.'
      },
      benzene: {
        name: 'Benzen',
        also: 'Najdeš i v: Ropě a benzínu',
        effect:
          'Dobře zdokumentovaný karcinogen, který poškozuje kostní dřeň a výrazně zvyšuje riziko akutní myeloidní leukémie.'
      },
      ammonia: {
        name: 'Amoniak',
        also: 'Najdeš i v: Čisticích prostředcích na toalety a podlahy',
        effect:
          'Výrobci tabáku ho přidávají ke změně pH kouře — vzniká „volný“ nikotin, který proniká do krve a mozku ještě rychleji a posiluje závislost.'
      }
    },
    recovery: [
      {
        badge: 'Po 20 minutách',
        title: 'Klesá tep i krevní tlak',
        body: 'Zvýšený puls se začíná vracet k normálu a prokrvení rukou a nohou se téměř okamžitě zlepšuje.',
        pct: 16
      },
      {
        badge: 'Po 12 hodinách',
        title: 'Hladina oxidu uhelnatého se srovná',
        body: 'Jedovatý oxid uhelnatý mizí z krve a červené krvinky znovu přenášejí plný podíl kyslíku do mozku i svalů.',
        pct: 32
      },
      {
        badge: 'Po 48 hodinách',
        title: 'Zostří se chuť a čich',
        body: 'Poškozená nervová zakončení začínají regenerovat a nikotin z těla z velké části odešel. Jídlo má výraznější chuť i vůni.',
        pct: 48
      },
      {
        badge: 'Po 2–12 týdnech',
        title: 'Zlepšuje se oběh i výkon plic',
        body: 'Chůze, schody i sport jsou znatelně snazší, protože se zlepšuje krevní oběh a funkce plic může stoupnout až o 30 %.',
        pct: 66
      },
      {
        badge: 'Po 1 roce',
        title: 'Poloviční riziko onemocnění srdce',
        body: 'Zvýšené riziko ischemické choroby srdeční klesá zhruba na polovinu oproti kuřákům — a pravděpodobně už máš ušetřené desítky tisíc.',
        pct: 84
      },
      {
        badge: 'Po 10 letech',
        title: 'Poloviční riziko úmrtí na rakovinu plic',
        body: 'Riziko úmrtí na rakovinu plic klesá přibližně na polovinu oproti současnému kuřákovi a prudce klesá i riziko rakoviny hrdla, úst a slinivky.',
        pct: 100
      }
    ],
    calc: {
      notes: [
        'Vystačí na špičková sluchátka s potlačením hluku',
        'Vystačí na nový smartphone nebo prodloužený víkend',
        'Odpovídá týdenní dovolené v zahraničí',
        'Vystačí na spolehlivé elektrokolo nebo špičkový notebook',
        'Odpovídá slušnému ojetému autu — doslova v kouři',
        'Vystačí na základ hypotéky nebo úplně nové auto'
      ],
      waterNote: (formattedWater) =>
        `Házet filtry do kapesního popelníku má smysl — na zemi by ohrozily ${formattedWater} vody.`
    },
    supportLinks: [
      {
        href: 'https://www.chciodvykat.cz/odvykani-koureni',
        label: 'Národní linka pro odvykání (ČR) · 800 350 000 zdarma'
      },
      {
        href: 'https://www.slzt.cz/centra/centra-pro-zavisle-na-tabaku',
        label: 'Centra pro závislé na tabáku (SLZT · mapa ČR)'
      },
      {
        href: 'https://www.who.int/campaigns/world-no-tobacco-day/2021/quitting-toolkit',
        label: 'WHO Quitting Toolkit (mezinárodní průvodce)'
      },
      {
        href: 'https://findahelpline.com/',
        label: 'Najdi místní podporu ve své zemi'
      }
    ],
    share: {
      title: 'Než si zapálíš další — Skutečná cena kouření',
      text: '20 minut života za každou cigaretu. 7 000+ chemikálií. Podívej se na ověřená čísla a kalkulačku nákladů:',
      copiedToast: 'Odkaz zkopírován do schránky',
      fallbackToast: 'Zkopíruj adresu z řádku prohlížeče a pošli dál'
    }
  },

  en: {
    meta: {
      title: 'Before You Light the Next One — The Real Cost of Smoking',
      description:
        'Thanks for keeping a cigarette butt off the ground. Now see the shocking numbers behind what smoking costs your body, wallet, and planet.',
      ogTitle: 'Before You Light the Next One — The Real Cost of Smoking',
      ogDescription:
        '20 minutes of life per cigarette. 7,000+ chemicals. 4.5 trillion littered butts. Interactive cost calculator and verified facts.'
    },
    text: {
      skip_link: 'Skip to content',
      sources_btn: 'Sources',
      hero_eyebrow: 'Pocket Ashtray QR · Verified Data',
      hero_thanks: 'Thanks for keeping a butt off the ground.',
      hero_lead:
        'No lectures. Just the unfiltered numbers from the World Health Organization, CDC, and University College London—so you know the exact trade you’re making.',
      live_badge: 'LIVE SINCE YOU SCANNED',
      hero_cta_numbers: 'See the Shocking Numbers',
      hero_cta_calc: 'Calculate My Cost',
      sec1_kicker: '01 · THE HARD NUMBERS',
      sec1_title: 'Six numbers tobacco companies hope you never look up',
      sec1_sub: 'Every statistic below is backed by peer-reviewed medical or public health agencies.',
      stat1_tag: 'LIFE EXPECTANCY',
      stat1_heading: 'Lost per single cigarette',
      stat2_tag: 'GLOBAL TOLL',
      stat2_heading: 'Deaths every single year',
      stat3_tag: 'CHEMISTRY',
      stat3_heading: 'Chemicals in every puff',
      stat4_tag: 'YOUR ASHTRAY MATTERS',
      stat4_heading: 'Butts littered per year',
      stat5_tag: 'WATER TOXICITY',
      stat5_heading: 'Water poisoned by 1 butt',
      stat6_tag: 'ODDS',
      stat6_heading: 'Lifelong smokers die early',
      chem_title: 'What’s actually inside that smoke?',
      chem_hint: 'Tap a chemical to see where else it’s used:',
      chem_chip_arsenic: 'Arsenic',
      chem_chip_formaldehyde: 'Formaldehyde',
      chem_chip_polonium: 'Polonium-210',
      chem_chip_co: 'Carbon Monoxide',
      chem_chip_cyanide: 'Hydrogen Cyanide',
      chem_chip_benzene: 'Benzene',
      chem_chip_ammonia: 'Ammonia',
      sec2_kicker: '02 · MAKE IT PERSONAL',
      sec2_sub: 'Slide to match your habit. See the money, time, and toxic filters stack up.',
      preset_5: '5 / day',
      preset_10: '10 / day',
      preset_20: '1 pack',
      preset_30: '1.5 packs',
      calc_cigs_label: 'Cigarettes per day',
      calc_price_label: 'Price per pack (20 cigs)',
      horizon_1: '1 Year',
      horizon_5: '5 Years',
      horizon_10: '10 Years',
      res_money_label: 'Money Literally Burned',
      res_life_label: 'Life Expectancy Lost',
      res_life_note: 'Based on 20 min / cigarette (UCL)',
      res_cigs_label: 'Cigarettes Smoked',
      sec3_kicker: '03 · HEAD TO TOE',
      sec3_title: 'What smoking quietly breaks inside your body',
      sec3_sub: 'Smoking doesn’t just harm your lungs—it alters nearly every organ system within seconds of inhaling.',
      impacts_count: '7 impact areas',
      expand_all: 'Expand all',
      collapse_all: 'Collapse all',
      impact1_title: 'Lungs & Airways',
      impact1_tag: '85% of lung cancers',
      impact2_title: 'Heart & Blood Vessels',
      impact2_tag: '2–4× heart attack risk',
      impact3_title: 'Brain & The 10-Second Trap',
      impact3_tag: 'Dopamine hijack',
      impact4_title: 'Skin, Teeth & Visible Aging',
      impact4_tag: 'Collagen breakdown',
      impact5_title: 'Fertility, Sexual Health & DNA',
      impact5_tag: 'Vascular & genetic harm',
      impact6_title: 'Secondhand & Thirdhand Smoke',
      impact6_tag: '1.6M non-smokers/yr',
      impact7_title: 'The Planet & Why Your Ashtray Helps',
      impact7_tag: '4.5 trillion butts/yr',
      sec4_kicker: '04 · THE GOOD NEWS',
      sec4_sub: 'No matter how long you’ve smoked, stopping triggers an immediate biological turnaround. Tap a milestone:',
      tl_pill_0: '20 min',
      tl_pill_1: '12 hrs',
      tl_pill_2: '48 hrs',
      tl_pill_3: '2–12 wks',
      tl_pill_4: '1 year',
      tl_pill_5: '10 years',
      action_title: 'Not ready to quit today? That’s okay.',
      action_help_btn: 'Free Quit Support & Tips',
      action_share_btn: 'Send Page to a Friend',
      footer_note:
        'Data compiled from World Health Organization (WHO), U.S. CDC, National Cancer Institute, NHS, and University College London (Addiction, 2024).',
      footer_sources_btn: 'View all scientific sources →',
      nav_numbers: 'Numbers',
      nav_calculator: 'My Cost',
      nav_body: 'Body',
      nav_recovery: 'Recovery',
      sources_title: 'Verified Sources',
      help_title: 'Free Quit Support',
      help_tips_title: 'Beat a craving in 3 minutes (The 4 Ds)',
      help_resources_title: 'Free, confidential quit resources'
    },
    html: {
      hero_title: 'Now see what the <span class="text-ember">other end</span> does to you.',
      live_deaths_label: 'Global tobacco deaths<br><small>(1 every 4.5 sec)</small>',
      live_butts_label: 'Plastic butts littered<br><small>(142,694 per sec)</small>',
      stat2_num: '7M+',
      stat3_num: '7,000+',
      stat4_num: '4.5T',
      stat5_num: '1,000 <span class="stat-card__unit">L</span>',
      stat6_num: '1 in 2',
      stat1_body:
        'A 2024 University College London study found each cigarette cuts life expectancy by ~20 minutes (17 min for men, 22 min for women). <strong>One pack of 20 costs nearly 7 hours of your life.</strong>',
      stat2_body:
        'Over 7 million people die annually from tobacco—including <strong>1.6 million non-smokers</strong> exposed to secondhand smoke.',
      stat3_body:
        'At least <strong>250 are proven harmful</strong> and <strong>70+ directly cause cancer</strong>—including arsenic, formaldehyde, benzene, and radioactive polonium-210.',
      stat4_body:
        'The <strong>#1 littered item on Earth</strong>. Filters aren’t paper or cotton—they’re cellulose acetate plastic made of 15,000+ microplastic fibers.',
      stat5_body:
        'A single discarded filter leaches nicotine, heavy metals, and arsenic—enough to contaminate up to 1,000 liters of water and kill aquatic life.',
      stat6_body:
        'Up to half of long-term smokers who don’t quit die from a tobacco-related disease, losing an average of <strong>10 years of life</strong>.',
      sec2_title: 'What is smoking costing <em>you</em>?',
      impact1_body:
        '<p>Within minutes of inhaling, smoke paralyzes the microscopic hair-like <strong>cilia</strong> that sweep mucus and toxins out of your airways. Sticky tar coats the air sacs (alveoli), destroying their elasticity.</p><ul><li>Causes <strong>~85% of all lung cancer</strong> cases and the vast majority of COPD (chronic bronchitis &amp; emphysema).</li><li>Smokers’ lungs accumulate roughly <strong>150 permanent DNA mutations per lung cell</strong> for every year of smoking a pack a day.</li><li>Reduced lung capacity makes everyday stairs, sports, and recovery noticeably harder—even in young adults.</li></ul>',
      impact2_body:
        '<p>Every cigarette triggers an immediate adrenaline spike, narrowing your arteries and forcing your heart to beat faster while <strong>carbon monoxide displaces oxygen</strong> in your red blood cells.</p><ul><li>Even <strong>1 cigarette per day</strong> carries nearly half the excess heart disease risk of smoking a full pack (BMJ).</li><li>Makes blood stickier and accelerates arterial plaque, raising heart attack and stroke risk <strong>2 to 4 times</strong>.</li><li>Poor circulation causes cold hands/feet and increases the risk of peripheral artery disease.</li></ul>',
      impact3_body:
        '<p>Inhaled nicotine reaches your brain in <strong>10 seconds</strong>—faster than an IV injection—flooding dopamine receptors and rewiring reward circuits.</p><ul><li><strong>The Stress Illusion:</strong> Smoking doesn’t genuinely cure stress; it briefly relieves the nicotine withdrawal anxiety that the previous cigarette created.</li><li>Long-term smoking shrinks brain volume faster and increases the risk of stroke and dementia by <strong>30–40%</strong>.</li></ul>',
      impact4_body:
        '<p>Constricted micro-vessels starve skin cells of oxygen and vitamin C, while tobacco toxins activate enzymes that actively break down <strong>collagen and elastin</strong>.</p><ul><li>Premature deep wrinkles around the eyes and mouth, dull skin tone, and slower wound healing.</li><li><strong>2–3× higher risk</strong> of severe gum disease, receding gums, chronic bad breath, yellowing teeth, and early tooth loss.</li></ul>',
      impact5_body:
        '<p>Because sexual arousal relies directly on healthy blood flow, vascular damage hits earlier than most people expect.</p><ul><li>Nearly <strong>doubles the risk of erectile dysfunction</strong>, even in men in their 20s and 30s.</li><li>Lowers sperm count and increases sperm DNA fragmentation; reduces female fertility and brings on menopause <strong>1–4 years earlier</strong>.</li><li>During pregnancy, restricts fetal oxygen and increases risks of premature birth and low birth weight.</li></ul>',
      impact6_body:
        '<p>There is <strong>no safe level</strong> of secondhand smoke exposure. The burning tip emits unfiltered sidestream smoke that is even higher in several toxins than inhaled smoke.</p><ul><li>Kills over <strong>1.6 million non-smokers globally</strong> every year (WHO).</li><li><strong>Thirdhand smoke</strong>—toxic residue clinging to clothes, hair, car interiors, and couches—reacts with indoor air to form new carcinogens that babies and pets touch and inhale for months.</li></ul>',
      impact7_body:
        '<p>Every butt flicked onto pavement washes into storm drains, rivers, and oceans—breaking into microplastics and leaking concentrated poisons for over a decade.</p><ul><li>Tobacco farming cuts down <strong>600 million trees</strong> and consumes <strong>22 billion liters of water</strong> every year.</li><li><strong>Keep using the pocket ashtray you scanned:</strong> trapping your butts prevents toxic leachate and plastic fibers from entering local soil and waterways today.</li></ul>',
      sec4_title: 'Your body starts healing <span class="text-teal">20 minutes</span> after your last cigarette',
      action_body:
        'Even cutting down or delaying your next cigarette by 5 minutes helps—most intense cravings peak and pass within <strong>3 to 5 minutes</strong>. And whenever you do smoke, drop the butt in this pocket ashtray instead of the street.',
      footer_brand: '<strong>ASHTRUTH</strong> · Pocket Ashtray Awareness Initiative',
      source_1:
        '<strong>20 Minutes of Life Lost per Cigarette:</strong>Jackson, S. E., Jarvis, M. J., &amp; West, R. (2024). <em>The price of a cigarette: 20 minutes of life?</em> Addiction Journal / University College London.',
      source_2:
        '<strong>7M+ Global Deaths &amp; 1.6M Secondhand Smoke Deaths:</strong>World Health Organization (WHO) — <em>Tobacco Key Facts &amp; Global Report on Trends in Tobacco Use</em>.',
      source_3:
        '<strong>7,000+ Chemicals &amp; 70+ Carcinogens:</strong>U.S. Centers for Disease Control and Prevention (CDC) &amp; National Cancer Institute — <em>Harms of Cigarette Smoking and Health Benefits of Quitting</em>.',
      source_4:
        '<strong>4.5 Trillion Littered Butts &amp; Water Contamination:</strong>WHO — <em>Tobacco: Poisoning Our Planet</em> &amp; Environmental Science research on cellulose acetate leachate (up to 1,000 L contaminated per butt).',
      source_5:
        '<strong>1 Cigarette/Day Heart Risk:</strong>Hackshaw et al., <em>BMJ</em> — Low cigarette consumption and risk of coronary heart disease and stroke.',
      source_6:
        '<strong>Recovery Timeline:</strong>American Cancer Society, WHO, and UK NHS — <em>Health Benefits of Quitting Smoking Over Time</em>.',
      tip_1: '<strong>Delay:</strong> Wait 5 minutes. Most cravings peak and fade rapidly.',
      tip_2: '<strong>Deep breathe:</strong> Inhale slowly for 4 seconds, exhale for 6.',
      tip_3: '<strong>Drink water:</strong> Sipping cold water keeps your hands and mouth busy.',
      tip_4: '<strong>Do something else:</strong> Walk, chew gum, or text a friend.'
    },
    aria: {
      brand_aria: 'ASHTRUTH — back to top',
      lang_switch_aria: 'Language selection',
      share_aria: 'Share this page',
      chem_group_aria: 'Toxic chemicals in cigarette smoke',
      presets_aria: 'Quick cigarette presets',
      currency_aria: 'Select currency',
      horizon_aria: 'Time horizon',
      timeline_aria: 'Body recovery milestones',
      bottom_nav_aria: 'Page sections',
      close_sources_aria: 'Close sources dialog',
      close_help_aria: 'Close quit support dialog'
    },
    chemicals: {
      arsenic: {
        name: 'Arsenic',
        also: 'Also found in: Rat poison & wood preservatives',
        effect:
          'Absorbed by tobacco plants from soil pesticides. Damages blood vessels, heart tissue, and interferes with your cells’ ability to repair DNA.'
      },
      formaldehyde: {
        name: 'Formaldehyde',
        also: 'Also found in: Embalming fluid & industrial resin',
        effect:
          'A proven Group 1 human carcinogen that irritates airways, kills protective cilia, and is linked to leukemia and throat cancers.'
      },
      polonium: {
        name: 'Polonium-210',
        also: 'Also found in: Radioactive nuclear decay products',
        effect:
          'A radioactive alpha-emitter absorbed from phosphate fertilizers. Deposits directly into lung tissue—giving a pack-a-day smoker radiation exposure comparable to ~300 chest X-rays per year.'
      },
      co: {
        name: 'Carbon Monoxide',
        also: 'Also found in: Car exhaust fumes',
        effect:
          'Binds to red blood cells 200× more strongly than oxygen—starving your heart, brain, and muscles of oxygen and forcing your heart to work overtime.'
      },
      cyanide: {
        name: 'Hydrogen Cyanide',
        also: 'Also found in: Chemical weapons & industrial fumigants',
        effect:
          'One of the most toxic agents in cigarette smoke. Rapidly paralyzes the lung’s self-cleaning cilia so other poisons stay trapped inside your airways.'
      },
      benzene: {
        name: 'Benzene',
        also: 'Also found in: Crude oil & gasoline',
        effect:
          'A well-documented carcinogen that damages bone marrow and significantly raises the risk of acute myeloid leukemia.'
      },
      ammonia: {
        name: 'Ammonia',
        also: 'Also found in: Household toilet & floor cleaners',
        effect:
          'Added by tobacco manufacturers to alter smoke pH—creating "freebase" nicotine that crosses into your bloodstream and brain even faster, intensifying addiction.'
      }
    },
    recovery: [
      {
        badge: 'After 20 Minutes',
        title: 'Heart rate & blood pressure drop',
        body: 'Your elevated pulse begins returning toward normal, and blood flow to your hands and feet starts improving almost immediately.',
        pct: 16
      },
      {
        badge: 'After 12 Hours',
        title: 'Carbon monoxide levels normalize',
        body: 'Poisonous carbon monoxide clears from your bloodstream, letting your red blood cells carry full oxygen to your brain and muscles again.',
        pct: 32
      },
      {
        badge: 'After 48 Hours',
        title: 'Taste & smell sharpen',
        body: 'Damaged nerve endings begin regrowing and nicotine has largely left your body. Food tastes richer and scents become clearer.',
        pct: 48
      },
      {
        badge: 'After 2–12 Weeks',
        title: 'Circulation & lung power rebound',
        body: 'Walking, stairs, and exercise get noticeably easier as circulation improves and lung function climbs by up to 30%.',
        pct: 66
      },
      {
        badge: 'After 1 Year',
        title: 'Heart disease risk cut in half',
        body: 'Your excess risk of coronary heart disease drops to roughly half that of someone who still smokes—and you’ve likely saved thousands.',
        pct: 84
      },
      {
        badge: 'After 10 Years',
        title: 'Lung cancer death risk halved',
        body: 'Your risk of dying from lung cancer falls to about half that of a current smoker, and risks of throat, mouth, and pancreatic cancers drop sharply.',
        pct: 100
      }
    ],
    calc: {
      notes: [
        'Enough for a flagship pair of noise-canceling headphones',
        'Enough for a brand-new smartphone or weekend getaway',
        'Equivalent to a week-long international vacation',
        'Enough for a reliable e-bike or high-end laptop setup',
        'Equivalent to a solid used car—literally gone up in smoke',
        'Enough for a home down payment or a brand-new car'
      ],
      waterNote: (formattedWater) =>
        `Keep every filter in your pocket ashtray—if littered, that's ${formattedWater} of water at risk.`
    },
    supportLinks: [
      {
        href: 'https://www.who.int/campaigns/world-no-tobacco-day/2021/quitting-toolkit',
        label: 'WHO Quitting Toolkit (Global)'
      },
      {
        href: 'https://www.chciodvykat.cz/odvykani-koureni',
        label: 'Czech National Quitline · 800 350 000 (Free in CZ)'
      },
      {
        href: 'https://smokefree.gov/',
        label: 'Smokefree.gov · US Quitline: 1-800-QUIT-NOW'
      },
      {
        href: 'https://www.nhs.uk/better-health/quit-smoking/',
        label: 'NHS Better Health — Quit Smoking (UK)'
      },
      {
        href: 'https://findahelpline.com/',
        label: 'Find Local Support in Your Country'
      }
    ],
    share: {
      title: 'Before You Light the Next One — The Real Cost of Smoking',
      text: '20 minutes of life per cigarette. 7,000+ chemicals. Check out these verified numbers & cost calculator:',
      copiedToast: 'Link copied to clipboard',
      fallbackToast: 'Copy the URL from your browser bar to share'
    }
  }
};
