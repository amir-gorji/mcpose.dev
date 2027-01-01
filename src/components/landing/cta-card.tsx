import Link from 'next/link';
import styles from './cta-card.module.css';

export default function CtaCard() {
  return (
    <section aria-label="Get started" className={styles.section}>
      <div className={styles.card}>
        <h2 className={styles.heading}>Start with one upstream.</h2>
        <p className={styles.lede}>
          Put a proxy in front of it, list the tools that may exist, then add identity, policy, and audit where you need them.
        </p>
        <div className={styles.action}>
          <Link
            href="/docs/v3/getting-started/quick-start/"
            className="btn btn-primary"
          >
            Build your first proxy
          </Link>
        </div>
      </div>
    </section>
  );
}
