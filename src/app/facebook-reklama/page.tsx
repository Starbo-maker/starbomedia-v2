import Link from 'next/link';
import {
    Facebook, Instagram, Heart, ShoppingBag, Layers, Video, Megaphone,
    Users, Sparkles, Image as ImageIcon, Repeat, CheckCircle
} from 'lucide-react';
import styles from '../service.module.css';
import ServiceTrust from '../../components/ServiceTrust';
import ServiceGuide from '../../components/ServiceGuide';
import ServiceEdge from '../../components/ServiceEdge';
import ServiceDeliverables from '../../components/ServiceDeliverables';
import { FACEBOOK_DELIVERABLES } from '../../data/guides/facebookDeliverables';
import { FACEBOOK_EDGE } from '../../data/guides/edges';
import { FACEBOOK_GUIDE } from '../../data/guides/facebook';

const ACCENT = '#be185d';
const ACCENT_SOFT = '#fdf2f8';
const ACCENT_BORDER = '#fbcfe8';
const PURPLE = '#8b5cf6';

export const metadata = {
    title: 'Facebook a Instagram reklama — správa Meta Ads na mieru | Starbomedia',
    description: 'Reklama na Facebooku a Instagrame meraná podľa skutočných tržieb. Audit účtu, kreatívny plán, výroba bannerov a videí, Advantage+ kampane a Conversion API.',
};

