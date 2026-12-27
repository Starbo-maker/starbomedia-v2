// Orientačné ceny. Jediný zdroj pre /cennik aj pre blok s cenou na stránkach služieb.
export type Price = { sluzba: string; cena: string; detail: string; href: string };

export const PRICES: Price[] = [
    { sluzba: 'Google Ads — správa kampaní', cena: 'od 350 € / mes.', detail: 'Search, PMax, Shopping, remarketing. Finálna výška závisí od časovej náročnosti, množstva meetingov a komunikácie a veľkosti projektu.', href: '/google-reklama' },
    { sluzba: 'Meta Ads (Facebook + Instagram)', cena: 'od 350 € / mes.', detail: 'Kampane, kreatívny testing, Advantage+, CAPI meranie.', href: '/facebook-reklama' },
    { sluzba: 'Google Ads + Meta Ads spolu', cena: 'od 600 € / mes.', detail: 'Najčastejšia kombinácia pre e-shopy — jeden tím, spoločná atribúcia a rozpočtová stratégia.', href: '/reklama-na-internete' },
    { sluzba: 'SEO', cena: 'od 400 € / mes.', detail: 'Technické SEO, obsah, interné prelinkovanie, GEO (viditeľnosť v AI odpovediach).', href: '/seo' },
    { sluzba: 'Heureka a cenové porovnávače', cena: 'od 150 € / mes.', detail: 'Doplnok k správe kampaní — feedy, bidding, dostupnosť produktov.', href: '/cenove-porovnavace' },
    { sluzba: 'Správa sociálnych sietí', cena: 'od 250 € / mes.', detail: 'Závisí najmä od počtu dohodnutých príspevkov, videí a natáčacích dní.', href: '/sprava-socialnych-sieti' },
    { sluzba: 'Nastavenie merania konverzií', cena: 'od 400 € jednorazovo', detail: 'GA4, server-side tagging, Enhanced Conversions — základ, bez ktorého sa neoptimalizuje.', href: '/analyza-webu' },
    { sluzba: 'Google Ads audit (74 bodov)', cena: 'od 250 €', detail: 'Podľa veľkosti účtu. Nájde hlavné nedostatky s dopadom na peniaze — pri následnej spolupráci ho odpočítame z prvej faktúry.', href: '/google-ads-audit' },
];
