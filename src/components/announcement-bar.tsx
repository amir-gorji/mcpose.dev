import Link from 'next/link';
import styles from './announcement-bar.module.css';

export default function AnnouncementBar() {
  return (
    <div className={styles.bar}>
      <span className={styles.kicker}>@mcpose/hold 0.1.0</span>
      <span className={styles.textDesktop}>
        Experimental: hold a risky tool call until a person says yes.
      </span>
      <span className={styles.textMobile}>
        Experimental.
      </span>
      <Link href="/docs/v3/hold/" className={styles.link}>
        <span className={styles.textDesktop}>See what it does →</span>
        <span className={styles.textMobile}>See it →</span>
      </Link>
    </div>
  );
}
