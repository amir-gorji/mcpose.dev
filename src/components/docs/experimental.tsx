import Link from 'next/link';
import Note from '@/components/docs/note-card';
import styles from '@/components/docs/docs-article.module.css';

/* The one label every @mcpose/hold page carries, so its wording cannot drift. */
const Experimental = () => (
  <Note kicker="Experimental · 0.x">
    Anything in @mcpose/hold may change between releases, the format of the audit trail included. Read the{' '}
    <Link href="/docs/v3/hold/#known-limits" className={styles.link}>
      known limits
    </Link>{' '}
    before you rely on it.
  </Note>
);

export default Experimental;
