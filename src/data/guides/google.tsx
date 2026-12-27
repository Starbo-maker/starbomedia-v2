import Link from 'next/link';
import type { GuideSection } from '../../components/ServiceGuide';

// Čísla: článok „Koľko stojí Google Ads na Slovensku 2026“ (agregát našich účtov a verejné odhady). Pri zmene upraviť oboje.
export const GOOGLE_GUIDE: GuideSection[] = [
    {
        id: 'co-je-google-reklama',
        title: 'Čo je Google reklama',
        intro: [
            <>Google reklama je platený priestor v Googli a jeho službách. Spravuje sa v systéme <strong>Google Ads</strong> (kedysi AdWords). Vaša firma sa vďaka nej ukáže vo vyhľadávaní, v produktových výsledkoch s cenou, na YouTube, v Gmaile, v Mapách alebo na partnerských weboch.</>,
            <>Od iných reklám sa líši hlavne načasovaním. Vo vyhľadávaní oslovíte človeka presne vtedy, keď váš produkt alebo službu sám hľadá. Reklama je vždy označená a na bežné, neplatené výsledky nemá vplyv. Tie rieši <Link href="/seo">SEO</Link>.</>,
        ],
    },
    {
        id: 'ako-funguje-google-reklama',
        title: 'Ako Google reklama funguje',
        steps: [
            { t: 'Vyberieme typ kampane', d: 'Search zachytí ľudí, ktorí píšu konkrétny dopyt. Shopping ukáže produkt s fotkou a cenou. Performance Max spojí vyhľadávanie, Shopping, YouTube, Gmail a ďalšie plochy do jednej kampane.' },
            { t: 'Prebehne aukcia', d: 'Pri každom hľadaní Google rozhodne, ktoré reklamy zobrazí. Nerozhoduje len ponúknutá suma, ale aj to, ako dobre reklama a stránka odpovedajú na hľadanie.' },
            { t: 'Ponuky riadi Smart Bidding', d: 'Google pri každej aukcii sám upraví cenu podľa cieľa, ktorý mu dáme: PNO, cena za dopyt alebo zisk. Preto záleží na tom, aké údaje dostáva. Vo vyhľadávaní platíte za kliknutie, nie za zobrazenie.' },
            { t: 'Rozpočet presúvame za výsledkom', d: 'Porovnáme kampane a skupiny produktov podľa PNO, a ak poznáme vaše marže, aj podľa zisku. Vylúčime výrazy, ktoré len míňajú, a pridáme tam, kde sa to vracia.' },
        ],
    },
    {
        id: 'kolko-stoji-google-reklama',
        title: 'Koľko stojí Google reklama',
        intro: [
            <>Platíte dve veci: <strong>rozpočet</strong>, ktorý ide priamo Googlu, a <strong>správu kampaní</strong>. Tá u nás začína na 350 € mesačne. V účtoch, ktoré spravujeme, stojí klik priemerne 0,19 €. Priemer však ťahajú nadol e-shopy s produktovými reklamami, v službách býva klik drahší.</>,
        ],
        table: {
            head: ['Kto inzeruje', 'Rozpočet pre Google mesačne', 'Obvyklá cena za klik'],
            rows: [
                ['Lokálna služba', '300 – 600 €', '0,30 – 0,90 €'],
                ['Menší slovenský e-shop', '600 – 1 500 €', '0,10 – 0,40 € v produktových reklamách, 0,30 – 1,20 € vo vyhľadávaní'],
                ['E-shop na viacerých trhoch', '1 500 – 5 000 € a viac', 'podľa krajiny'],
            ],
            note: <>Rozpočty sú naše odporúčania, priemerná cena za klik je z našich účtov (január až apríl 2026), rozpätia v tabuľke sú verejné odhady pre slovenský trh. Najdrahší je november, o 34 % nad priemerom roka.</>,
        },
        outro: <>Ceny podľa odvetví, výpočet rozpočtu z marže a skryté náklady nájdete v článku <Link href="/kolko-stoji-google-ads-reklama-na-slovensku-2026">Koľko stojí Google Ads na Slovensku</Link>.</>,
    },
    {
        id: 'kedy-sa-google-reklama-neoplati',
        title: 'Kedy sa Google reklama neoplatí',
        bullets: [
            <><strong>Váš produkt zatiaľ nikto nehľadá.</strong> Pri úplne novej kategórii treba dopyt najprv vytvoriť, tu lepšie poslúži <Link href="/facebook-reklama">reklama na Facebooku a Instagrame</Link>.</>,
            <><strong>Marža nepokryje cenu za objednávku.</strong> Vieme to spočítať ešte pred spustením.</>,
            <><strong>Web nedokáže predať.</strong> Reklama slabý web nezachráni, len drahšie ukáže jeho chyby.</>,
        ],
        outro: 'V takom prípade vám to povieme rovno a odporučíme, čo urobiť skôr.',
    },
    {
        id: 'ako-vybrat-google-ads-agenturu',
        title: 'Ako vybrať Google Ads agentúru',
        bullets: [
            'Reklamný účet patrí vám a ostane vám aj po skončení spolupráce.',
            'Pred spustením sa pýta na maržu, nielen na rozpočet.',
            'Výsledky porovnáva s tržbami v e-shope, nie iba s číslami v Google Ads.',
            'Ukáže vám, na aké výrazy sa zobrazuje Performance Max a koľko z rozpočtu ide na vašu značku.',
            'Vie vysvetliť, čo na účte za posledný mesiac urobila.',
        ],
        outro: <>Celý zoznam otázok na prvé stretnutie je v článku <Link href="/ako-vybrat-ppc-agenturu-checklist-2026">Ako vybrať PPC agentúru</Link>. Ak už kampane máte, začnite <Link href="/google-ads-audit">auditom Google Ads</Link>.</>,
    },
];
