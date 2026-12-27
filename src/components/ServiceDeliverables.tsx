import type { ReactNode } from 'react';
import styles from './ServiceDeliverables.module.css';

export type Deliverables = {
    id: string;
    title: string;
    intro: ReactNode;
    items: { t: string; d: ReactNode; list?: string[]; after?: ReactNode }[];
    outro?: ReactNode;
    /** Tri stĺpce pre krátke body bez zoznamov. */
    compact?: boolean;
};

/** Čo klient dostane: výstupy a čo obsahujú. */
export default function ServiceDeliverables({ data }: { data: Deliverables }) {
    return (
        <section id={data.id} className={styles.wrap}>
            <h2>{data.title}</h2>
            <p className={styles.intro}>{data.intro}</p>
            <div className={data.compact ? styles.compact : styles.grid}>
                {data.items.map((x) => (
                    <div key={x.t} className={styles.item}>
                        <h3>{x.t}</h3>
                        <p>{x.d}</p>
                        {x.list && <ul>{x.list.map((l) => <li key={l}>{l}</li>)}</ul>}
                        {x.after && <p>{x.after}</p>}
                    </div>
                ))}
            </div>
            {data.outro && <p className={styles.outro}>{data.outro}</p>}
        </section>
    );
}
