import Link from 'next/link';
import HeldCall from './held-call';
import styles from './hero.module.css';

export default function Hero() {
  return (
    <div className={styles.hero}>
      <div className={styles.copyCol}>
        <span className={styles.eyebrow}>Control for risky MCP tool calls</span>
        <h1 className={styles.headline}>
          Ask first. <span className={styles.headlineAccent}>Prove it after.</span>
        </h1>
        <p className={styles.lead}>
          Some tools of an AI agent delete, pay, or send. Put mcpose in front of the MCP server, decide which tool calls may run, and keep a record of the calls that went through it.
        </p>
        <p className={styles.lead}>
          The stable proxy allows or refuses a call. The experimental @mcpose/hold also holds a call until a person you named says yes.
        </p>
        <div className={styles.actions}>
          <Link href="/docs/v3/hold/quick-start/" className="btn btn-primary">
            Try a hold (experimental)
          </Link>
          <Link href="/docs/v3/getting-started/quick-start/" className="btn btn-secondary">
            Start with the stable proxy
          </Link>
        </div>
        <div className={styles.metadata}>
          Open source / MIT / TypeScript
        </div>
      </div>

      <div className={styles.visualCol}>
        <HeldCall />
      </div>
    </div>
  );
}
