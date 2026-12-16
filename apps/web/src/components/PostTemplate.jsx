import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { getPostView } from '@/data/postView';
import styles from './PostTemplate.module.css';

function Value({ value }) {
    if (Array.isArray(value)) {
        return value.map((item, index) => <p key={index}><Value value={item} /></p>);
    }
    if (!value || typeof value !== 'object') return value;
    const text = value.href
        ? <a href={value.href} target="_blank" rel="noopener noreferrer">{value.text}</a>
        : value.text;
    return (
        <>
            {value.tone ? <span className={styles.badge}>{text}</span> : text}
            {value.note && ` (${value.note})`}
        </>
    );
}

function DataTable({ columns, rows }) {
    return (
        <div className={styles.tableWrap}>
            <table className={styles.facts}>
                <thead>
                    <tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr>
                </thead>
                <tbody>
                    {rows.map(([label, ...cells], index) => (
                        <tr key={index}>
                            <th scope="row"><Value value={label} /></th>
                            {cells.slice(0, columns.length - 1).map((cell, i) => (
                                <td key={i}><Value value={cell} /></td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function ExamStage({ stage }) {
    return (
        <section className={styles.stage}>
            <h3>{stage.name}</h3>
            {stage.rows ? (
                <table>
                    <thead>
                        <tr><th scope="col">Subject</th><th scope="col">Marks</th></tr>
                    </thead>
                    <tbody>
                        {stage.rows.map(([subject, marks]) => (
                            <tr key={subject}><td>{subject}</td><td>{marks}</td></tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p><Value value={stage.description} /></p>
            )}
            {(stage.total || stage.note) && (
                <div className={styles.total}>
                    {stage.total && <span>Total</span>}
                    <Value value={stage.total || stage.note} />
                </div>
            )}
        </section>
    );
}

function Answer({ item }) {
    if (item.table) {
        const { columns, headers, rows } = item.table;
        return <DataTable columns={columns || headers} rows={rows} />;
    }
    if (Array.isArray(item.a)) {
        const List = item.ordered ? 'ol' : 'ul';
        return <List>{item.a.map((line, index) => <li key={index}><Value value={line} /></li>)}</List>;
    }
    return <p><Value value={item.a} /></p>;
}

export default function PostTemplate({ post, cat, group, postMeta }) {
    const view = getPostView(post, postMeta, group, cat.name);
    return (
        <div className={styles.wrapper}>
            <Helmet>
                <title>{`${view.title} | ${cat.name} | RojgarPath`}</title>
                <meta name="description" content={view.overview} />
            </Helmet>
            <article className={styles.post}>
                <header className={styles.hero}>
                    <nav aria-label="Breadcrumb">
                        <Link to="/">Home</Link> / <Link to={`/jobs/${cat.slug}`}>{cat.name}</Link> / <b>{group}</b>
                    </nav>
                    <h1>{view.title}</h1>
                    {view.tags.length > 0 && (
                        <div className={styles.chips}>
                            {view.tags.map(tag => <span key={tag}>{tag}</span>)}
                        </div>
                    )}
                </header>
                <div className={styles.body}>
                    <div>
                        {view.overview && <p className={styles.description}>{view.overview}</p>}
                        {view.cycle && (
                            <p className={styles.reference}>
                                Exam reference · <a href={view.source} target="_blank" rel="noopener noreferrer">{view.cycle}</a>
                                {view.portal && view.portal !== view.source && (
                                    <> · <a href={view.portal} target="_blank" rel="noopener noreferrer">Recruitment portal</a></>
                                )}
                            </p>
                        )}
                    </div>
                    {view.facts.length > 0 && (
                        <section>
                            <h2>Quick Facts: {postMeta.title}</h2>
                            <DataTable columns={['Field', 'Details']} rows={view.facts} />
                        </section>
                    )}
                    {view.stages.length > 0 && (
                        <section>
                            <h2>Exam Pattern</h2>
                            <div className={styles.stages}>
                                {view.stages.map(stage => <ExamStage key={stage.name} stage={stage} />)}
                            </div>
                        </section>
                    )}
                    {view.notices.map(notice => (
                        <div key={notice.title} className={styles.notice}>
                            <strong>{notice.title}</strong>
                            <p>{notice.content}</p>
                        </div>
                    ))}
                    {view.images.map(image => (
                        <figure key={image.src}>
                            <img src={image.src} alt={image.alt || ''} loading="lazy"
                                onError={event => { event.currentTarget.closest('figure').hidden = true; }} />
                            {image.caption && <figcaption>{image.caption}</figcaption>}
                        </figure>
                    ))}
                    {view.questions.length > 0 && (
                        <section>
                            <h2>Frequently Asked Questions</h2>
                            {view.questions.map((item, index) => (
                                <details className={styles.question} key={item.q} open={index === 0}>
                                    <summary>{item.q}</summary>
                                    <div className={styles.answer}><Answer item={item} /></div>
                                </details>
                            ))}
                        </section>
                    )}
                    {view.source ? (
                        <footer className={styles.footer}>
                            <a className={styles.button} href={view.portal || view.source} target="_blank" rel="noopener noreferrer">
                                For Brief Syllabus &amp; Official Links Go Here <span aria-hidden="true">→</span>
                            </a>
                        </footer>
                    ) : postMeta.syllabus?.length > 0 && (
                        <details className={styles.footer}>
                            <summary className={styles.button}>View Syllabus &amp; Resources</summary>
                            <div className={styles.notice}>
                                <h3>Syllabus</h3>
                                <Answer item={{ a: postMeta.syllabus }} />
                                {postMeta.resources?.length > 0 && (
                                    <>
                                        <h3>Resources</h3>
                                        <Answer item={{ a: postMeta.resources }} />
                                    </>
                                )}
                            </div>
                        </details>
                    )}
                </div>
            </article>
        </div>
    );
}
