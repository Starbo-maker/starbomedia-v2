import Link from 'next/link';
import type { GuideSection } from '../../components/ServiceGuide';

// Čísla: článok „Koľko stojí SEO na Slovensku 2026“ (verejné cenníky, 8/2026). Pri zmene upraviť oboje.
export const SEO_GUIDE: GuideSection[] = [
    {
        id: 'co-je-seo',
        title: 'Čo je SEO',
        intro: [
            <>SEO (search engine optimization) je optimalizácia pre vyhľadávače. Sú to úpravy webu, vďaka ktorým vás Google nájde, pochopí a ukáže ľuďom, ktorí hľadajú to, čo ponúkate. Za kliknutie z neplatených výsledkov Googlu neplatíte.</>,
            <>Nie je to jednorazové nastavenie. Tvoria ho tri časti, ktoré sa dopĺňajú: technický stav webu, obsah a odkazy z iných webov. Patrí k nim aj <Link href="/viditelnost-v-ai">viditeľnosť v odpovediach AI</Link>.</>,
        ],
    },
    {
        id: 'ako-funguje-seo',
        title: 'Ako SEO funguje',
        steps: [
            { t: 'Google web prejde', d: 'Jeho robot otvára stránky a sleduje odkazy. Problém býva s obsahom, ktorý sa načíta až v prehliadači, a so stránkami, na ktoré nič neodkazuje.' },
            { t: 'Uloží si ju', d: 'Zistí, o čom stránka je, a zaradí ju do svojho indexu. Pri duplicitách, napríklad z filtrov v e-shope, si vyberie jednu verziu. Lepšie je určiť ju sami.' },
            { t: 'Vyberie najlepšiu odpoveď', d: 'Pri hľadaní porovná stránky, ktoré na otázku odpovedajú, a zoradí ich podľa užitočnosti a dôveryhodnosti.' },
            { t: 'My meriame, čo to prinieslo', d: 'Sledujeme návštevy, dopyty a tržby z neplateného vyhľadávania, nielen pozície.' },
        ],
    },
    {
        id: 'kolko-stoji-seo',
        title: 'Koľko stojí SEO optimalizácia',
        intro: [<>U nás začína SEO na 400 € mesačne. Konečná cena závisí od veľkosti webu, konkurencie a od toho, koľko obsahu treba vytvoriť. Pre porovnanie, takto vyzerajú ceny na slovenskom trhu:</>],
        table: {
            head: ['Čo potrebujete', 'Bežná cena na Slovensku'],
            rows: [
                ['Malý web, mesačná správa', '250 – 600 €'],
                ['Stredná firma alebo e-shop, mesačná správa', '500 – 1 500 €'],
                ['Odvetvie so silnou konkurenciou, mesačná správa', '1 000 – 3 000 € a viac'],
                ['Jednorazový SEO audit', '300 – 1 500 €'],
            ],
            note: 'Zdroj: verejné cenníky slovenských agentúr a freelancerov, august 2026.',
        },
        outro: <>Čo presne za tie peniaze kupujete a ktorým ponukám sa vyhnúť, vysvetľuje článok <Link href="/kolko-stoji-seo-na-slovensku-2026">Koľko stojí SEO na Slovensku</Link>.</>,
    },
    {
        id: 'ako-vybrat-seo-firmu',
        title: 'Ako spoznáte dobrú SEO firmu',
        bullets: [
            'Nesľubuje prvé miesto v Googli. To zaručiť nevie nikto.',
            'Povie vám, čo na webe urobí a prečo, nielen koľko „optimalizuje slov“.',
            'Ukáže, z ktorých webov pre vás získala odkazy.',
            'Výsledky meria dopytmi a tržbami, nie iba tabuľkou pozícií.',
            'Prístupy do Search Console a Analytics patria vám.',
        ],
    },
    {
        id: 'kedy-sa-seo-neoplati',
        title: 'Kedy sa SEO neoplatí',
        bullets: [
            <><strong>Objednávky potrebujete hneď.</strong> Prvé merateľné zlepšenie prichádza zvyčajne po 4 – 6 mesiacoch. Rýchlejšia je <Link href="/google-reklama">Google reklama</Link>.</>,
            <><strong>Rozpočet stačí len na symbolický paušál.</strong> Za 100 € mesačne sa nedá urobiť práca, ktorá pohne výsledkom. Lepší je jednorazový audit a úpravy vlastnými silami.</>,
            <><strong>To, čo predávate, nikto nehľadá.</strong> Vtedy treba najprv vytvoriť záujem, napríklad <Link href="/facebook-reklama">reklamou na Facebooku a Instagrame</Link>.</>,
        ],
    },
];
