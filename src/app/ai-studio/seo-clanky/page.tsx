import Link from 'next/link';
import {
    Search,
    BarChart3,
    FileText,
    ShieldCheck,
    Image as ImageIcon,
    Layers,
    Megaphone,
    CheckCircle,
    Workflow,
    Sparkles,
    ArrowRight,
} from 'lucide-react';
import styles from '../../ai-studio.module.css';

export const metadata = {
    title: 'AI tvorba SEO článkov | Starbomedia',
    description: 'Odborné SEO články postavené na reálnych dátach o vyhľadávaní, s overenými faktami. Dostanete hotové HTML pre váš web aj texty na sociálne siete.',
};

export default function AiSeoArticlesPage() {
    return (
        <div className={styles.aiStudioWrapper}>
            <header className={styles.hero}>
                <div className={styles.heroBackground} />
                <div className={`container ${styles.heroGrid}`}>
                    <div className={styles.heroContent}>
                        <div className={styles.badge}>Obsah &amp; SEO</div>
                        <h1 className={styles.title} style={{ fontSize: 'var(--fs-h1)' }}>AI tvorba SEO článkov</h1>
                        <p className={styles.subtitle}>
                            Náš vlastný automatizovaný nástroj SEO Article Pipeline prevedie obsah celou cestou
                            od výskumu po publikáciu. Stojí za ním 16-krokový proces, ktorý dodržiava EEAT a overuje fakty.
                        </p>
                        <div style={{ marginTop: '2rem' }}>
                            <Link href="/kontakt" className="btn btn-primary" style={{ background: 'var(--ai-gradient)' }}>
                                Chcem SEO obsah na mieru
                            </Link>
                        </div>
                    </div>

                    <div className={styles.heroVisual}>
                        <div className={styles.orbContainer}>
                            <div className={styles.orb} style={{ background: 'conic-gradient(from 180deg at 50% 50%, #6366f1 0deg, #f97316 180deg, #6366f1 360deg)' }} />
                            <div className={styles.orbCore} />

                            <div className={`${styles.floatingCard} ${styles.fc1}`}>
                                <ShieldCheck size={20} color="#6366f1" /> Overené fakty &amp; EEAT
                            </div>
                            <div className={`${styles.floatingCard} ${styles.fc2}`}>
                                <Workflow size={20} color="#f97316" /> 16-krokový proces
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container" style={{ paddingBottom: 'var(--space-8)' }}>
                {/* Úvodný blok — čo to je */}
                <div className={styles.demoContainer}>
                    <div className={styles.grid}>
                        <div className={styles.demoText}>
                            <FileText size={48} color="#6366f1" style={{ marginBottom: '1.5rem' }} />
                            <h2 style={{ fontSize: 'var(--fs-h2-sm)', marginBottom: '1rem' }}>Od výskumu po publikáciu na jeden beh</h2>
                            <p style={{ color: '#64748b', lineHeight: '1.6', marginBottom: '2rem' }}>
                                SEO Article Pipeline je vlastný nástroj Starbomedia. Vyvíjame ho na vlastných
                                článkoch aj na článkoch pre klientov. Výsledkom je odborný článok, ktorý stojí na
                                overených údajoch a rešpektuje pravidlá Google pre kvalitný obsah.
                            </p>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontWeight: 500 }}>
                                    <CheckCircle size={20} color="#10b981" /> Témy postavené na reálnych dátach o vyhľadávaní
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontWeight: 500 }}>
                                    <CheckCircle size={20} color="#10b981" /> Fact-checking z viacerých zdrojov
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontWeight: 500 }}>
                                    <CheckCircle size={20} color="#10b981" /> Hotové HTML s obrázkami a diagramami pre akýkoľvek web
                                </li>
                            </ul>
                        </div>
                        <div style={{ background: '#0f172a', borderRadius: '16px', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
                            <blockquote style={{ color: '#e2e8f0', fontSize: '1.15rem', lineHeight: '1.7', fontStyle: 'italic', margin: 0 }}>
                                „Nejde o to nahradiť ľudí, ale aby sa naši špecialisti venovali stratégii, nie rutine.
                                Pipeline dodržiava EEAT, overuje fakty a produkuje výstup pripravený na publikáciu.“
                            </blockquote>
                        </div>
                    </div>
                </div>

                {/* Teaser — zámerne bez popisu krokov (know-how) */}
                <div style={{ marginTop: 'var(--space-8)', textAlign: 'center' }}>
                    <div aria-hidden="true" style={{ fontSize: 'clamp(6rem, 16vw, 10rem)', fontWeight: 800, lineHeight: 1, background: 'var(--ai-gradient)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        16
                    </div>
                    <h2 style={{ fontSize: 'var(--fs-h2)', marginTop: '0.5rem', marginBottom: '1rem' }}>16 krokov. Písanie je len jeden z nich.</h2>
                    <p style={{ color: '#64748b', fontSize: '1.1rem', maxWidth: '640px', margin: '0 auto 2rem', lineHeight: '1.7' }}>
                        Text z AI dnes získa každý za pár minút. Článok, pod ktorý sa môžete s pokojom podpísať, dá
                        oveľa viac práce. Vy dodáte tému a svoje skúsenosti, zvyšok je na nás.
                    </p>
                    <Link href="/kontakt" className="btn btn-primary" style={{ background: 'var(--ai-gradient)' }}>
                        Chcem taký článok pre svoj web
                    </Link>
                </div>

                {/* Kľúčové funkcie */}
                <div style={{ marginTop: 'var(--space-8)', textAlign: 'center' }}>
                    <h2 style={{ fontSize: 'var(--fs-h2)', marginBottom: 'var(--space-4)' }}>Kľúčové funkcie</h2>
                    <div className={styles.grid} style={{ textAlign: 'left' }}>
                        <div className={styles.card}>
                            <BarChart3 className={styles.cardIcon} />
                            <h3 className={styles.cardTitle}>Reálne SEO dáta</h3>
                            <p className={styles.cardDesc}>
                                Pracujeme s aktuálnymi dátami o vyhľadávaní — hľadanosť, obtiažnosť, konkurencia aj
                                zámer, s ktorým ľudia hľadajú. Témy tak vychádzajú z dát, nie z dohadov.
                            </p>
                        </div>
                        <div className={styles.card}>
                            <ShieldCheck className={styles.cardIcon} />
                            <h3 className={styles.cardTitle}>EEAT a fact-checking</h3>
                            <p className={styles.cardDesc}>
                                Obsah staviame podľa princípov EEAT od Google a fakty overujeme z viacerých zdrojov,
                                aby bol článok dôveryhodný a presný.
                            </p>
                        </div>
                        <div className={styles.card}>
                            <Search className={styles.cardIcon} />
                            <h3 className={styles.cardTitle}>SERP analýza a medzery</h3>
                            <p className={styles.cardDesc}>
                                Rozoberieme TOP 10 výsledkov a nájdeme obsahové medzery — témy a otázky, ktoré
                                konkurencia v rebríčku nepokrýva.
                            </p>
                        </div>
                        <div className={styles.card}>
                            <Layers className={styles.cardIcon} />
                            <h3 className={styles.cardTitle}>Hotové HTML pre akýkoľvek web</h3>
                            <p className={styles.cardDesc}>
                                Článok dostanete ako čisté HTML, ktoré vložíte do Shoptetu, WordPressu, Shopify aj
                                vlastného systému. Žiadne kopírovanie z Wordu a rozbité formátovanie — obsah, tabuľky,
                                FAQ, meta údaje, interné odkazy aj štruktúrované dáta sú už na svojom mieste.
                            </p>
                        </div>
                        <div className={styles.card}>
                            <ImageIcon className={styles.cardIcon} />
                            <h3 className={styles.cardTitle}>Obrázky a diagramy v balíku</h3>
                            <p className={styles.cardDesc}>
                                K textu pripravíme obrázky a diagramy, ktoré vysvetlia postup či porovnanie rýchlejšie
                                než odsek textu. Sú optimalizované na rýchle načítanie a s popisom (alt textom) pre
                                vyhľadávače aj čítačky obrazovky.
                            </p>
                        </div>
                        <div className={styles.card}>
                            <Megaphone className={styles.cardIcon} />
                            <h3 className={styles.cardTitle}>Distribučný balík</h3>
                            <p className={styles.cardDesc}>
                                K článku dostanete hotové príspevky na LinkedIn a Facebook, e-mailový teaser aj prompty
                                na obrázky — obsah je tak rovno pripravený na distribúciu.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Prípad Fabulo */}
                <div className={styles.demoContainer} style={{ marginTop: 'var(--space-8)' }}>
                    <div className={styles.grid}>
                        <div className={styles.demoText}>
                            <div className={styles.badge}>Doložený prípad</div>
                            <h2 style={{ fontSize: 'var(--fs-h2-sm)', marginTop: '1rem', marginBottom: '1rem' }}>Prvé nasadenie pre Fabulo.sk</h2>
                            <p style={{ color: '#64748b', lineHeight: '1.6', marginBottom: '2rem' }}>
                                Pri kľúčovom slove „masážny stôl“ tvorili TOP 10 takmer výhradne e-shopy bez
                                informačného obsahu — jasná obsahová medzera. Pipeline z nej vytvorila približne
                                3 000-slovový odborný sprievodca s tabuľkami, FAQ sekciou aj hotovým distribučným
                                balíkom.
                            </p>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontWeight: 500 }}>
                                    <CheckCircle size={20} color="#10b981" /> Identifikovaná obsahová medzera v TOP 10
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontWeight: 500 }}>
                                    <CheckCircle size={20} color="#10b981" /> Odborný sprievodca s tabuľkami a FAQ
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontWeight: 500 }}>
                                    <CheckCircle size={20} color="#10b981" /> Pripravený distribučný balík k článku
                                </li>
                            </ul>
                        </div>
                        <div style={{ background: '#f1f5f9', borderRadius: '16px', minHeight: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '2rem' }}>
                            <Sparkles size={40} color="#6366f1" />
                            <span style={{ color: '#475569', fontWeight: 700, fontSize: '1.5rem' }}>~3 000 slov</span>
                            <span style={{ color: '#475569', fontWeight: 600, textAlign: 'center' }}>odborný sprievodca z jedného behu pipeline</span>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className={styles.ctaBox}>
                    <div className={styles.pulseGlow} />
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <h2 style={{ fontSize: 'var(--fs-h2)', fontWeight: 800, marginBottom: '1rem' }}>Pustime SEO obsah na plný výkon</h2>
                        <p style={{ fontSize: '1.15rem', maxWidth: '640px', margin: '0 auto 2.5rem', opacity: 0.95, lineHeight: '1.6' }}>
                            Necháme špecialistov pri stratégii a rutinu zveríme pipeline. Ozvite sa nám a pripravíme
                            SEO články presne pre váš trh a témy.
                        </p>
                        <Link
                            href="/kontakt"
                            className="btn"
                            style={{ background: 'white', color: 'var(--ai-primary)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            Chcem SEO obsah na mieru <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
