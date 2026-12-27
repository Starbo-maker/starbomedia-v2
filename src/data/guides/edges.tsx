import Link from 'next/link';
import type { Edge } from '../../components/ServiceEdge';

// Príklady sú zverejnené v našich článkoch a v štúdii Murat. Nové čísla sem dávať len s dôkazom a súhlasom klienta.
export const GOOGLE_EDGE: Edge = {
    title: 'Kampane vieme riadiť na zisk, nie iba na obrat',
    note: <><strong>Potrebujeme na to vaše údaje.</strong> Na zisk sa dá riadiť iba vtedy, keď nám sprístupníte nákupné ceny alebo maržu produktov. Ak ich zdieľať nechcete, kampane riadime podľa tržieb a cieľového PNO.</>,
    intro: <>Dve objednávky za 100 € nie sú rovnaké, keď na jednej zarobíte 40 € a na druhej 5 €. Google to sám nevie. Preto mu vieme okrem tržby posielať aj zisk a automatické ponuky (Smart Bidding) nastaviť podľa neho. Tejto metrike sa hovorí <Link href="/preco-roas-nestaci-poas-vam-odhali-skutocny-zisk-z-reklamy">POAS</Link>.</>,
    points: [
        { t: 'Performance Max pod kontrolou', d: 'PMax nenechávame bežať naslepo. Sledujeme, na aké výrazy sa zobrazuje, koľko míňa na vašu vlastnú značku a ktoré produkty berú rozpočet bez predaja.' },
        { t: 'Shopping triedi náš vlastný skript', d: 'Rozdelí produkty do skupín podľa toho, ako sa im v reklame darí, a určí, ktoré z nej vyradíme. Podľa skupín potom staviame kampane. Šancu tak dostane aj tovar, ktorému algoritmus sám nedáva priestor.' },
        { t: 'Produktový feed ako základ Shoppingu', d: <>V Shoppingu sa nezadávajú kľúčové slová. Google vyberá hľadania podľa názvov, kategórií a ďalších údajov vo feede, preto je jeho úprava kľúčová časť našej práce. Čo všetko sa dá zlepšiť, ukazujeme v článku o <Link href="/optimalizacia-google-merchant-center-a-shopping-feedu-2026">optimalizácii Merchant Center a Shopping feedu</Link>.</> },
        { t: 'Meranie overené voči e-shopu', d: 'Server-side meranie a Enhanced Conversions porovnávame so skutočnými objednávkami. Kým meranie nesedí, rozpočet nezvyšujeme.' },
    ],
    example: {
        label: 'Z praxe: e-shop s náradím',
        numbers: [{ n: '12 %', t: 'PNO kampane, o ktorej vypnutí klient uvažoval' }, { n: '5 – 10 %', t: 'marža tovaru, na ktorý mierila' }, { n: '25 %', t: 'skutočná marža objednávok z nej' }],
        text: <>Klient si rozdelil kampane podľa marže tovaru a táto vyzerala stratovo. Také delenie však klame: ľudia často kliknú na jeden produkt a kúpia iný. Meranie zisku celých objednávok to ukázalo a namiesto vypnutia sme rozpočet zvýšili. Ďalším príkladom je <Link href="/referencie-2/murat">Murat.sk</Link>, kde tržby e-shopu za dva roky vzrástli o 85 % pri takmer rovnakom rozpočte.</>,
    },
};