export default function FacebookAdsPage() {
    return (
        <>
            <header className={styles.header}>
                <div className={styles.headerBackground} style={{ background: 'radial-gradient(circle at 20% 30%, rgba(236, 72, 153, 0.12), transparent 55%)' }} />
                <div className={`container ${styles.headerGrid}`}>
                    <div className={styles.headerContent}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: ACCENT_SOFT, padding: '0.3rem 0.8rem', borderRadius: '50px', marginBottom: '1.5rem', border: `1px solid ${ACCENT_BORDER}` }}>
                            <Sparkles size={16} color={ACCENT} />
                            <span style={{ color: ACCENT, fontWeight: 600, fontSize: '0.85rem' }}>FACEBOOK A INSTAGRAM REKLAMA</span>
                        </div>
                        <h1 className={styles.title}>Meta reklama, ktorá sa meria na reálnych tržbách.</h1>
                        <p className={styles.subtitle}>
                            Facebook a Instagram reklamu spravujeme od roku 2012 a dnes ju riešime naprieč 13 trhmi
                            strednej a východnej Európy. O výsledku rozhoduje kreatíva a čisté meranie. Nepozeráme na čísla z Ads Managera — pozeráme na to, čo reálne prišlo na účet.
                        </p>
                        <div style={{ marginTop: '2rem' }}>
                            <Link href="/kontakt" className="btn btn-primary" style={{ background: `linear-gradient(135deg, ${ACCENT} 0%, ${PURPLE} 100%)`, boxShadow: '0 4px 14px 0 rgba(236, 72, 153, 0.4)' }}>
                                Chcem audit Meta Ads
                            </Link>
                        </div>
                    </div>

                    <div className={styles.heroVisual}>
                        <div className={styles.shapeContainer}>
                            <div className={styles.blob} style={{ background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.18), rgba(139, 92, 246, 0.15))' }} />

                            <div className={`${styles.floatingIcon} ${styles.fi1}`}>
                                <Facebook size={28} color="#1877f2" />
                            </div>
                            <div className={`${styles.floatingIcon} ${styles.fi2}`}>
                                <Instagram size={32} color={ACCENT} />
                            </div>
                            <div className={`${styles.floatingIcon} ${styles.fi3}`}>
                                <Heart size={24} color={PURPLE} />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className={`container ${styles.content}`}>
                {/* Introduction - Dense 2 column */}
                <section className={styles.section} style={{ padding: '2rem 0' }}>
                    <div className={styles.grid} style={{ gap: '3rem', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ fontSize: 'var(--fs-h2)', marginBottom: '1.5rem' }}>„Facebook reklama nám nefunguje“</h2>
                            <p className={styles.text} style={{ marginBottom: '1rem' }}>
                                Túto vetu počúvame často. Väčšinou nie je problém v platforme, ale v dvoch veciach: chýbajúce
                                server-side meranie a kreatíva, ktorá algoritmu nedáva s čím pracovať. Komu sa reklama ukáže, vyberá algoritmus Mety, a ten potrebuje presné údaje aj rôzne reklamy.
                            </p>
                            <p className={styles.text}>
                                Najčastejšie chyby, ktoré vidíme pri auditoch Meta účtov:
                            </p>
                            <ul style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <li className={styles.featureItem}><span style={{ color: '#ef4444', fontWeight: 800 }}>✖</span> Kampane riadené cez tlačidlo „Propagovať príspevok“ namiesto Business Managera</li>
                                <li className={styles.featureItem}><span style={{ color: '#ef4444', fontWeight: 800 }}>✖</span> Chýbajúce Conversion API — platforma optimalizuje na neúplných dátach</li>
                                <li className={styles.featureItem}><span style={{ color: '#ef4444', fontWeight: 800 }}>✖</span> Jedna reklama v troch veľkostiach namiesto reálnej diverzity kreatív</li>
                                <li className={styles.featureItem}><span style={{ color: '#ef4444', fontWeight: 800 }}>✖</span> Rozhodovanie podľa čísel z Ads Managera bez validácie voči tržbám</li>
                            </ul>
                        </div>
                        {/* Stats Box */}
                        <div style={{ background: '#f8fafc', padding: 'var(--box-pad)', borderRadius: '20px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                            <h3 style={{ fontSize: '1.2rem', color: '#64748b', marginBottom: '2rem' }}>Starbomedia v skratke</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                                <div>
                                    <div style={{ fontSize: 'var(--fs-stat)', fontWeight: 800, color: ACCENT }}>10 M€+</div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Ročný ad spend (CEE)</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: 'var(--fs-stat)', fontWeight: 800, color: PURPLE }}>od 2012</div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Skúseností s reklamou</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: 'var(--fs-stat)', fontWeight: 800, color: '#1877f2' }}>13</div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Trhov CEE, kde inzerujeme</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: 'var(--fs-stat)', fontWeight: 800, color: '#059669' }}>84+</div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Klientov od roku 2012</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Čím sa odlišujeme */}
                <ServiceEdge edge={FACEBOOK_EDGE} />

                {/* Audit, kreatívny plán, kreatívy, vyhodnotenie */}
                <ServiceDeliverables data={FACEBOOK_DELIVERABLES} />

                {/* Campaign Types - 6 cards */}
                <section className={styles.section} style={{ background: '#fff', padding: '0' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Typy Meta kampaní, ktoré spravujeme</h2>
                    <p className={styles.text} style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3rem' }}>
                        Mix formátov staviame podľa toho, čo má biznis dosiahnuť — od predaja z katalógu cez budovanie
                        povedomia až po zber dopytov. Nič nenastavujeme náhodne.
                    </p>
                    <div className={styles.cardGrid}>
                        {/* Advantage+ Shopping */}
                        <div className={styles.card}>
                            <ShoppingBag className={styles.cardIcon} />
                            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>Predajné kampane Advantage+</h3>
                            <p className={styles.text} style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
                                Odpoveď Mety na Google Performance Max. AI kampaň, ktorá optimalizuje cielenie, umiestnenia aj rozpočet naraz. Pre e-shopy s katalógom často najefektívnejší formát.
                            </p>
                            <ul style={{ fontSize: '0.9rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.4rem', listStyle: 'none', paddingLeft: 0, margin: 0 }}>
                                <li>• Kvalitný katalóg a segmentácia produktov</li>
                                <li>• Existujúcich zákazníkov vieme oddeliť a obmedziť im rozpočet</li>
                                <li>• Strážime, aby rozpočet nezožral remarketing</li>
                            </ul>
                        </div>
                        {/* Feed & Carousel */}
                        <div className={styles.card}>
                            <Layers className={styles.cardIcon} />
                            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>Feed a carousel reklamy</h3>
                            <p className={styles.text} style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
                                Klasika, ktorá zostáva základom — najmä pre e-shopy, kde treba ukázať produkt, cenu a jasnú výzvu k akcii. Carousel zobrazí viacero produktov či uhlov v jednej reklame.
                            </p>
                            <ul style={{ fontSize: '0.9rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.4rem', listStyle: 'none', paddingLeft: 0, margin: 0 }}>
                                <li>• Mix formátov v každej reklamnej zostave</li>
                                <li>• Rôzne hook stratégie (produkt, benefit, dôkaz)</li>
                                <li>• Optimalizácia na predaj, nie na prekliky</li>
                            </ul>
                        </div>
                        {/* Reels & Stories */}
                        <div className={styles.card}>
                            <Video className={styles.cardIcon} />
                            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>Reels a Stories</h3>
                            <p className={styles.text} style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
                                Vertikálne video na celú obrazovku (9:16). O tom, či ho človek dopozerá, rozhodujú prvé tri sekundy.
                            </p>
                            <ul style={{ fontSize: '0.9rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.4rem', listStyle: 'none', paddingLeft: 0, margin: 0 }}>
                                <li>• Okamžitý hook — vizuálny aj textový</li>
                                <li>• Autentický UGC formát namiesto „dokonalej“ produkcie</li>
                                <li>• Storytelling, nie len záber produktu s cenou</li>
                            </ul>
                        </div>
                        {/* Dynamic remarketing */}
                        <div className={styles.card}>
                            <Repeat className={styles.cardIcon} />
                            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>Dynamický remarketing</h3>
                            <p className={styles.text} style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
                                Pripomenieme ľuďom presne tie produkty, ktoré si prezerali. Z pohľadu ROAS jeden z najsilnejších formátov — ale len ak vieme oddeliť reálny prínos od preceneného.
                            </p>
                            <ul style={{ fontSize: '0.9rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.4rem', listStyle: 'none', paddingLeft: 0, margin: 0 }}>
                                <li>• Personalizované produktové reklamy</li>
                                <li>• Realistické atribučné okno (7-day click)</li>
                                <li>• Validácia inkrementality voči tržbám</li>
                            </ul>
                        </div>
                        {/* Lead Generation */}
                        <div className={styles.card}>
                            <Users className={styles.cardIcon} />
                            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>Kampane na zber dopytov</h3>
                            <p className={styles.text} style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
                                Pre firmy, ktoré nepredávajú online, ale generujú dopyty — B2B služby, nehnuteľnosti, vzdelávanie, financie. Formulár sa otvorí priamo na Facebooku či Instagrame a časť údajov je v ňom už predvyplnená.
                            </p>
                            <ul style={{ fontSize: '0.9rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.4rem', listStyle: 'none', paddingLeft: 0, margin: 0 }}>
                                <li>• Natívne formuláre priamo v aplikácii</li>
                                <li>• Test formulárov vs. pristávacia stránka</li>
                                <li>• Optimalizácia na kvalitný dopyt, nie počet</li>
                            </ul>
                        </div>
                        {/* Awareness / Brand */}
                        <div className={styles.card}>
                            <Megaphone className={styles.cardIcon} />
                            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>Budovanie povedomia značky</h3>
                            <p className={styles.text} style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
                                Pri uvedení nového produktu alebo pred sezónou. Ľudia vás najprv spoznajú, predajné kampane potom nadviažu.
                            </p>
                            <ul style={{ fontSize: '0.9rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '0.4rem', listStyle: 'none', paddingLeft: 0, margin: 0 }}>
                                <li>• Tvorba dopytu tam, kde ešte neexistuje</li>
                                <li>• Video formáty pre maximálny dosah</li>
                                <li>• Prepojenie s remarketingom a výkonom</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Vysvetlenie služby: čo to je, ako funguje, cena, kedy sa neoplatí */}
                <ServiceGuide sections={FACEBOOK_GUIDE} />

                {/* Process */}
                <section className={styles.section} style={{ marginTop: '2rem' }}>
                    <div style={{ background: '#f8fafc', borderRadius: '24px', padding: 'clamp(1rem, 5vw, 3rem)', border: '1px solid #e2e8f0' }}>
                        <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Ako prebieha spolupráca?</h2>
                        <div className={styles.grid} style={{ alignItems: 'flex-start', gap: '2rem' }}>
                            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: `1px solid ${ACCENT_BORDER}` }}>
                                <div style={{ color: ACCENT, fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.5rem' }}>01. Nezáväzný audit</div>
                                <p style={{ fontSize: '0.95rem', color: '#64748b' }}>Prejdeme účet, meranie aj kreatívy. Skontrolujeme EMQ skóre, atribučné nastavenia a štruktúru kampaní a ukážeme, kde je potenciál.</p>
                            </div>
                            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: `1px solid ${ACCENT_BORDER}` }}>
                                <div style={{ color: ACCENT, fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.5rem' }}>02. Meranie a štruktúra</div>
                                <p style={{ fontSize: '0.95rem', color: '#64748b' }}>Nasadíme Conversion API, nastavíme čisté atribučné okná a postavíme štruktúru kampaní podľa cieľov.</p>
                            </div>
                            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: `1px solid ${ACCENT_BORDER}` }}>
                                <div style={{ color: ACCENT, fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.5rem' }}>03. Kreatíva a škálovanie</div>
                                <p style={{ fontSize: '0.95rem', color: '#64748b' }}>Priebežne testujeme nové kreatívy, dopĺňame víťazné prvky a škálujeme to, čo prináša reálny zisk — nie len pekné čísla.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Who is it for - 4 cards in gridTwo (2x2) */}
                <section className={styles.section}>
                    <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Pre koho je Meta reklama vhodná</h2>
                    <div className={styles.gridTwo}>
                        <div className={styles.card}>
                            <ImageIcon className={styles.cardIcon} style={{ color: ACCENT }} />
                            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem' }}>E-shopy s vizuálnym produktom</h3>
                            <p className={styles.text} style={{ fontSize: '0.92rem' }}>Móda, kozmetika, doplnky stravy, interiér, jedlo. Advantage+ s kvalitnou kreatívou býva najefektívnejší kanál.</p>
                        </div>
                        <div className={styles.card}>
                            <Megaphone className={styles.cardIcon} style={{ color: PURPLE }} />
                            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem' }}>Značky budujúce povedomie</h3>
                            <p className={styles.text} style={{ fontSize: '0.92rem' }}>Nové produkty a sezónne akcie, pri ktorých vás ľudia ešte nehľadajú.</p>
                        </div>
                        <div className={styles.card}>
                            <Users className={styles.cardIcon} style={{ color: '#059669' }} />
                            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem' }}>Firmy na zber dopytov</h3>
                            <p className={styles.text} style={{ fontSize: '0.92rem' }}>B2B služby, vzdelávanie, finančné produkty. Natívne formuláre v kombinácii s presným cielením.</p>
                        </div>
                        <div className={styles.card}>
                            <Repeat className={styles.cardIcon} style={{ color: '#1877f2' }} />
                            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem' }}>Remarketing popri Google Ads</h3>
                            <p className={styles.text} style={{ fontSize: '0.92rem' }}>Dynamický remarketing funguje ako záchranná sieť pre nedokončené nákupy — pri správnom CAPI a atribúcii.</p>
                        </div>
                    </div>
                    <p className={styles.text} style={{ textAlign: 'center', maxWidth: '680px', margin: '2.5rem auto 0', fontSize: '0.95rem' }}>
                        <CheckCircle size={16} style={{ display: 'inline', verticalAlign: 'middle', color: '#059669', marginRight: '0.4rem' }} />
                        Hráme férovo — ak ľudia váš produkt aktívne hľadajú, povieme vám, že Meta je skôr doplnok ku Google Ads, a kde sa investícia oplatí viac.
                    </p>
                </section>

                {/* FAQ */}
                <section className={styles.section}>
                    <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Často kladené otázky o Meta reklame</h2>
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <details className={styles.faqItem}>
                            <summary className={styles.faqQuestion}>Koľko stojí reklama na Facebooku a Instagrame?</summary>
                            <p className={styles.faqAnswer}>
                                Cena má dve časti: mediálny rozpočet, ktorý platíte priamo Mete, a odmenu za správu kampaní.
                                Lokálne firmy začínajú na 300 – 500 € mesačne, menšie e-shopy na 500 – 1 000 €, väčšie projekty
                                pracujú s rozpočtami v tisícoch eur. Reálne čísla z vyše 20 slovenských účtov v našej správe – CPC podľa
                                segmentov, CPM aj sezónny index – sme zverejnili v článku{' '}
                                <Link href="/kolko-stoji-reklama-na-facebooku-instagrame-2026">Koľko stojí reklama na Facebooku a Instagrame</Link>.
                                Presný odhad vrátane očakávanej ceny za konverziu dostanete po nezáväznom audite účtu.
                            </p>
                        </details>
                        <details className={styles.faqItem}>
                            <summary className={styles.faqQuestion}>Čo je Conversion API a prečo ho potrebujem?</summary>
                            <p className={styles.faqAnswer}>
                                Conversion API (CAPI) posiela nákupy a dopyty do Mety z vášho servera, nielen z prehliadača. Meta tak dostane aj udalosti, ktoré by Meta Pixel nezachytil, napríklad pre blokovanie reklám alebo obmedzenia v Safari. Kampane sa učia z úplnejších údajov. Súhlas s cookies však neobchádza: údaje o človeku, ktorý marketingové cookies odmietol, sa nesmú posielať ani zo servera.
                            </p>
                        </details>
                        <details className={styles.faqItem}>
                            <summary className={styles.faqQuestion}>Prečo mi v Mete klesli reportované konverzie?</summary>
                            <p className={styles.faqAnswer}>
                                Najprv sa pozrite na tržby v e-shope. Ak ostali rovnaké, pokles je pravdepodobne v meraní, nie vo výkone. Meta občas upraví spôsob, akým konverzie počíta, a meranie sa môže pokaziť aj po úprave webu alebo cookie lišty. Preto čísla z Mety vždy porovnávame so skutočnými tržbami.
                            </p>
                        </details>
                        <details className={styles.faqItem}>
                            <summary className={styles.faqQuestion}>Mám vypnúť atribúciu na zobrazenie (view)?</summary>
                            <p className={styles.faqAnswer}>
                                Vo väčšine prípadov odporúčame áno — pri tvorbe kampane prepnúť atribučné okno na samotný
                                preklik (7-day click). Atribúcia na zobrazenie pripisuje konverziu aj vtedy, keď reklama
                                používateľovi len prebehla feedom a do 24 hodín nakúpil. Najviac to skresľuje remarketing,
                                kde kampaň vyzerá výborne, ale reálny prínos môže byť nulový.
                            </p>
                        </details>
                        <details className={styles.faqItem}>
                            <summary className={styles.faqQuestion}>Čo je Advantage+ a mám ho používať?</summary>
                            <p className={styles.faqAnswer}>
                                Advantage+ sú predajné kampane, v ktorých Meta sama riadi rozpočet, publikum aj umiestnenie reklám. E-shopom s katalógom zvyčajne dávajú zmysel, potrebujú však dostatok rôznych kreatív a presné meranie.  Ak nechcete platiť za ľudí, ktorí by nakúpili aj tak, treba ich oddeliť do samostatnej zostavy s vlastným limitom alebo ich vylúčiť.
                            </p>
                        </details>
                        <details className={styles.faqItem}>
                            <summary className={styles.faqQuestion}>Ako zistím, či moje Meta kampane naozaj fungujú?</summary>
                            <p className={styles.faqAnswer}>
                                Nepozerajte sa len na čísla v Ads Manageri — tie bývajú optimistickejšie ako realita. Porovnajte
                                reportované konverzie s reálnymi tržbami z e-shopu, skontrolujte si EMQ skóre v Events Manageri
                                a v stĺpcoch si pozrite pomer prekliku a zobrazenia. Ak máte pochybnosti o reálnom prínose,
                                najpriamejší test je kanál na 2–4 týždne vypnúť a sledovať, čo sa stane s tržbami.
                            </p>
                        </details>
                    </div>
                </section>

                <ServiceTrust priceFor="/facebook-reklama" clientService="Meta Ads" />

                <div className={styles.ctaBox} style={{ background: ACCENT_SOFT, borderColor: ACCENT_BORDER, marginTop: '3rem' }}>
                    <h2 className={styles.ctaTitle}>Nechajte svoje Meta kampane reálne zarábať</h2>
                    <Link href="/kontakt" className="btn btn-primary" style={{ background: `linear-gradient(135deg, ${ACCENT} 0%, ${PURPLE} 100%)`, border: 'none', padding: '1rem 3rem' }}>
                        Chcem audit Meta Ads
                    </Link>
                </div>
            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "[{\"@context\": \"https://schema.org\", \"@type\": \"Service\", \"name\": \"Facebook a Instagram reklama — správa Meta Ads\", \"serviceType\": \"Meta Ads management\", \"description\": \"Meta Ads (Facebook a Instagram) spravujeme od roku 2012 naprieč 13 trhmi CEE. Conversion API, Advantage+ kampane, kreatíva ako hlavný faktor a meranie na reálnych tržbách — nie na nafúknutých číslach z Ads Managera.\", \"provider\": {\"@id\": \"https://starbomedia.sk/#organization\"}, \"areaServed\": \"SK\", \"url\": \"https://starbomedia.sk/facebook-reklama\"}, {\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Domov\", \"item\": \"https://starbomedia.sk\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Služby\", \"item\": \"https://starbomedia.sk/reklama-na-internete\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Facebook a Instagram reklama\"}]}, {\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Koľko stojí reklama na Facebooku a Instagrame?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Cena má dve časti: mediálny rozpočet, ktorý platíte priamo Mete, a odmenu za správu kampaní. Lokálne firmy začínajú na 300 – 500 € mesačne, menšie e-shopy na 500 – 1 000 €, väčšie projekty pracujú s rozpočtami v tisícoch eur. Reálne čísla z vyše 20 slovenských účtov v našej správe (CPC 0,05–0,56 €, CPM ~3,3 €, sezónny index) sme zverejnili v článku Koľko stojí reklama na Facebooku a Instagrame. Presný odhad vrátane očakávanej ceny za konverziu dostanete po nezáväznom audite účtu.\"}}, {\"@type\": \"Question\", \"name\": \"Čo je Conversion API a prečo ho potrebujem?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Conversion API (CAPI) posiela nákupy a dopyty do Mety z vášho servera, nielen z prehliadača. Meta tak dostane aj udalosti, ktoré by Meta Pixel nezachytil, napríklad pre blokovanie reklám alebo obmedzenia v Safari. Kampane sa učia z úplnejších údajov. Súhlas s cookies však neobchádza: údaje o človeku, ktorý marketingové cookies odmietol, sa nesmú posielať ani zo servera.\"}}, {\"@type\": \"Question\", \"name\": \"Prečo mi v Mete klesli reportované konverzie?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Najprv sa pozrite na tržby v e-shope. Ak ostali rovnaké, pokles je pravdepodobne v meraní, nie vo výkone. Meta občas upraví spôsob, akým konverzie počíta, a meranie sa môže pokaziť aj po úprave webu alebo cookie lišty. Preto čísla z Mety vždy porovnávame so skutočnými tržbami.\"}}, {\"@type\": \"Question\", \"name\": \"Mám vypnúť atribúciu na zobrazenie (view)?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Vo väčšine prípadov odporúčame áno — pri tvorbe kampane prepnúť atribučné okno na samotný preklik (7-day click). Atribúcia na zobrazenie pripisuje konverziu aj vtedy, keď reklama používateľovi len prebehla feedom a do 24 hodín nakúpil. Najviac to skresľuje remarketing, kde kampaň vyzerá výborne, ale reálny prínos môže byť nulový.\"}}, {\"@type\": \"Question\", \"name\": \"Čo je Advantage+ a mám ho používať?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Advantage+ sú predajné kampane, v ktorých Meta sama riadi rozpočet, publikum aj umiestnenie reklám. E-shopom s katalógom zvyčajne dávajú zmysel, potrebujú však dostatok rôznych kreatív a presné meranie.  Ak nechcete platiť za ľudí, ktorí by nakúpili aj tak, treba ich oddeliť do samostatnej zostavy s vlastným limitom alebo ich vylúčiť.\"}}, {\"@type\": \"Question\", \"name\": \"Ako zistím, či moje Meta kampane naozaj fungujú?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nepozerajte sa len na čísla v Ads Manageri — tie bývajú optimistickejšie ako realita. Porovnajte reportované konverzie s reálnymi tržbami z e-shopu, skontrolujte si EMQ skóre v Events Manageri a v stĺpcoch si pozrite pomer prekliku a zobrazenia. Ak máte pochybnosti o reálnom prínose, najpriamejší test je kanál na 2–4 týždne vypnúť a sledovať, čo sa stane s tržbami.\"}}]}]" }} />
        </>
    );
}
