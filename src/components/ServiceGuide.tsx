import type { ReactNode } from 'react';
import styles from './ServiceGuide.module.css';

export type GuideTable = { head: string[]; rows: ReactNode[][]; note?: ReactNode };
export type GuideSection = {
    id: string;
    title: string;
    intro?: ReactNode[];
    steps?: { t: string; d: ReactNode }[];
    table?: GuideTable;
    bullets?: ReactNode[];
    outro?: ReactNode;
};

/** Vysvetľujúca časť stránky služby: čo to je, ako to funguje, koľko to stojí a kedy sa to neoplatí. */
export default function ServiceGuide({ sections }: { sections: GuideSection[] }) {
    return (
        <div className={styles.guide}>
            {sections.map((s) => (
                <section key={s.id} id={s.id} className={styles.section}>
                    <h2>{s.title}</h2>
                    {s.intro?.map((p, i) => <p key={i}>{p}</p>)}
                    {s.steps && (
                        <ol className={styles.steps}>
                            {s.steps.map((k) => (
                                <li key={k.t}>
                                    <strong>{k.t}</strong>
                                    <span>{k.d}</span>
                                </li>
                            ))}
                        </ol>
                    )}
                    {s.table && (
                        <>
                            <table className={styles.table}>
                                <thead>
                                    <tr>{s.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                                </thead>
                                <tbody>
                                    {s.table.rows.map((r, i) => (
                                        <tr key={i}>
                                            {r.map((c, j) =>
                                                j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j} data-label={s.table?.head[j]}>{c}</td>,
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {s.table.note && <p className={styles.note}>{s.table.note}</p>}
                        </>
                    )}
                    {s.bullets && <ul className={styles.bullets}>{s.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>}
                    {s.outro && <p>{s.outro}</p>}
                </section>
            ))}
        </div>
    );
}
