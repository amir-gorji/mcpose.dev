import Link from 'next/link';
import CopyButton from '@/components/copy-button';
import { SITE } from '@/lib/site';
import styles from './two-parts.module.css';

const PARTS = [
  {
    name: 'mcpose',
    status: `Stable, ${SITE.published.core}`,
    lede: 'A proxy that you write in TypeScript, for many callers and many servers.',
    points: [
      'Allows or refuses a call, by identity, role, and consent. Nothing waits.',
      'Redacts and shapes results with middleware.',
      'Records tool and prompt calls in an HMAC chain over HTTP, which the signing secret verifies.',
      'Needs Node.js 20 or newer.',
    ],
    install: SITE.installCommand,
    installLabel: 'Install command of mcpose',
    href: '/docs/v3/getting-started/quick-start/',
    action: 'Build your first proxy',
  },
  {
    name: '@mcpose/hold',
    status: `Experimental, ${SITE.published.hold}`,
    lede: 'A command in front of one MCP server, for calls that are hard to undo.',
    points: [
      'Holds a call until an approver says yes, and limits what adds up over time.',
      'Governs only tool calls that go through it, on one host.',
      'The same operating-system user is no boundary: a hold then protects against a misled model, and not against a hostile program.',
      'Stores arguments and results in clear. Needs Node.js 22.13 or newer.',
    ],
    install: SITE.holdInstallCommand,
    installLabel: 'Install command of @mcpose/hold',
    href: '/docs/v3/hold/#known-limits',
    action: 'Read its known limits',
  },
] as const;

export default function TwoParts() {
  return (
    <section aria-label="Two parts" className={styles.section}>
      <h2 className={styles.heading}>One stable part. One experiment.</h2>
      <p className={styles.lede}>Each works without the other. Choose by what you need.</p>

      <div className={styles.grid}>
        {PARTS.map((part) => (
          <div key={part.name} className={styles.card}>
            <div className={styles.titleRow}>
              <h3 className={styles.name}>{part.name}</h3>
              <span className="tag">{part.status}</span>
            </div>
            <p className={styles.cardLede}>{part.lede}</p>
            <ul className={styles.points}>
              {part.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className={styles.install}>
              <code className={styles.installCode} tabIndex={0} role="region" aria-label={part.installLabel}>
                {part.install}
              </code>
              <CopyButton text={part.install} />
            </div>
            <Link href={part.href} className="btn btn-secondary">
              {part.action}
            </Link>
          </div>
        ))}
      </div>

      <p className={styles.evidence}>
        The tests of @mcpose/hold 0.1.0 kill it in the middle of a call, change its trail, and run 24 attacks, each beside an honest use that must still work. None of them ran against a production server, with a live model, or by somebody from outside the project.{' '}
        <Link href="/docs/v3/hold/evidence/" className={styles.evidenceLink}>
          See the results
        </Link>
      </p>
    </section>
  );
}
