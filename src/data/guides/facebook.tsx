import Link from 'next/link';
import type { GuideSection } from '../../components/ServiceGuide';

// Čísla: článok „Koľko stojí reklama na Facebooku a Instagrame 2026“ (vyše 20 našich SK účtov, 8/2025 – 7/2026). Pri zmene upraviť oboje.
export const FACEBOOK_GUIDE: GuideSection[] = [
    {
        id: 'co-je-facebook-reklama',
        title: 'Čo je Facebook reklama',
        intro: [
            <>Facebook reklama je platený obsah, ktorý sa ľuďom zobrazí medzi príspevkami, v Stories alebo v Reels. Spravuje sa v systéme <strong>Meta Ads</strong>, ktorý je spoločný pre Facebook aj Instagram. Preto sa jej hovorí aj Meta reklama a jednou kampaňou oslovíte ľudí na oboch sieťach.</>,
            <>Na rozdiel od Googlu tu človek nič nehľadá. Reklama ho musí zaujať sama, preto o výsledku rozhoduje najmä to, čo na nej vidí. Nie je to to isté ako <Link href="/sprava-socialnych-sieti">správa sociálnych sietí</Link>, kde ide o bežné príspevky na profile.</>,
        ],
    },
    {
        id: 'ako-funguje-reklama-na-facebooku',
        title: 'Ako funguje reklama na Facebooku a Instagrame',
        steps: [
            { t: 'Určíme cieľ', d: 'Predaj v e-shope, dopyty, návštevnosť alebo povedomie o značke. Podľa cieľa Meta vyberá, komu reklamu ukáže.' },
            { t: 'Prepojíme web cez Pixel a Conversion API', d: 'Meta sa učí z nákupov a dopytov. Pixel ich posiela z prehliadača, Conversion API zo servera, takže systém dostane úplnejšie údaje. Súhlas s cookies platí pre obe cesty.' },
            { t: 'Nasadíme rôzne kreatívy', d: 'Advantage+ kampaň z nich vyberá, čo komu ukáže. Čím odlišnejšie motívy dostane, tým viac typov ľudí osloví. E-shopom pridáme aj reklamy priamo z produktového katalógu.' },
            { t: 'Vyhodnotíme skutočný prínos', d: 'Čísla z Meta porovnáme s tržbami v e-shope. Kreatívy, ktoré sa opozerali, nahrádzame novými.' },
        ],
    },
    {
        id: 'kolko-stoji-facebook-reklama',
        title: 'Koľko stojí Facebook reklama',
        intro: [
            <>Platíte <strong>rozpočet</strong>, ktorý ide priamo Mete, a <strong>správu kampaní</strong>, u nás od 350 € mesačne. Na slovenských e-shopoch, ktoré spravujeme, stál typický klik 0,13 € a tisíc zobrazení priemerne 3,34 €.</>,
        ],
        table: {
            head: ['Kto inzeruje', 'Rozpočet pre Metu mesačne', 'Čo za to čakať'],
            rows: [
                ['Lokálna firma, služby', '300 – 500 €', 'povedomie v okolí a prvé dopyty'],
                ['Malý e-shop na začiatku', '500 – 1 000 €', 'prvé nákupy a dosť údajov na vyhodnotenie'],
                ['Stredný e-shop', '1 000 – 4 000 €', 'stabilný predaj popri Google Ads'],
            ],
            note: <>Ceny sú z vyše 20 slovenských účtov v našej správe za august 2025 až júl 2026, 0,13 € je medián. V novembri stálo tisíc zobrazení 4,77 €, v januári 2,48 €.</>,
        },
        outro: <>Ceny podľa segmentov a modelový prepočet rozpočtu 1 000 € sú v článku <Link href="/kolko-stoji-reklama-na-facebooku-instagrame-2026">Koľko stojí reklama na Facebooku a Instagrame</Link>.</>,
    },
    {
        id: 'facebook-alebo-google-reklama',
        title: 'Facebook reklama alebo Google reklama?',
        table: {
            head: ['', 'Facebook a Instagram', 'Google'],
            rows: [
                ['Kedy človeka zastihne', 'keď si prezerá siete a nič nehľadá', 'keď produkt alebo službu práve hľadá'],
                ['Čo rozhoduje', 'nápad, obrázok, video', 'zhoda s tým, čo hľadá, cena a web'],
                ['Kde je silnejšia', 'nové a vizuálne produkty, darčeky, móda', 'produkty a služby, ktoré ľudia poznajú a hľadajú'],
            ],
        },
        outro: <>Mnohým e-shopom sa nakoniec oplatí oboje. Ak ľudia váš produkt už hľadajú, začnite <Link href="/google-reklama">Google reklamou</Link> a Facebook pridajte ako druhý krok.</>,
    },
    {
        id: 'kedy-sa-facebook-reklama-neoplati',
        title: 'Kedy sa Facebook reklama neoplatí',
        bullets: [
            <><strong>Rozpočet je pod 300 € mesačne.</strong> Správa by potom stála viac než samotná reklama.</>,
            <><strong>Ľudia vašu službu potrebujú len v núdzi.</strong> Inštalatéra pri havárii nikto nevyberá na Facebooku, ale v Googli.</>,
            <><strong>Nemáte čo ukázať.</strong> Bez dobrých fotiek alebo videí systém nemá s čím pracovať. S ich prípravou vieme pomôcť.</>,
        ],
    },
];
