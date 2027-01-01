import Link from 'next/link';
import styles from './packages-table.module.css';

interface PackageItem {
  readonly name: string;
  /* As the README of the library says it. */
  readonly status: string;
  readonly path: string;
  readonly description: string;
}

const PACKAGES: readonly PackageItem[] = [
  {
    name: 'mcpose',
    status: 'Stable',
    path: '/docs/v3/packages/mcpose/',
    description: 'Proxy core: pipeline, transports, identity, and mesh.',
  },
  {
    name: '@mcpose/audit',
    status: 'Stable',
    path: '/docs/v3/packages/audit/',
    description: 'Tamper-evident event chain and signed replay manifests.',
  },
  {
    name: '@mcpose/policy',
    status: 'Stable',
    path: '/docs/v3/packages/policy/',
    description: 'Deny-by-default role rules, sensitivity tiers, and call budgets.',
  },
  {
    name: '@mcpose/consent',
    status: 'Stable',
    path: '/docs/v3/packages/consent/',
    description: 'Fail-closed consent gate, resolved by your application.',
  },
  {
    name: '@mcpose/dlp',
    status: 'New',
    path: '/docs/v3/packages/dlp/',
    description: 'Built-in PII and secret detection, result redaction, and an egress guard.',
  },
  {
    name: '@mcpose/testing',
    status: 'Stable',
    path: '/docs/v3/packages/testing/',
    description: 'Compliance assertions for CI.',
  },
  {
    name: '@mcpose/otel',
    status: 'Preview',
    path: '/docs/v3/packages/otel/',
    description: 'OpenTelemetry spans from proxy telemetry.',
  },
  {
    name: '@mcpose/store-redis',
    status: 'Beta',
    path: '/docs/v3/packages/store-redis/',
    description: 'Session resume and SSE replay on Redis.',
  },
  {
    name: '@mcpose/store-postgres',
    status: 'Beta',
    path: '/docs/v3/packages/store-postgres/',
    description: 'Session resume and SSE replay on Postgres.',
  },
  {
    name: '@mcpose/hold',
    status: 'Experimental, 0.x',
    path: '/docs/v3/hold/',
    description: 'Stands on its own: holds risky tool calls for approval, limits them over time, and keeps a trail that a public key verifies.',
  },
] as const;

export default function PackagesTable() {
  return (
    <section aria-label="Packages" className={styles.section}>
      <h2 className={styles.heading}>Add capabilities as you need them.</h2>

      <p className={styles.lede}>
        Start with the proxy, and add audit, policy, consent, data-leak prevention, telemetry, and persistence. The hold is a command of its own.
      </p>

      {/* Desktop table */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Package</th>
              <th className={styles.th}>Status</th>
              <th className={styles.th}>Description</th>
            </tr>
          </thead>
          <tbody>
            {PACKAGES.map((pkg) => (
              <tr key={pkg.name} className={styles.tr}>
                <td className={styles.tdName}>
                  <Link href={pkg.path} className={styles.packageLink}>
                    {pkg.name}
                  </Link>
                </td>
                <td className={styles.tdStatus}>{pkg.status}</td>
                <td className={styles.tdDesc}>{pkg.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className={styles.mobileList}>
        {PACKAGES.map((pkg) => (
          <div key={pkg.name} className={styles.mobileCard}>
            <Link href={pkg.path} className={styles.packageLink}>
              {pkg.name}
            </Link>
            <p className={styles.mobileDesc}>
              {pkg.status}. {pkg.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
