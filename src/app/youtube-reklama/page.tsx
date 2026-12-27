import Link from 'next/link';
import { Youtube, Play, MonitorPlay, Tv, Eye, Video as VideoIcon } from 'lucide-react';
import styles from '../service.module.css';
import ServiceTrust from '../../components/ServiceTrust';

export const metadata = {
    title: 'YouTube reklama – správa kampaní na YouTube | Starbomedia',
    description: 'Správa YouTube reklamy: stratégia, formáty, publiká aj vyhodnotenie. Preskočiteľné videá, bumper, Shorts a kampane Demand Gen pre firmy a e-shopy.',
};

export default function YoutubeAdsPage() {
    return (
        <>
            <header className={styles.header}>
                <div className={styles.headerBackground} style={{ background: 'radial-gradient(circle at 70% 20%, rgba(220, 38, 38, 0.1), transparent 60%)' }} />
                <div className={`container ${styles.headerGrid}`}>
                    <div className={styles.headerContent}>
                        <span style={{ color: '#dc2626', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem', display: 'block' }}>
                            Video marketing
                        </span>
                        <h1 className={styles.title}>YouTube reklama: buďte tam, kde sú oči všetkých</h1>
                        <p className={styles.subtitle}>
                            Zasiahnite svojich zákazníkov pútavým videom v momente, keď relaxujú alebo sa vzdelávajú.
                        </p>
                        <div style={{ marginTop: '2rem' }}>
                            <Link href="/kontakt" className="btn btn-primary" style={{ background: '#dc2626', boxShadow: '0 4px 14px 0 rgba(220, 38, 38, 0.4)' }}>
                                Chcem video kampaň
                            </Link>
                        </div>
                    </div>

                    <div className={styles.heroVisual}>
                        <div className={styles.shapeContainer}>
                            <div className={styles.blob} style={{ background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.15), rgba(249, 115, 22, 0.15))' }} />

                            <div className={`${styles.floatingIcon} ${styles.fi1}`}>
                                <Youtube size={28} color="#ef4444" />
                            </div>
                            <div className={`${styles.floatingIcon} ${styles.fi2}`}>
                                <Play size={32} color="#000" fill="#000" />
                            </div>
                            <div className={`${styles.floatingIcon} ${styles.fi3}`}>
                                <MonitorPlay size={24} color="#ef4444" />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Rest of Content */}
            <div className={`container ${styles.content}`}>

                <section className={styles.grid}>
                    <div>
                        <h2>Prečo YouTube reklama?</h2>
                        <p className={styles.text}>
                            Vo videu ukážete produkt v akcii, vysvetlíte, na čo je dobrý, a dáte značke tvár.
                            Na rozdiel od televízie si vyberiete, komu sa reklama zobrazí, a vidíte, čo priniesla.
                        </p>
                        <div className={styles.featureList}>
                            <div className={styles.featureItem}>
                                <Eye size={24} className={styles.featureIcon} style={{ color: '#dc2626' }} />
                                Pri platbe za zhliadnutie neplatíte za diváka, ktorý reklamu hneď preskočí
                            </div>
                            <div className={styles.featureItem}>
                                <Tv size={24} className={styles.featureIcon} style={{ color: '#dc2626' }} />
                                Zásah na TV obrazovkách, mobiloch aj PC
                            </div>
                            <div className={styles.featureItem}>
                                <VideoIcon size={24} className={styles.featureIcon} style={{ color: '#dc2626' }} />
                                Ideálne pre demonštráciu produktov
                            </div>
                        </div>
                    </div>

                    <div className={styles.card} style={{ background: '#fef2f2', borderColor: '#fca5a5' }}>
                        <h3 className={styles.cardTitle}>Formáty reklamy</h3>

                        <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ background: 'white', padding: '0.8rem', borderRadius: '10px' }}>
                                    <Play size={20} color="#ef4444" fill="#ef4444" />
                                </div>
                                <div>
                                    <strong>Preskočiteľné video (in-stream)</strong>
                                    <p style={{ fontSize: '0.9rem', color: '#4b5563' }}>Reklama pred videom, počas neho alebo po ňom. Pri platbe za zhliadnutie platíte, keď divák pozrie 30 sekúnd (kratšie video celé) alebo na reklamu klikne.</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ background: 'white', padding: '0.8rem', borderRadius: '10px' }}>
                                    <MonitorPlay size={20} color="#ef4444" />
                                </div>
                                <div>
                                    <strong>Bumper Ads (6 sekúnd)</strong>
                                    <p style={{ fontSize: '0.9rem', color: '#4b5563' }}>Krátke spoty do 6 sekúnd, ktoré sa nedajú preskočiť. Hodia sa na jednu jednoduchú myšlienku.</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ background: 'white', padding: '0.8rem', borderRadius: '10px' }}>
                                    <Youtube size={20} color="#ef4444" />
                                </div>
                                <div>
                                    <strong>Reklama v odporúčaných videách (in-feed)</strong>
                                    <p style={{ fontSize: '0.9rem', color: '#4b5563' }}>Náhľad videa vo vyhľadávaní na YouTube, pri súvisiacich videách a na úvodnej stránke v mobile. Divák sa sám rozhodne, či si ho pustí.</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <div style={{ background: 'white', padding: '0.8rem', borderRadius: '10px' }}>
                                    <VideoIcon size={20} color="#ef4444" />
                                </div>
                                <div>
                                    <strong>YouTube Shorts</strong>
                                    <p style={{ fontSize: '0.9rem', color: '#4b5563' }}>Zvislé videá medzi krátkymi videami v Shorts. Fungujú pri nich iné zábery než v klasickom spote.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Strategy */}
                <section className={styles.section} style={{ textAlign: 'center', marginTop: 'var(--space-6)' }}>
                    <h2 style={{ marginBottom: '3rem' }}>Video reklama v nákupnom lieviku (See-Think-Do)</h2>
                    <div className={styles.cardGrid}>
                        <div className={styles.card}>
                            <h3 style={{ color: '#dc2626', fontSize: '1.8rem', marginBottom: '0.5rem' }}>See</h3>
                            <p className={styles.text}>
                                <strong>Budovanie povedomia.</strong> Zasiahne široké publikum. Cieľom je, aby si ľudia zapamätali vašu značku. Využívame Bumper Ads.
                            </p>
                        </div>
                        <div className={styles.card}>
                            <h3 style={{ color: '#dc2626', fontSize: '1.8rem', marginBottom: '0.5rem' }}>Think</h3>
                            <p className={styles.text}>
                                <strong>Zvažovanie.</strong> Cielime na ľudí, ktorí hľadajú recenzie alebo riešenie problému. Dlhšie In-Stream videá vysvetľujúce produkt.
                            </p>
                        </div>
                        <div className={styles.card}>
                            <h3 style={{ color: '#dc2626', fontSize: '1.8rem', marginBottom: '0.5rem' }}>Do</h3>
                            <p className={styles.text}>
                                <strong>Konverzia.</strong> Remarketing. Ukážeme video ľuďom, ktorí boli na webe a pripomenieme im nedokončený nákup.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 style={{ textAlign: 'center', marginBottom: '2.5rem' }}>Čo pre vás urobíme</h2>
                    <div className={styles.cardGrid}>
                        <div className={styles.card}>
                            <h3 style={{ color: '#dc2626', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Cieľ a rozpočet</h3>
                            <p className={styles.text}>Povieme si, či má video predávať, alebo dostať značku do povedomia. Podľa toho vyberieme formát a spôsob platby.</p>
                        </div>
                        <div className={styles.card}>
                            <h3 style={{ color: '#dc2626', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Scenár a formáty</h3>
                            <p className={styles.text}>Poradíme, čo povedať v prvých sekundách, a video pripravíme na šírku aj na výšku.</p>
                        </div>
                        <div className={styles.card}>
                            <h3 style={{ color: '#dc2626', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Publiká</h3>
                            <p className={styles.text}>Nastavíme, komu sa reklama zobrazí: ľuďom podľa záujmov a hľadania aj tým, ktorí už boli na vašom webe.</p>
                        </div>
                        <div className={styles.card}>
                            <h3 style={{ color: '#dc2626', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Spustenie a úpravy</h3>
                            <p className={styles.text}>Sledujeme, ktoré video a publikum funguje, a rozpočet presúvame k nim.</p>
                        </div>
                        <div className={styles.card}>
                            <h3 style={{ color: '#dc2626', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Prepojenie s ostatnými kampaňami</h3>
                            <p className={styles.text}>YouTube vyhodnocujeme spolu s vyhľadávaním a Shoppingom, lebo zákazník medzi nimi prechádza.</p>
                        </div>
                        <div className={styles.card}>
                            <h3 style={{ color: '#dc2626', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Report</h3>
                            <p className={styles.text}>Každý mesiac dostanete zrozumiteľný prehľad: čo sa minulo, čo to prinieslo a čo urobíme ďalej.</p>
                        </div>
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 style={{ textAlign: 'center', marginBottom: '2.5rem' }}>Kedy sa YouTube reklama oplatí a kedy nie</h2>
                    <div className={styles.cardGrid}>
                        <div className={styles.card}>
                            <h3 style={{ color: '#dc2626', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Oplatí sa</h3>
                            <p className={styles.text}>Produkt treba ukázať alebo vysvetliť, máte aspoň jedno dobré video a kampane vo vyhľadávaní vám už bežia.</p>
                        </div>
                        <div className={styles.card}>
                            <h3 style={{ color: '#dc2626', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Radšej počkajte</h3>
                            <p className={styles.text}>Meranie objednávok nefunguje, nemáte žiadne video alebo celý rozpočet potrebujete na ľudí, ktorí už váš produkt hľadajú.</p>
                        </div>
                        <div className={styles.card}>
                            <h3 style={{ color: '#dc2626', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Čo odporúčame najprv</h3>
                            <p className={styles.text}>Ak s reklamou len začínate, prvý krok býva <Link href="/google-reklama">Google reklama vo vyhľadávaní a Shoppingu</Link>. Video pridáme, keď má na čo nadviazať.</p>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className={styles.section} style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h2 style={{ marginBottom: '2rem' }}>Časté otázky</h2>

                    <details className={styles.faqItem}>
                        <summary className={styles.faqQuestion}>Koľko stojí YouTube reklama?</summary>
                        <div className={styles.faqAnswer}>
                            Platíte dve veci: rozpočet, ktorý ide priamo Googlu, a našu prácu. Obe závisia od cieľa, počtu videí a trhov, preto ich dohodneme vopred podľa rozsahu. Orientačné ceny ostatných služieb nájdete v <Link href="/cennik">cenníku</Link>.
                        </div>
                    </details>

                    <details className={styles.faqItem}>
                        <summary className={styles.faqQuestion}>Kedy za reklamu platím?</summary>
                        <div className={styles.faqAnswer}>
                            Závisí to od formátu a spôsobu platby. Pri preskočiteľnom videu s platbou za zhliadnutie platíte, keď divák pozrie 30 sekúnd, celé kratšie video alebo na reklamu klikne. Pri Shorts sa zhliadnutie počíta po 10 sekundách. Iné kampane sa platia za zobrazenia.
                        </div>
                    </details>

                    <details className={styles.faqItem}>
                        <summary className={styles.faqQuestion}>Nemám video, viete ho vyrobiť?</summary>
                        <div className={styles.faqAnswer}>
                            Áno. Spolupracujeme s tvorcami, ktorí spot natočia a zostrihajú. Krátke video vieme pripraviť aj z produktových fotiek pomocou AI, pozrite si <Link href="/ai-studio/product-to-video">video z produktovej fotky</Link>.
                        </div>
                    </details>

                    <details className={styles.faqItem}>
                        <summary className={styles.faqQuestion}>Dá sa cez YouTube priamo predávať?</summary>
                        <div className={styles.faqAnswer}>
                            Áno. Na predaj slúžia kampane Demand Gen, ktoré v roku 2025 nahradili Video Action Campaigns. Zobrazujú sa na YouTube vrátane Shorts, v Discoveri a Gmaile a dajú sa k nim pripojiť produkty z Merchant Centra.
                        </div>
                    </details>

                    <details className={styles.faqItem}>
                        <summary className={styles.faqQuestion}>Ako zistím, či reklama funguje?</summary>
                        <div className={styles.faqAnswer}>
                            Pred spustením si povieme, čo má priniesť. Pri budovaní značky sledujeme zásah, dopozeranie a hľadanie značky, pri predaji objednávky a ich hodnotu. Priamy predaj z videa býva nižší než z vyhľadávania, preto ho nehodnotíme rovnakým metrom.
                        </div>
                    </details>
                </section>

                <ServiceTrust priceFor="/youtube-reklama" />

                <div className={styles.ctaBox}>
                    <h2 className={styles.ctaTitle}>Ukážte sa svetu</h2>
                    <Link href="/kontakt" className="btn btn-primary" style={{ background: '#dc2626', border: 'none', padding: '1rem 3rem' }}>
                        Chcem video kampaň
                    </Link>
                </div>

            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "[{\"@context\": \"https://schema.org\", \"@type\": \"Service\", \"name\": \"YouTube reklama — videokampane\", \"serviceType\": \"YouTube advertising\", \"description\": \"Správa YouTube reklamy: stratégia, formáty, publiká aj vyhodnotenie. Preskočiteľné videá, bumper, Shorts a kampane Demand Gen pre firmy a e-shopy.\", \"provider\": {\"@id\": \"https://starbomedia.sk/#organization\"}, \"areaServed\": \"SK\", \"url\": \"https://starbomedia.sk/youtube-reklama\"}, {\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Domov\", \"item\": \"https://starbomedia.sk\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Služby\", \"item\": \"https://starbomedia.sk/reklama-na-internete\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"YouTube reklama\"}]}, {\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Koľko stojí YouTube reklama?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Platíte dve veci: rozpočet, ktorý ide priamo Googlu, a našu prácu. Obe závisia od cieľa, počtu videí a trhov, preto ich dohodneme vopred podľa rozsahu. Orientačné ceny ostatných služieb nájdete v cenníku.\"}}, {\"@type\": \"Question\", \"name\": \"Kedy za reklamu platím?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Závisí to od formátu a spôsobu platby. Pri preskočiteľnom videu s platbou za zhliadnutie platíte, keď divák pozrie 30 sekúnd, celé kratšie video alebo na reklamu klikne. Pri Shorts sa zhliadnutie počíta po 10 sekundách. Iné kampane sa platia za zobrazenia.\"}}, {\"@type\": \"Question\", \"name\": \"Nemám video, viete ho vyrobiť?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Áno. Spolupracujeme s tvorcami, ktorí spot natočia a zostrihajú. Krátke video vieme pripraviť aj z produktových fotiek pomocou AI, pozrite si video z produktovej fotky.\"}}, {\"@type\": \"Question\", \"name\": \"Dá sa cez YouTube priamo predávať?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Áno. Na predaj slúžia kampane Demand Gen, ktoré v roku 2025 nahradili Video Action Campaigns. Zobrazujú sa na YouTube vrátane Shorts, v Discoveri a Gmaile a dajú sa k nim pripojiť produkty z Merchant Centra.\"}}, {\"@type\": \"Question\", \"name\": \"Ako zistím, či reklama funguje?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Pred spustením si povieme, čo má priniesť. Pri budovaní značky sledujeme zásah, dopozeranie a hľadanie značky, pri predaji objednávky a ich hodnotu. Priamy predaj z videa býva nižší než z vyhľadávania, preto ho nehodnotíme rovnakým metrom.\"}}]}]" }} />
        </>
    );
}
