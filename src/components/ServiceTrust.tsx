import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ReviewBadge } from './GoogleReviews';
import { CLIENTS } from '../data/clients';
import { PRICES } from '../data/pricing';
import styles from './ServiceTrust.module.css';

type Props = {
    /** Adresa služby v cenníku (`href` v data/pricing). Bez zhody sa ukáže, že cenu určíme podľa rozsahu. */
    priceFor: string;
    /** Označenie služby v data/clients. Bez neho sa ukáže všeobecný výber klientov. */
    clientService?: string;
};

export default function ServiceTrust({ priceFor, clientService }: Props) {
    const price = PRICES.find((p) => p.href === priceFor);
    const clients = clientService ? CLIENTS.filter((c) => c.services.includes(clientService)) : CLIENTS;

    return (
        <section className={styles.wrap} aria-label="Cena a referencie">
            <div className={styles.box}>
                <h2 className={styles.heading}>Koľko to stojí</h2>
                <p className={styles.price}>{price ? price.cena : 'Podľa rozsahu'}</p>
                <p className={styles.text}>
                    {price
                        ? 'Je to orientačná cena, od ktorej začíname. Konečná závisí od rozsahu práce a môže vyjsť inak. Presnú sumu dohodneme vopred.'
                        : 'Cena závisí od toho, čo všetko má spolupráca pokryť. Presnú sumu dohodneme vopred.'}
                </p>
                <Link href="/cennik" className={styles.link}>
                    Pozrieť cenník <ArrowRight size={16} aria-hidden="true" />
                </Link>
            </div>
            <div className={styles.box}>
                <h2 className={styles.heading}>{clientService ? 'Pre koho to robíme' : 'S kým pracujeme'}</h2>
                <ul className={styles.clients}>
                    {clients.map((c) => (
                        <li key={c.name}>{c.name}</li>
                    ))}
                </ul>
                <ReviewBadge />
                <Link href="/referencie-2" className={styles.link}>
                    Všetky referencie <ArrowRight size={16} aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}
