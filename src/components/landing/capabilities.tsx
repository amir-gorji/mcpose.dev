import styles from './capabilities.module.css';

const CAPABILITIES = [
  {
    title: 'Identify',
    description:
      'Resolve an identity once per HTTP session and stamp it on every request. Delegation chains carry the agents that the caller says handed off the call.',
  },
  {
    title: 'Authorize',
    description:
      'Deny by default. Role rules, sensitivity tiers, and per-session call budgets decide which tools and prompts an identity may use.',
  },
  {
    title: 'Require consent',
    description:
      'Put a fail-closed gate in front of calls for GDPR and CCPA workflows. Your application resolves consent. Anything but true refuses the call.',
  },
  {
    title: 'Shape',
    description:
      'Allow only the tools you list, add local ones, sanitize the catalog, strip request metadata, and transform results before they reach the client.',
  },
  {
    title: 'Record',
    description:
      'Chain tool and prompt calls, refusals included, into a tamper-evident audit trail. A signed replay manifest seals each HTTP session.',
  },
  {
    title: 'Verify and operate',
    description:
      'Verify a trail with the signing secret, check its consistency in CI, export OpenTelemetry spans, and resume HTTP sessions after a restart with Redis or Postgres.',
  },
] as const;

export default function Capabilities() {
  return (
    <section aria-label="Capabilities" className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.heading}>
          One control point for MCP.
        </h2>
        <p className={styles.lede}>
          Every tool call, prompt fetch, and resource read passes through the proxy. Turn on the controls you need.
        </p>
      </div>

      <div className={styles.grid}>
        {CAPABILITIES.map((cap) => (
          <div key={cap.title} className={styles.card}>
            <h3 className={styles.cardTitle}>{cap.title}</h3>
            <p className={styles.cardText}>{cap.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
