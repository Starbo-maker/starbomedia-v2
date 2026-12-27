import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Linkedin, Twitter, Youtube, MapPin, Mail, Phone } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.grid}`}>
                <div className={styles.brand}>
                    <Link href="/" className={styles.logo}>
                        <Image
                            src="/logo.png"
                            alt="Starbomedia logo"
                            width={92}
                            height={40}
                        />
                    </Link>
                    <p className={styles.description}>
                        Profesionálna online marketing agentúra.
                        Špecializujeme sa na rast e-shopov a firiem prostredníctvom dátami riadenej reklamy.
                    </p>
                </div>

                <div className={styles.column}>
                    <h3>Služby</h3>
                    <ul className={styles.linkList}>
                        <li><Link href="/reklama-na-internete">Reklama na internete</Link></li>
                        <li><Link href="/google-reklama">Google reklama</Link></li>
                        <li><Link href="/facebook-reklama">Facebook reklama</Link></li>
                        <li><Link href="/sprava-socialnych-sieti">Správa sociálnych sietí</Link></li>
                        <li><Link href="/seo">SEO optimalizácia</Link></li>
                        <li><Link href="/viditelnost-v-ai">Viditeľnosť v AI</Link></li>
                        <li><Link href="/youtube-reklama">YouTube reklama</Link></li>
                        <li><Link href="/cenove-porovnavace">Cenové porovnávače</Link></li>
                        <li><Link href="/analyza-webu">Webová analytika</Link></li>
                    </ul>
                </div>

                <div className={styles.column}>
                    <h3>Spoločnosť</h3>
                    <ul className={styles.linkList}>
                        <li><Link href="/tim-starbomedia">O nás</Link></li>
                        <li><Link href="/preco-starbomedia">Prečo Starbomedia</Link></li>
                        <li><Link href="/kariera">Kariéra</Link></li>
                        <li><Link href="/referencie-2">Referencie</Link></li>
                        <li><Link href="/slovnik-pojmov">Slovník pojmov</Link></li>
                        <li><Link href="/kontakt">Kontakt</Link></li>
                    </ul>
                </div>

                <div className={styles.column}>
                    <h3>Kontakt</h3>
                    <div className={styles.contactInfo}>
                        <p>
                            <span className={styles.contactLabel}>Email</span>
                            <a href="mailto:marketing@starbomedia.sk">marketing@starbomedia.sk</a>
                        </p>
                        <p>
                            <span className={styles.contactLabel}>Telefón</span>
                            <a href="tel:+421940782070">+421 940 782 070</a>
                        </p>
                        <p>
                            <span className={styles.contactLabel}>Adresa</span>
                            <span>Dlhá nad Váhom 268</span>
                        </p>
                    </div>
                </div>
            </div>

            <div className={`container ${styles.bottom}`}>
                <div className={styles.copyright}>
                    © {currentYear} Starbo Media s.r.o.
                    <span style={{ margin: '0 0.5rem' }}>•</span>
                    <Link href="/ochrana-osobnych-udajov">Ochrana súkromia</Link>
                    <span style={{ margin: '0 0.5rem' }}>•</span>
                    <Link href="/ochrana-osobnych-udajov#cookies">Nastavenie cookies</Link>
                    <span style={{ margin: '0 0.5rem' }}>•</span>
                    <span className={styles.profiles}>
                        Nájdete nás aj na{' '}
                        <a href="https://clutch.co/profile/starbomedia" target="_blank" rel="noopener">Clutch</a>,{' '}
                        <a href="https://www.sortlist.com/agency/starbomedia" target="_blank" rel="noopener">Sortlist</a> a{' '}
                        <a href="https://www.pickanagency.com/agencies/starbomedia" target="_blank" rel="noopener">pickanagency</a>
                    </span>
                </div>

                <div className={styles.socials}>
                    <a href="https://www.facebook.com/starbomedia" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Facebook">
                        <Facebook size={18} />
                    </a>
                    <a href="https://www.linkedin.com/company/starbomedia/" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
                        <Linkedin size={18} />
                    </a>
                    <a href="https://www.youtube.com/channel/UCZeUHI4vR7ilgW3nfPYY6TA" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="YouTube">
                        <Youtube size={18} />
                    </a>
                    <a href="https://twitter.com/starbomedia" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Twitter">
                        <Twitter size={18} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
