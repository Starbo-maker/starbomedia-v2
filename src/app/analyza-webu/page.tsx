import Link from 'next/link';
import { PieChart, TrendingUp, Search, MousePointer, Activity, Lock, BarChart, CheckSquare, Server, Eye, FileText, Smartphone, Zap } from 'lucide-react';
import styles from '../service.module.css';
import ServiceTrust from '../../components/ServiceTrust';

export const metadata = {
    title: 'Webová analytika a meranie konverzií — GA4, GTM | Starbomedia',
    description: 'Nastavenie merania konverzií v GA4 a Google Tag Manageri, server-side meranie, súhlas s cookies a UX audit. Meranie, podľa ktorého sa dá rozhodovať.',
};

export default function AnalyticsPage() {
    return (
        <>
            <header className={styles.header}>
                <div className={styles.headerBackground} style={{ background: 'radial-gradient(circle at 30% 20%, rgba(249, 115, 22, 0.15), transparent 60%)' }} />
                <div className={`container ${styles.headerGrid}`}>
                    <div className={styles.headerContent}>
                        <span style={{ color: '#c2410c', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem', display: 'block' }}>
                            Dáta a analytika
                        </span>
                        <h1 className={styles.title}>Webová analytika: dáta, nie pocity</h1>
                        <p className={styles.subtitle}>
                            Väčšina firiem má Google Analytics, ale len málokto mu rozumie.
                            Premeňte čísla na zrozumiteľné informácie. Implementujeme pokročilé meranie, ktoré odhalí skryté príležitosti pre rast tržieb.
                        </p>
                        <div style={{ marginTop: '2rem' }}>
                            <Link href="/kontakt" className="btn btn-primary" style={{ background: 'linear-gradient(135deg, #f97316 0%, #ec4899 100%)', boxShadow: '0 4px 14px 0 rgba(249, 115, 22, 0.4)' }}>
                                Chcem audit merania
                            </Link>
                        </div>
                    </div>

                    <div className={styles.heroVisual}>
                        <div className={styles.shapeContainer}>
                            <div className={styles.blob} style={{ background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.15), rgba(236, 72, 153, 0.15))' }} />

                            <div className={`${styles.floatingIcon} ${styles.fi1}`}>
                                <BarChart size={28} color="#f97316" />
                            </div>
                            <div className={`${styles.floatingIcon} ${styles.fi2}`}>
                                <Activity size={32} color="#ec4899" />
                            </div>
                            <div className={`${styles.floatingIcon} ${styles.fi3}`}>
                                <PieChart size={24} color="#f97316" />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className={`container ${styles.content}`}>
                {/* Introduction Section - Dense Layout */}
                <section className={styles.section} style={{ padding: '2rem 0' }}>
                    <div className={styles.grid} style={{ alignItems: 'center', gap: '4rem' }}>
                        <div>
                            <h2 style={{ marginBottom: '1.5rem', fontSize: 'var(--fs-h2)' }}>Viete, z čoho vám chodia objednávky?</h2>
                            <p className={styles.text} style={{ marginBottom: '1.5rem' }}>
                                Google Analytics nikdy neukáže každú objednávku. Časť ľudí odmietne cookies, časť má blokovanie reklám a niekto zavrie stránku skôr,
                                než sa nákup zapíše. Rozdiel oproti e-shopu je normálny. Problém je, keď neviete, aký je veľký a prečo.
                            </p>
                            <p className={styles.text} style={{ fontWeight: 600, color: '#c2410c' }}>
                                Zmeriame, koľko objednávok sa stráca, opravíme, čo sa opraviť dá, a povieme vám, s akým rozdielom rátať.
                            </p>
                        </div>
                        <div style={{ background: '#fff7ed', padding: '2rem', borderRadius: '16px', border: '1px solid #ffedd5' }}>
                            <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Rýchly audit: máte toto nastavené?</h3>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#475569' }}>
                                    <CheckSquare size={18} color="#f97316" /> Vylúčenie vlastných IP adries a platobných brán
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#475569' }}>
                                    <CheckSquare size={18} color="#f97316" /> Cross-domain tracking (ak máte viac domén)
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#475569' }}>
                                    <CheckSquare size={18} color="#f97316" /> Enhanced E-commerce (view_item, add_to_cart)
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#475569' }}>
                                    <CheckSquare size={18} color="#f97316" /> Prepojenie s Google Ads a Search Console
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Technical Deep Dive - Grid of 3 */}
                <section className={styles.section} style={{ background: '#f8fafc', padding: '4rem 2rem', borderRadius: '24px', margin: '2rem 0' }}>
                    <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 3rem' }}>
                        <h2 style={{ marginBottom: '1rem' }}>Naše technické riešenia</h2>
                        <p className={styles.text}>Neinštalujeme len "kód". Budujeme robustnú dátovú infraštruktúru.</p>
                    </div>

                    <div className={styles.cardGrid}>
                        {/* Card 1 */}
                        <div className={styles.card}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                                <Server size={32} color="#f97316" />
                                <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Server-side Tagging</h3>
                            </div>
                            <p className={styles.text} style={{ fontSize: '0.95rem' }}>
                                Údaje o nákupe idú do Googlu a Mety cez váš merací server, nielen cez prehliadač zákazníka. Meranie je odolnejšie a máte kontrolu nad tým, čo sa kam posiela. Súhlas zákazníka platí aj tu.
                            </p>
                        </div>
                        {/* Card 2 */}
                        <div className={styles.card}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                                <Lock size={32} color="#ec4899" />
                                <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Consent Mode v2 + Lišta</h3>
                            </div>
                            <p className={styles.text} style={{ fontSize: '0.95rem' }}>
                                Prepojíme cookie lištu s meraním tak, aby značky rešpektovali voľbu návštevníka. Pri dostatku dát vie Google časť konverzií od ľudí, ktorí cookies odmietli, odhadnúť. Právne znenie lišty nechajte skontrolovať právnikovi.
                            </p>
                        </div>
                        {/* Card 3 */}
                        <div className={styles.card}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                                <FileText size={32} color="#8b5cf6" />
                                <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Vlastné GA4 Reporty</h3>
                            </div>
                            <p className={styles.text} style={{ fontSize: '0.95rem' }}>
                                Pripravíme vám "Looker Studio" dashboard, kde uvidíte maržu, ROI podľa kanálov a výkonnosť produktov na jednej obrazovke. Žiadne preklikávanie sa zložitým GA4 rozhraním.
                            </p>
                        </div>
                    </div>
                </section>

                {/* UX Audit Section - Dense & Visual */}
                <section className={styles.section}>
                    <div className={styles.grid} style={{ alignItems: 'flex-start' }}>
                        <div>
                            <span style={{ color: '#c2410c', fontWeight: 700, letterSpacing: '0.05em' }}>UX / UI AUDIT</span>
                            <h2 style={{ marginTop: '0.5rem', marginBottom: '1.5rem' }}>Prečo ľudia odchádzajú z košíka?</h2>
                            <p className={styles.text} style={{ marginBottom: '1.5rem' }}>
                                Dáta nám povedia "čo" sa stalo, UX analýza nám povie "prečo".
                                Využívame nástroje ako <strong>Hotjar</strong> a <strong>Microsoft Clarity</strong> na nahrávanie obrazovky užívateľov.
                            </p>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div style={{ borderLeft: '3px solid #f97316', paddingLeft: '1rem' }}>
                                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}><Eye size={18} /> Heatmaps</h4>
                                    <p style={{ fontSize: '0.9rem', color: '#64748b' }}>Vidíme, kam ľudia klikajú (aj keď to nie je tlačidlo) a ako hlboko scrolujú.</p>
                                </div>
                                <div style={{ borderLeft: '3px solid #ec4899', paddingLeft: '1rem' }}>
                                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}><Zap size={18} /> Rage Clicks</h4>
                                    <p style={{ fontSize: '0.9rem', color: '#64748b' }}>Identifikujeme frustráciu. Miesta, kde užívateľ zúrivo kliká, lebo niečo nefunguje.</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ background: '#1e293b', borderRadius: '16px', padding: '2rem', color: 'white' }}>
                            <h3 style={{ color: 'white', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>Čo kontrolujeme v rámci auditu?</h3>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <li style={{ display: 'flex', gap: '1rem' }}>
                                    <Smartphone size={20} color="#f97316" style={{ flexShrink: 0 }} />
                                    <div>
                                        <strong>Použiteľnosť na mobile</strong>
                                        <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Dostupnosť tlačidiel palcom, čitateľnosť, rýchlosť</div>
                                    </div>
                                </li>
                                <li style={{ display: 'flex', gap: '1rem' }}>
                                    <CheckSquare size={20} color="#f97316" style={{ flexShrink: 0 }} />
                                    <div>
                                        <strong>Formuláre a košík</strong>
                                        <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Validácia polí, automatické dopĺňanie, jasné CTA</div>
                                    </div>
                                </li>
                                <li style={{ display: 'flex', gap: '1rem' }}>
                                    <Zap size={20} color="#f97316" style={{ flexShrink: 0 }} />
                                    <div>
                                        <strong>Core Web Vitals</strong>
                                        <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>LCP (načítanie), CLS (posúvanie obsahu), INP (odozva)</div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 style={{ textAlign: 'center', marginBottom: '2.5rem' }}>Čo pre vás urobíme</h2>
                    <div className={styles.cardGrid}>
                        <div className={styles.card}>
                            <h3 style={{ color: '#c2410c', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Kontrola dnešného stavu</h3>
                            <p className={styles.text}>Prejdeme, čo sa meria, čo chýba a čo sa počíta dvakrát. Čísla porovnáme s objednávkami vo vašom e-shope.</p>
                        </div>
                        <div className={styles.card}>
                            <h3 style={{ color: '#c2410c', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Zoznam toho, čo merať</h3>
                            <p className={styles.text}>Dohodneme sa, ktoré akcie sú pre firmu dôležité: nákup, dopyt, telefonát, registrácia.</p>
                        </div>
                        <div className={styles.card}>
                            <h3 style={{ color: '#c2410c', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Nastavenie</h3>
                            <p className={styles.text}>Upravíme Google Analytics, Tag Manager, cookie lištu aj prepojenie s Google Ads a Metou.</p>
                        </div>
                        <div className={styles.card}>
                            <h3 style={{ color: '#c2410c', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Test</h3>
                            <p className={styles.text}>Prejdeme nákup alebo formulár od začiatku po koniec a overíme, že sa zapíše raz a so správnou hodnotou.</p>
                        </div>
                        <div className={styles.card}>
                            <h3 style={{ color: '#c2410c', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Prehľad pre vás</h3>
                            <p className={styles.text}>Pripravíme report, v ktorom nájdete tržby, náklady a výkon kanálov na jednom mieste.</p>
                        </div>
                        <div className={styles.card}>
                            <h3 style={{ color: '#c2410c', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Priebežná kontrola</h3>
                            <p className={styles.text}>Po úprave webu sa meranie ľahko pokazí. Pri dlhodobej spolupráci ho sledujeme, aby ste na chybu neprišli až z reportu.</p>
                        </div>
                    </div>
                </section>

                <section className={styles.section} style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h2 style={{ marginBottom: '2rem' }}>Časté otázky o meraní</h2>

                    <details className={styles.faqItem}>
                        <summary className={styles.faqQuestion}>Koľko stojí nastavenie merania?</summary>
                        <div className={styles.faqAnswer}>
                            Nastavenie merania konverzií začína na 400 € jednorazovo. Je to orientačná cena, konečná závisí od platformy, počtu webov a toho, čo už máte nastavené. Prehľad je v <Link href="/cennik">cenníku</Link>.
                        </div>
                    </details>

                    <details className={styles.faqItem}>
                        <summary className={styles.faqQuestion}>Prečo sa čísla v Google Analytics a v e-shope líšia?</summary>
                        <div className={styles.faqAnswer}>
                            Analytics nezapíše objednávky ľudí, ktorí odmietli cookies, blokujú meranie alebo sa nedostali na stránku s poďakovaním. E-shop zas počíta aj zrušené objednávky. Preto obe čísla pravidelne porovnávame a rozhodujeme sa podľa tržieb v e-shope.
                        </div>
                    </details>

                    <details className={styles.faqItem}>
                        <summary className={styles.faqQuestion}>Potrebujem server-side meranie?</summary>
                        <div className={styles.faqAnswer}>
                            Nie vždy. Zmysel má najmä pri e-shopoch, ktoré míňajú na reklamu dosť na to, aby sa im oplatilo spresniť údaje, podľa ktorých sa kampane učia. Pri malom webe zvyčajne stačí dobre nastavené základné meranie. Rozdiel vysvetľujeme v článku o <Link href="/server-side-tagging-vs-server-side-tracking-aky-je-skutocny-rozdiel">server-side meraní</Link>.
                        </div>
                    </details>

                    <details className={styles.faqItem}>
                        <summary className={styles.faqQuestion}>Čo je to kľúčová udalosť?</summary>
                        <div className={styles.faqAnswer}>
                            Akcia, na ktorej vám záleží: objednávka, odoslaný formulár, telefonát alebo registrácia. Podľa kľúčových udalostí sa učia kampane a hodnotí výkon, preto ich má byť málo a musia byť správne nastavené.
                        </div>
                    </details>

                    <details className={styles.faqItem}>
                        <summary className={styles.faqQuestion}>Komu patria účty a dáta?</summary>
                        <div className={styles.faqAnswer}>
                            Vám. Analytics, Tag Manager aj reklamné účty majú byť založené na vašu firmu a prístup k nim vám ostáva aj po skončení spolupráce.
                        </div>
                    </details>
                </section>

                <ServiceTrust priceFor="/analyza-webu" />

                {/* Sticky CTA Bar / Footer Section */}
                <div className={styles.ctaBox} style={{ background: '#fff7ed', borderColor: '#fdba74', marginTop: '3rem' }}>
                    <h2 className={styles.ctaTitle}>Prestaňte hádať. Začnite merať.</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto 2rem', color: '#475569' }}>
                        Objednajte si kompletný audit merania a UX. Zistíme, kde strácate peniaze a navrhneme riešenie.
                    </p>
                    <Link href="/kontakt" className="btn btn-primary" style={{ background: '#c2410c', border: 'none', padding: '1rem 3rem' }}>
                        Chcem audit merania
                    </Link>
                </div>
            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "[{\"@context\": \"https://schema.org\", \"@type\": \"Service\", \"name\": \"Webová analytika a meranie\", \"serviceType\": \"Web analytics implementation\", \"description\": \"Nastavenie merania konverzií v GA4 a Google Tag Manageri, server-side meranie, súhlas s cookies a UX audit. Meranie, podľa ktorého sa dá rozhodovať.\", \"provider\": {\"@id\": \"https://starbomedia.sk/#organization\"}, \"areaServed\": \"SK\", \"url\": \"https://starbomedia.sk/analyza-webu\"}, {\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Domov\", \"item\": \"https://starbomedia.sk\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Služby\", \"item\": \"https://starbomedia.sk/reklama-na-internete\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Webová analytika\"}]}, {\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Koľko stojí nastavenie merania?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nastavenie merania konverzií začína na 400 € jednorazovo. Je to orientačná cena, konečná závisí od platformy, počtu webov a toho, čo už máte nastavené. Prehľad je v cenníku.\"}}, {\"@type\": \"Question\", \"name\": \"Prečo sa čísla v Google Analytics a v e-shope líšia?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Analytics nezapíše objednávky ľudí, ktorí odmietli cookies, blokujú meranie alebo sa nedostali na stránku s poďakovaním. E-shop zas počíta aj zrušené objednávky. Preto obe čísla pravidelne porovnávame a rozhodujeme sa podľa tržieb v e-shope.\"}}, {\"@type\": \"Question\", \"name\": \"Potrebujem server-side meranie?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nie vždy. Zmysel má najmä pri e-shopoch, ktoré míňajú na reklamu dosť na to, aby sa im oplatilo spresniť údaje, podľa ktorých sa kampane učia. Pri malom webe zvyčajne stačí dobre nastavené základné meranie. Rozdiel vysvetľujeme v článku o server-side meraní.\"}}, {\"@type\": \"Question\", \"name\": \"Čo je to kľúčová udalosť?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Akcia, na ktorej vám záleží: objednávka, odoslaný formulár, telefonát alebo registrácia. Podľa kľúčových udalostí sa učia kampane a hodnotí výkon, preto ich má byť málo a musia byť správne nastavené.\"}}, {\"@type\": \"Question\", \"name\": \"Komu patria účty a dáta?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Vám. Analytics, Tag Manager aj reklamné účty majú byť založené na vašu firmu a prístup k nim vám ostáva aj po skončení spolupráce.\"}}]}]" }} />
        </>
    );
}
