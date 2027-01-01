import Link from 'next/link';
import styles from './cta-card.module.css';

export default function CtaCard() {
  return (
    <section aria-label="Get started" className={styles.section}>
      <div className={styles.card}>
        <h2 className={styles.heading}>Start by watching one server.</h2>
        <p className={styles.lede}>
          @mcpose/hold is experimental. It starts in observe mode, which holds and refuses nothing, and shows what your agent did. For rules on many callers and servers, build a proxy.
        </p>
        <div className={styles.action}>
          <Link href="/docs/v3/hold/quick-start/" className="btn btn-primary">
            Try the hold
          </Link>
          <Link href="/docs/v3/getting-started/quick-start/" className="btn btn-secondary">
            Build a proxy
          </Link>
        </div>
        <p className={styles.direction}>
          Whether the hold goes on depends on people who run it.{' '}
          <Link href="/docs/v3/project/direction/" className={styles.directionLink}>
            Read where mcpose is going
          </Link>
        </p>
      </div>
    </section>
  );
}
