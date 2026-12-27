import Link from 'next/link';
import { Bot, MessageSquareQuote, Search, Sparkles } from 'lucide-react';
import styles from '../service.module.css';
import ServiceTrust from '../../components/ServiceTrust';

const URL = 'https://starbomedia.sk/viditelnost-v-ai';
const DESC =
    'Zistite, či vás odporúča ChatGPT, Gemini, Perplexity a AI v Googli. Meranie viditeľnosti v AI, porovnanie s konkurenciou a konkrétne úpravy webu.';

export const metadata = {
    title: 'Viditeľnosť v AI (GEO) — ChatGPT, Gemini, Google AI | Starbomedia',
    description: DESC,
};

const ziskate = [
    { t: 'Kde ste dnes', d: 'Uvidíte, pri ktorých otázkach zákazníkov vás AI cituje a pri ktorých vás vynechá.' },
    { t: 'Koho cituje namiesto vás', d: 'Ukážeme vám weby, z ktorých AI berie odpovede vo vašej oblasti, a čím sa líšia od vášho.' },
    { t: 'Čo upraviť', d: 'Dostanete konkrétny zoznam: ktoré stránky doplniť, čo na webe chýba a čo robotom AI bráni web čítať.' },
    { t: 'Či to pomáha', d: 'Meranie opakujeme, aby bolo vidieť posun. K nemu pridáme kliky z AI v Googli a návštevy z AI nástrojov.' },
];

const faq = [
    {
        q: 'Viete zaručiť, že ma ChatGPT odporučí?',
        a: 'Nie a nikto to zaručiť nevie. Odpovede AI sa menia aj zo dňa na deň. Vieme zvýšiť šancu: dať webu jasné odpovede na otázky zákazníkov, odstrániť technické prekážky a merať, čo sa zmenilo.',
    },
    {
        q: 'Je to náhrada za SEO?',
        a: 'Nie. Google odporúča pre svoje AI funkcie rovnaké zásady ako pre bežné vyhľadávanie. Bez dostupného webu a dobrého obsahu nemá AI čo citovať. Viditeľnosť v AI preto berieme ako rozšírenie SEO.',
    },
    {
        q: 'Koľko to stojí?',
        a: 'Ak pre vás robíme SEO, viditeľnosť v AI je jeho súčasťou. Samostatné meranie a návrh úprav naceníme podľa počtu trhov a veľkosti webu.',
    },
    {
        q: 'Chodia z AI vôbec zákazníci?',
        a: 'Áno, najviac cez AI v samotnom Googli. V novembri 2026 prišlo cez AI Overviews a AI Mode 10,5 % klikov z Googlu na 50 webov našich klientov. Z ChatGPT a podobných nástrojov je to zatiaľ podstatne menej.',
    },
];

const jsonLd = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Viditeľnosť v AI (GEO)',
        serviceType: 'Generative engine optimization',
        description: DESC,
        provider: { '@id': 'https://starbomedia.sk/#organization' },
        areaServed: 'SK',
        url: URL,
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Domov', item: 'https://starbomedia.sk' },
            { '@type': 'ListItem', position: 2, name: 'Služby', item: 'https://starbomedia.sk/reklama-na-internete' },
            { '@type': 'ListItem', position: 3, name: 'Viditeľnosť v AI' },
        ],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    },
];