export const FACEBOOK_EDGE: Edge = {
    title: 'Veľa rôznych kreatív a čisté dáta pre Metu',
    intro: <>Komu sa reklama ukáže, z veľkej časti určuje algoritmus Mety (Andromeda) podľa toho, čo na nej je. Ručné cielenie preto samo nestačí. O výsledku rozhodujú dve veci: koľko naozaj rozdielnych reklám systém dostane a či vidí všetky nákupy.</>,
    points: [
        { t: 'Creative diversity namiesto troch veľkostí', d: <>Jeden banner v troch rozmeroch je pre Metu stále jedna reklama. Pripravujeme rôzne motívy, háčiky a formáty: statiku, karusel, Reels aj UGC video. Časť vyrábame v našom <Link href="/ai-studio">AI Studiu</Link>.</> },
        { t: 'Advantage+ s pravidlami', d: 'Automatické kampane využívame, no sledujeme, koľko míňajú na ľudí, ktorí u vás už nakúpili. Vieme ich oddeliť a dať im vlastný limit. Inak má kampaň pekný ROAS a nového zákazníka neprivedie.' },
        { t: 'Meta Pixel aj Conversion API', d: 'Nákupy posielame z prehliadača aj zo servera, so súhlasom zákazníka, a kontrolujeme, aby sa nepočítali dvakrát. Sledujeme aj kvalitu priradenia (EMQ), od ktorej závisí učenie kampaní.' },
        { t: 'Skutočný prínos, nie číslo z Ads Managera', d: 'Meta si rada pripíše aj nákup, ktorý by prišiel bez nej. Hodnotíme hlavne nákupy po kliknutí a porovnávame ich s tržbami e-shopu.' },
    ],
    example: {
        label: 'Z praxe: e-shop so zdravými snackmi',
        numbers: [{ n: '15 %', t: 'PNO pri tovare s vysokou maržou' }, { n: '5 €', t: 'cena za nákup' }, { n: '200+', t: 'objednávok pri tejto cene' }],
        text: <>Chýbali kreatívy, z ktorých by sa systém mal čo učiť. Začali sme ich vyrábať pomocou AI, statické aj video, a každý týždeň sme nasadili nové. Čísla sú pri vyhodnotení do 7 dní od kliknutia. Viac v článku <Link href="/optimalizacia-meta-ads-kampani-2026">Optimalizácia Meta Ads kampaní</Link>.</>,
    },
};

export const SEO_EDGE: Edge = {
    title: 'SEO postavené na slovách, ktoré predávajú',
    intro: <>Spravujeme aj Google Ads, takže vieme, ktoré slová prinášajú objednávky a ktoré len návštevy. Tie prvé majú v SEO prednosť. Najprv preto riešime kategórie a stránky, ktoré zarábajú, až potom blog.</>,
    points: [
        { t: 'Vidí Google to, čo vidí zákazník?', d: 'Na mnohých e-shopoch sa časť obsahu načíta až v prehliadači a vyhľadávač ju nemusí spracovať celú. Kontrolujeme, čo Google na stránke naozaj má, a s vývojármi to opravíme.' },
        { t: 'Poriadok v kategóriách a filtroch', d: 'E-shop ľahko vytvorí tisíce takmer rovnakých adries. Určíme, ktoré majú byť v Googli, a silu webu sústredíme na ne.' },
        { t: 'Obsah s vlastnými číslami', d: <>Neprepisujeme konkurenciu. Dopĺňame údaje, ktoré inde nie sú, napríklad <Link href="/kolko-stoji-google-ads-reklama-na-slovensku-2026">ceny z 23 miliónov € v našich účtoch</Link>.</> },
        { t: 'Google aj odpovede AI', d: <>Popri pozíciách sledujeme, či vás citujú ChatGPT, Gemini a Perplexity. Je to súčasť SEO aj <Link href="/viditelnost-v-ai">samostatná služba</Link>.</> },
    ],
    example: {
        label: 'Z praxe: Murat.sk, elektroinštalačný materiál',
        numbers: [{ n: '2,4×', t: 'tržby z neplateného vyhľadávania' }, { n: '200+', t: 'upravených kategórií' }, { n: '+148 %', t: 'návštev z AI asistentov medziročne' }],
        text: <>Časť obsahu vyhľadávače nevideli, dnes čítajú celé stránky. Kategóriám sme doplnili odpovede na to, čo elektrikár aj stavebník rieši pred nákupom. Tržby sú za január až august 2026 oproti rovnakému obdobiu 2024. <Link href="/referencie-2/murat">Prečítajte si celú štúdiu</Link>.</>,
    },
};
