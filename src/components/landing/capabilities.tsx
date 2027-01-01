import styles from './capabilities.module.css';

/* `parts` says which part of mcpose does it. Each sentence about the hold has a
   row in docs/hold/claims.md of the library, and must not say more than it. */
const STABLE = 'mcpose 3.x, stable';
const HOLD = '@mcpose/hold, experimental';
const DLP = '@mcpose/dlp, new';

const CAPABILITIES = [
  {
    title: 'Decide',
    description:
      'List the tools that may exist. Any other tool is neither offered nor called, also one that the server adds later.',
    parts: [STABLE, HOLD],
  },
  {
    title: 'Hold',
    description:
      'A call that needs approval is not sent before somebody approved it. An approval is for one exact call, and sends one call at most.',
    parts: [HOLD],
  },
  {
    title: 'Limit',
    description:
      'Cap what an agent can spend, delete, or send in a window of time. The total goes on over several processes and restarts.',
    parts: [HOLD],
  },
  {
    title: 'Prove',
    description:
      'A call that changes something is recorded before it is sent. Others can check the exported trail offline with your public key.',
    parts: [HOLD],
  },
  {
    title: 'Identify and authorize',
    description:
      'Resolve who is calling over HTTP. Role rules, call budgets for each session, and consent decide what they may do, and an audit trail records it.',
    parts: [STABLE],
  },
  {
    title: 'Redact and shape',
    description:
      'Redact the personal data and secrets that built-in detectors find in tool results, and change results and the tool catalog before the client sees them.',
    parts: [STABLE, DLP],
  },
] as const;

export default function Capabilities() {
  return (
    <section aria-label="Capabilities" className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.heading}>
          Decide, hold, limit, and prove.
        </h2>
        <p className={styles.lede}>
          Each control works on the calls that go through mcpose. The label says which part has it.
        </p>
      </div>

      <div className={styles.grid}>
        {CAPABILITIES.map((cap) => (
          <div key={cap.title} className={styles.card}>
            <h3 className={styles.cardTitle}>{cap.title}</h3>
            <p className={styles.cardText}>{cap.description}</p>
            <div className={styles.parts}>
              {cap.parts.map((part) => (
                <span key={part} className="tag">{part}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
