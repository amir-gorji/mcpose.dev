import Link from 'next/link';
import CopyButton from '@/components/copy-button';
import HeroInteractive from './hero-interactive';
import styles from './hero.module.css';

const INSTALL_CMD = 'npm install mcpose @modelcontextprotocol/sdk';

export default function Hero() {
  return (
    <div className={styles.hero}>
      <div className={styles.copyCol}>
        <span className={styles.eyebrow}>Audit, policy, and control plane for MCP</span>
        <h1 className={styles.headline}>
          Control MCP calls. <span className={styles.headlineAccent}>Prove what happened.</span>
        </h1>
        <p className={styles.lead}>
          mcpose is a proxy between MCP clients and upstream servers. It identifies who is calling, decides what they may do, and records the call in a tamper-evident audit trail. For teams running agents against regulated systems, or against MCP servers they do not own.
        </p>
        <div className={styles.actions}>
          <Link href="/docs/v3/getting-started/quick-start/" className="btn btn-primary">
            Get started
          </Link>
          <a href="#explore" className="btn btn-secondary">
            Follow a call
          </a>
        </div>
        <div className={styles.installBlock}>
          <code className={styles.installCode} tabIndex={0} role="region" aria-label="Install command">
            {INSTALL_CMD}
          </code>
          <CopyButton text={INSTALL_CMD} />
        </div>
        <div className={styles.metadata}>
          TypeScript library / MIT / stdio + HTTP
        </div>
      </div>

      <div className={styles.visualCol}>
        <HeroInteractive />
        <p className={styles.caption}>
          Each call is authorized, shaped, and recorded. The upstream stays unchanged.
        </p>
      </div>
    </div>
  );
}
