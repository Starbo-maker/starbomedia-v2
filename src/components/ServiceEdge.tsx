import type { ReactNode } from 'react';
import styles from './ServiceEdge.module.css';

export type Edge = {
    title: string;
    intro: ReactNode;
    /** Podmienka, bez ktorej hlavné tvrdenie neplatí. */
    note?: ReactNode;
    points: { t: string; d: ReactNode }[];
    example: { label: string; numbers: { n: string; t: string }[]; text: ReactNode };
};

/** Čím sa odlišujeme: konkrétny spôsob práce a doložený príklad. */
export default function ServiceEdge({ edge }: { edge: Edge }) {
    return (
        <section className={styles.wrap}>
            <h2>{edge.title}</h2>
            <p className={styles.intro}>{edge.intro}</p>
            {edge.note && <p className={styles.note}>{edge.note}</p>}
            <div className={styles.points}>
                {edge.points.map((p) => (
                    <div key={p.t}>
                        <h3>{p.t}</h3>
                        <p>{p.d}</p>
                    </div>
                ))}
            </div>
            <div className={styles.example}>
                <p className={styles.label}>{edge.example.label}</p>
                <div className={styles.numbers}>
                    {edge.example.numbers.map((x) => (
                        <div key={x.t}>
                            <strong>{x.n}</strong>
                            <span>{x.t}</span>
                        </div>
                    ))}
                </div>
                <p className={styles.text}>{edge.example.text}</p>
            </div>
        </section>
    );
}
