import Link from 'next/link';
import type { Deliverables } from '../../components/ServiceDeliverables';

// Obsah výstupov zodpovedá reálnym auditom a content plánom z roku 2026.
// Kroky a nástroje SEO Article Pipeline tu ani inde verejne neopisovať.
export const SEO_DELIVERABLES: Deliverables = {
    id: 'seo-audit-a-content-plan',
    title: 'SEO audit, content plán a články: čo dostanete',
    intro: <>Články nepíšeme naslepo. Najprv zistíme, čo web brzdí a čo ľudia hľadajú, potom navrhneme, čo urobiť ako prvé. Čo z toho potrebujete vy, si povieme po úvodnej analýze.</>,
    items: [
        {
            t: 'Technický SEO audit',
            d: 'Zoznam úloh, podľa ktorého môže váš vývojár hneď pracovať. Pri každej je dôkaz, riešenie a spôsob, ako overíme, že je hotová.',
            list: [
                'ktoré stránky Google vyradil a prečo',
                'duplicity, filtre a presmerovania',
                'rýchlosť webu a Core Web Vitals',
                'štruktúrované dáta',
                'či Google aj roboty AI vidia celý obsah',
            ],
        },
        {
            t: 'Obsahový audit',
            d: 'Prejdeme, čo už na webe máte, a povieme, čo s tým.',
            list: [
                'ktoré stránky nechať, doplniť, zlúčiť alebo zrušiť',
                'stránky, ktoré si navzájom berú to isté kľúčové slovo',
                'nové titulky, nadpisy a popisy dôležitých stránok',
                'témy, ktoré má konkurencia a vy nie',
            ],
        },
        {
            t: 'Content plán',
            d: 'Rozpis článkov na mesiace dopredu. Pri každom vidíte, prečo je v pláne a kedy ho zverejniť.',
            list: [
                'kľúčové slová s mesačnou hľadanosťou',
                'sezóna, teda kedy ľudia tému hľadajú najviac',
                'čo chce človek pri tom hľadaní vyriešiť',
                'či Google ukazuje odpoveď AI a koho v nej cituje',
                'kategória, na ktorú článok privedie zákazníka',
                'osnova a otázky, na ktoré má odpovedať',
            ],
        },
        {
            t: 'Články z vlastnej pipeline',
            d: 'Vyvinuli sme si vlastný nástroj SEO Article Pipeline. Každý článok v ňom prejde 16 krokmi a písanie je len jeden z nich.',
            list: [
                'fakty overené vo viacerých zdrojoch',
                'tabuľky, obrázky a diagramy',
                'otázky a odpovede, titulok, popis a odkazy na vaše kategórie',
                'hotový kód, ktorý stačí vložiť do e-shopu',
                'príspevky na sociálne siete a text do e-mailu',
            ],
            after: <>Vy dodáte skúsenosti, ktoré AI nemá. Viac o <Link href="/ai-studio/seo-clanky">tvorbe SEO článkov</Link>.</>,
        },
    ],
};

export const SEO_GEO: Deliverables = {
    id: 'geo',
    compact: true,
    title: 'GEO: aby vás citovala aj AI',
    intro: <>Na výber produktu či dodávateľa sa ľudia pýtajú aj ChatGPT, Gemini, Perplexity a AI priamo v Googli. GEO (generative engine optimization) sú úpravy, vďaka ktorým vás tieto nástroje ľahšie nájdu a citujú. Nenahrádza SEO, stavia na ňom.</>,
    items: [
        { t: 'Odpoveď hneď pod nadpisom', d: 'Prvé dve vety dajú priamu odpoveď, vysvetlenie nasleduje až potom. AI skladá odpoveď z krátkych úsekov, nie z celej stránky.' },
        { t: 'Otázky, ktoré ľudia naozaj majú', d: 'Otázky a odpovede staviame na hľadanosti a na tom, čo sa ľudia pýtajú AI. Nevymýšľame ich od stola.' },
        { t: 'Čísla, zdroje a autor', d: 'Tvrdenie s údajom a zdrojom sa cituje ľahšie ako všeobecná fráza. Dopĺňame aj to, kto text napísal a prečo tomu rozumie.' },
        { t: 'Web, ktorý AI prečíta', d: 'Kontrolujeme, či robotov AI neblokujete a či sa obsah nezobrazí až po spustení skriptov v prehliadači.' },
        { t: 'Štruktúrované dáta', d: 'Pomáhajú strojom pochopiť, čo je produkt, cena alebo firma. Berieme ich ako základ, nie ako zázrak.' },
        { t: 'Meranie citácií', d: 'Pýtame sa AI na to, čo vaši zákazníci, a sledujeme, či spomína vás alebo konkurenciu. K tomu pridáme kliky z AI v Googli.' },
    ],
    outro: <>Na weby našich klientov prichádza cez odpovede AI v Googli približne každý desiaty klik z Googlu (<Link href="/navstevnost-z-ai">celé dáta</Link>). Záruku, že vás ChatGPT odporučí, vám nedáme. Nedá ju nikto. Ani súbor llms.txt vám nepredáme ako riešenie, <Link href="/geo-vs-seo">Google ho ignoruje</Link>. Ak chcete začať meraním, pozrite si službu <Link href="/viditelnost-v-ai">Viditeľnosť v AI</Link>.</>,
};