export default function AiVisibilityPage() {
    return (
        <>
            <header className={styles.header}>
                <div className={styles.headerBackground} style={{ background: 'radial-gradient(circle at 30% 20%, rgba(124, 58, 237, 0.14), transparent 60%)' }} />
                <div className={`container ${styles.headerGrid}`}>
                    <div className={styles.headerContent}>
                        <h1 className={styles.title}>Viditeľnosť v AI: odporúča vás ChatGPT?</h1>
                        <p className={styles.subtitle}>
                            Ľudia sa na výber produktu či dodávateľa čoraz častejšie pýtajú AI. Zistíme, či vás v odpovediach
                            spomína, koho odporúča namiesto vás a čo s tým urobiť.
                        </p>
                        <div style={{ marginTop: '2rem' }}>
                            <Link href="/kontakt" className="btn btn-primary" style={{ background: '#7c3aed', boxShadow: '0 4px 14px 0 rgba(139, 92, 246, 0.4)' }}>
                                Chcem vedieť, ako som na tom
                            </Link>
                        </div>
                    </div>

                    <div className={styles.heroVisual}>
                        <div className={styles.shapeContainer}>
                            <div className={styles.blob} style={{ background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.16), rgba(249, 115, 22, 0.14))' }} />
                            <div className={`${styles.floatingIcon} ${styles.fi1}`}><Bot size={28} color="#7c3aed" /></div>
                            <div className={`${styles.floatingIcon} ${styles.fi2}`}><MessageSquareQuote size={32} color="#f97316" /></div>
                            <div className={`${styles.floatingIcon} ${styles.fi3}`}><Sparkles size={24} color="#7c3aed" /></div>
                        </div>
                    </div>
                </div>
            </header>

            <div className={`container ${styles.content}`}>
                <section className={styles.section} style={{ padding: '2rem 0' }}>
                    <div className={styles.grid} style={{ gap: '3rem', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ marginBottom: '1.25rem' }}>Každý desiaty klik z Googlu ide cez AI</h2>
                            <p className={styles.text} style={{ marginBottom: '1rem' }}>
                                Zmerali sme to na 50 weboch našich klientov. V novembri 2026 prišlo cez AI Overviews a AI Mode
                                10,5 % klikov z Googlu. Na typickom webe to bolo 16,1 %.
                            </p>
                            <p className={styles.text}>
                                Celé dáta aj metodiku nájdete v článku{' '}
                                <Link href="/navstevnost-z-ai" style={{ color: '#7c3aed', fontWeight: 600 }}>Návštevnosť z AI</Link>.
                            </p>
                        </div>
                        <div className={styles.card} style={{ background: '#f5f3ff', borderColor: '#ddd6fe' }}>
                            <h3 style={{ marginBottom: '0.75rem' }}>Začali sme u seba</h3>
                            <p className={styles.text}>
                                V júli 2026 tvorila Starbomedia 0,64 % citácií v odpovediach AI na 12 otázok o našich službách.
                                Doplnili sme stránky, ktoré na tieto otázky priamo odpovedajú. O päť týždňov neskôr to bolo 4,67 %.
                                Dnes takto každý mesiac meriame vlastný web aj weby klientov.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 style={{ textAlign: 'center', marginBottom: '2.5rem' }}>Čo získate</h2>
                    <div className={styles.gridTwo}>
                        {ziskate.map((z) => (
                            <div key={z.t} className={styles.card}>
                                <h3 style={{ color: '#7c3aed', fontSize: '1.2rem', marginBottom: '0.5rem' }}>{z.t}</h3>
                                <p className={styles.text}>{z.d}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className={styles.section}>
                    <div className={styles.grid} style={{ gap: '1.5rem' }}>
                        <div className={styles.card}>
                            <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Pre koho má zmysel</h2>
                            <p className={styles.text}>
                                Pre e-shopy a firmy, ktorých zákazníci si pred nákupom zisťujú informácie, porovnávajú alebo hľadajú
                                dodávateľa. A pre weby, ktorým rastú zobrazenia v Googli, ale kliky nie.
                            </p>
                        </div>
                        <div className={styles.card}>
                            <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Kedy začať inde</h2>
                            <p className={styles.text}>
                                Ak web nemá základné <Link href="/seo" style={{ color: '#7c3aed', fontWeight: 600 }}>SEO</Link> alebo
                                potrebujete objednávky hneď, viac vám dnes dá{' '}
                                <Link href="/google-reklama" style={{ color: '#7c3aed', fontWeight: 600 }}>Google reklama</Link>.
                                Povieme vám to na rovinu.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.section} style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h2 style={{ marginBottom: '2rem' }}>Časté otázky</h2>
                    {faq.map((f) => (
                        <details key={f.q} className={styles.faqItem}>
                            <summary className={styles.faqQuestion}>{f.q}</summary>
                            <div className={styles.faqAnswer}>{f.a}</div>
                        </details>
                    ))}
                    <p className={styles.text} style={{ marginTop: '1.5rem' }}>
                        <Search size={16} aria-hidden="true" style={{ verticalAlign: '-2px', marginRight: '0.4rem' }} />
                        Chcete sa najprv zorientovať? Prečítajte si{' '}
                        <Link href="/rezim-ai-google" style={{ color: '#7c3aed', fontWeight: 600 }}>čo je režim AI v Googli</Link> alebo{' '}
                        <Link href="/geo-vs-seo" style={{ color: '#7c3aed', fontWeight: 600 }}>čím sa GEO líši od SEO</Link>.
                    </p>
                </section>

                <ServiceTrust priceFor="/viditelnost-v-ai" />

                <div className={styles.ctaBox}>
                    <h2 className={styles.ctaTitle}>Pozrime sa, čo o vás hovorí AI</h2>
                    <Link href="/kontakt" className="btn btn-primary" style={{ background: '#7c3aed', border: 'none', padding: '1rem 3rem' }}>
                        Chcem vedieť, ako som na tom
                    </Link>
                </div>
            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        </>
    );
}
