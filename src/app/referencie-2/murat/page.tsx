import Image from 'next/image';
import Link from 'next/link';
import styles from '../../service.module.css';

const URL = 'https://starbomedia.sk/referencie-2/murat';
const TITLE = 'Murat.sk: tržby +85 % pri takmer rovnakom rozpočte';
const DESC =
    'Prípadová štúdia Murat.sk: tržby e-shopu vzrástli za dva roky o 85 % a tržby z neplateného vyhľadávania 2,4-násobne. Rozpočet na Google Ads stúpol len o 4 %.';

export const metadata = {
    title: `${TITLE} — prípadová štúdia | Starbomedia`,
    description: DESC,
};

const vysledky = [
    { n: '+85 %', t: 'tržby e-shopu' },
    { n: '+73 %', t: 'počet objednávok' },
    { n: '2,4×', t: 'tržby z neplateného vyhľadávania' },
    { n: '+4 %', t: 'rozpočet na Google Ads' },
];

const kroky = [
    { t: 'Reklama podľa výkonu produktov', d: 'Upravili sme produktový feed. Náš vlastný skript vyhodnocuje, ako sa jednotlivým produktom v reklame darí, a podľa toho s nimi v kampaniach pracujeme.' },
    { t: 'Meranie, ktorému sa dá veriť', d: 'Meranie beží aj cez server a dáta sme vyčistili. Google Analytics dnes zachytí 96 % reálnych tržieb.' },
    { t: 'Web, ktorý Google prečíta celý', d: 'Časť obsahu vyhľadávače predtým nevideli. Dnes čítajú celé stránky. Upravili sme aj vyše 200 kategórií.' },
    { t: 'Odpovede na otázky zákazníkov', d: 'Vybraným kategóriám sme doplnili odpovede na to, čo ľudia pred nákupom naozaj riešia: aký prierez, aký istič, koľko metrov.' },
];

const jsonLd = [
    {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: TITLE,
        description: DESC,
        image: 'https://starbomedia.sk/referencie/murat-trzby-a-rozpocet.webp',
        author: { '@id': 'https://starbomedia.sk/#organization' },
        publisher: { '@id': 'https://starbomedia.sk/#organization' },
        about: { '@type': 'Organization', name: 'MURAT, s.r.o.', url: 'https://www.murat.sk/' },
        mainEntityOfPage: URL,
        inLanguage: 'sk',
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Domov', item: 'https://starbomedia.sk' },
            { '@type': 'ListItem', position: 2, name: 'Referencie', item: 'https://starbomedia.sk/referencie-2' },
            { '@type': 'ListItem', position: 3, name: 'Murat.sk' },
        ],
    },
];

export default function MuratCaseStudyPage() {
    return (
        <>
            <header className={styles.header}>
                <div className={styles.headerBackground} style={{ background: 'radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.1), transparent 70%)' }} />
                <div className={`container ${styles.headerContent}`}>
                    <p style={{ color: '#7c3aed', fontWeight: 700, marginBottom: '1rem' }}>Prípadová štúdia</p>
                    <h1 className={styles.title}>{TITLE}</h1>
                    <p className={styles.subtitle}>
                        Káble a ističe sa nekupujú na emóciu, ale po naštudovaní. S Murat.sk preto od roku 2023 pracujeme na tom,
                        aby zákazník našiel odpoveď u nich: v reklame, v Googli aj v AI asistentoch.
                    </p>
                </div>
            </header>

            <div className={`container ${styles.content}`}>
                <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', gap: '1.25rem' }}>
                    {vysledky.map((v) => (
                        <div key={v.t} className={styles.card} style={{ textAlign: 'center' }}>
                            <p style={{ fontSize: '2.4rem', fontWeight: 800, color: '#5b2c7f', lineHeight: 1.1, margin: '0 0 0.4rem' }}>{v.n}</p>
                            <p className={styles.text} style={{ margin: 0 }}>{v.t}</p>
                        </div>
                    ))}
                </section>
                <p className={styles.text} style={{ textAlign: 'center', fontSize: '0.92rem', marginTop: '1rem' }}>
                    Január až august 2026 oproti rovnakému obdobiu 2024. Zdroj: Google Analytics 4, ktorý zachytí 96 % reálnych tržieb, a Google Ads.
                </p>

                <section className={styles.section}>
                    <div className={styles.gridTwo}>
                        <div>
                            <h2 style={{ marginBottom: '1rem' }}>Čo bolo treba vyriešiť</h2>
                            <p className={styles.text}>
                                Murat.sk predáva elektroinštalačný materiál, najmä káble, elektrikárom, živnostníkom, firmám aj stavebníkom.
                                Rovnaké značky ponúkajú aj ďalšie e-shopy a veľkoobchody. Rozhoduje teda, kto zákazníka nájde skôr a lepšie mu poradí.
                            </p>
                        </div>
                        <div>
                            <h2 style={{ marginBottom: '1rem' }}>Na začiatku</h2>
                            <p className={styles.text}>
                                Rozpočet na reklamu nebol v roku 2023 rozdelený podľa toho, čo zarába, a web nevyužíval potenciál
                                vyhľadávania. Cieľom bol rast tržieb a marže a viac predaja z neplateného vyhľadávania.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 style={{ textAlign: 'center', marginBottom: '2.5rem' }}>Čo sme urobili</h2>
                    <div className={styles.gridTwo}>
                        {kroky.map((k) => (
                            <div key={k.t} className={styles.card}>
                                <h3 style={{ color: '#7c3aed', fontSize: '1.2rem', marginBottom: '0.5rem' }}>{k.t}</h3>
                                <p className={styles.text}>{k.d}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Čo to prinieslo</h2>
                    <Image
                        src="/referencie/murat-trzby-a-rozpocet.webp"
                        alt="Graf Murat.sk, január až august 2026 oproti 2024: tržby e-shopu +85 %, tržby z organického vyhľadávania 2,4-násobok, rozpočet na Google Ads +4 %"
                        width={1600}
                        height={1000}
                        sizes="(max-width: 1100px) 100vw, 1000px"
                        style={{ width: '100%', height: 'auto', maxWidth: '1000px', display: 'block', margin: '0 auto', borderRadius: '20px' }}
                    />
                    <p className={styles.text} style={{ maxWidth: '760px', margin: '2rem auto 0' }}>
                        Návštevy z AI asistentov medziročne vzrástli o 148 % a Murat už citujú ChatGPT, Gemini, Claude aj Perplexity.
                        Pozrite si, ako pracujeme s <Link href="/google-reklama" style={{ color: '#7c3aed', fontWeight: 600 }}>Google reklamou</Link>,{' '}
                        <Link href="/seo" style={{ color: '#7c3aed', fontWeight: 600 }}>SEO</Link> a{' '}
                        <Link href="/viditelnost-v-ai" style={{ color: '#7c3aed', fontWeight: 600 }}>viditeľnosťou v AI</Link>.
                    </p>
                </section>

                <div className={styles.ctaBox}>
                    <h2 className={styles.ctaTitle}>Chcete vedieť, kde má rezervy váš e-shop?</h2>
                    <Link href="/kontakt" className="btn btn-primary" style={{ padding: '1rem 3rem' }}>
                        Chcem nezáväzný audit
                    </Link>
                </div>
            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        </>
    );
}
