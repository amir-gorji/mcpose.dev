import Link from 'next/link';
import HeroInteractive from './hero-interactive';
import styles from './mesh-section.module.css';

export default function ProxySection() {
  return (
    <section aria-label="The stable proxy" className={styles.section}>
      <div className={styles.card}>
        <div className={styles.copyCol}>
          <h2 className={styles.heading}>The stable proxy: one pipeline for your rules.</h2>
          <p className={styles.subheading}>
            mcpose 3.x stands between MCP clients and upstream servers.
          </p>
          <p className={styles.description}>
            It identifies who is calling, decides what they may do, changes the result where you want that, and records the call. The upstream stays unchanged. Redaction is one step among several.
          </p>
          <div className={styles.actionRow}>
            <Link href="/docs/v3/concepts/proxy-model/" className="btn btn-secondary">
              How the proxy works
            </Link>
          </div>
        </div>
        <HeroInteractive />
      </div>
    </section>
  );
}
