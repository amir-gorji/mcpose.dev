import styles from './held-call.module.css';

/* One held call, step by step. The values are from a real run of the hold
   quick start; the docs page carries the full terminal output. */
const FIELDS = [
  ['tool', 'volume_delete'],
  ['arguments', '{"id":"vol-2"}'],
  ['identity', 'local/agent'],
  ['rule', 'tools.volume_delete'],
] as const;

export default function HeldCall() {
  return (
    <figure className={styles.figure}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.holdId}>HOLD H-RK74-QTMA-GGH7</span>
          <span className="tag">Experimental</span>
        </div>
        <ol className={styles.steps}>
          <li className={styles.step}>
            <span className={styles.stepTitle}>An agent asks to delete a volume</span>
            <dl className={styles.fields}>
              {FIELDS.map(([name, value]) => (
                <div key={name} className={styles.field}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </li>
          <li className={`${styles.step} ${styles.waiting}`}>
            <span className={styles.stepTitle}>The call waits, and nothing is sent</span>
            <span className={styles.mono}>Approve exactly this call? [y/N] y</span>
          </li>
          <li className={styles.step}>
            <span className={styles.stepTitle}>Dana approved, so it is sent once</span>
            <span className={styles.mono}>deleted vol-2</span>
          </li>
          <li className={styles.step}>
            <span className={styles.stepTitle}>Others can check the record</span>
            <span className={styles.mono}>result&nbsp;&nbsp;VERIFIED up to seq 10</span>
          </li>
        </ol>
      </div>
      <figcaption className={styles.caption}>
        A tool call held by @mcpose/hold, from the quick start.
      </figcaption>
    </figure>
  );
}
