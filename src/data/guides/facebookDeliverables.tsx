import Link from 'next/link';
import type { Deliverables } from '../../components/ServiceDeliverables';

// Obsah zodpovedá našim auditom Meta účtov a kreatívnym maticiam z roku 2026.
export const FACEBOOK_DELIVERABLES: Deliverables = {
    id: 'audit-a-kreativny-plan',
    title: 'Audit, kreatívny plán a reklamy: čo dostanete',
    intro: <>Nezačíname ďalším bannerom. Najprv zistíme, kam dnes ide rozpočet a čo ľudí od nákupu odrádza, až potom vyrábame reklamy. Čo z toho potrebujete vy, si povieme po úvodnom audite.</>,
    items: [
        {
            t: 'Audit reklamného účtu',
            d: 'Ukážeme vám, čo funguje, čo míňa peniaze zbytočne a čo opraviť ako prvé.',
            list: [
                'či sa každý nákup zapíše raz a so správnou hodnotou',
                'aký je rozdiel medzi číslami Mety a tržbami e-shopu',
                'koľko rozpočtu ide na ľudí, ktorí u vás už nakúpili',
                'či máte naozaj rôzne kreatívy, alebo len rôzne veľkosti',
                'či cena a ponuka v reklame sedia s webom',
            ],
        },
        {
            t: 'Kreatívny plán',
            d: 'Prehľad nápadov pre vaše produkty, aby bolo jasné, čo sa vyrobí, prečo a v akom poradí.',
            list: [
                'dôvody, prečo si ľudia produkt kúpia, a obavy, ktoré ich brzdia',
                'rôzne uhly pohľadu pre každý dôležitý produkt',
                'úvodné vety a prvé sekundy videa',
                'scenáre a zadanie pre grafiku či natáčanie',
                'čo sa v reklame tvrdiť nesmie, napríklad pri doplnkoch stravy',
            ],
        },
        {
            t: 'Hotové kreatívy',
            d: 'Vieme ich vyrobiť celé alebo pracovať s tým, čo už máte. Počet závisí od dohody.',
            list: [
                'bannery a karusely',
                'Reels, produktové a UGC videá',
                'reklamy priamo z produktového katalógu',
                'verzie na výšku, na štvorec aj do feedu',
                'texty a jazykové verzie pre ďalšie krajiny',
            ],
            after: <>Ukážky nájdete v našom <Link href="/ai-studio">AI Studiu</Link>.</>,
        },
        {
            t: 'Mesačné vyhodnotenie',
            d: 'Report, z ktorého pochopíte, čo sa za vaše peniaze stalo a čo bude ďalej.',
            list: [
                'náklady a nákupy v porovnaní s tržbami e-shopu',
                'ktoré kreatívy predávali a ktoré sa opozerali',
                'čo sme zmenili a prečo',
                'čo budeme testovať ďalší mesiac',
            ],
        },
    ],
};
