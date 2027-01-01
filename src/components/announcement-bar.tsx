import Link from 'next/link';
import styles from './announcement-bar.module.css';

export default function AnnouncementBar() {
  return (
    <div className={styles.bar}>
      <span className={styles.kicker}>mcpose 3.2.0</span>
      <span className={styles.textDesktop}>
        Run a closed proxy: only the tools you list exist for the client.
      </span>
      <span className={styles.textMobile}>
        Closed proxies.
      </span>
      <Link href="/docs/v3/migration/upgrade-to-3-2/" className={styles.link}>
        <span className={styles.textDesktop}>Explore what’s new →</span>
        <span className={styles.textMobile}>What’s new →</span>
      </Link>
    </div>
  );
}
