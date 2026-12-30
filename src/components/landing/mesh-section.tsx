'use client';

import styles from './mesh-section.module.css';

const MESH_ROWS = [
  { tool: 'docs__search', target: 'Docs upstream / search' },
  { tool: 'crm__lookup', target: 'CRM upstream / lookup' },
  { tool: 'files__read', target: 'Files upstream / read' },
] as const;

export default function MeshSection() {
  const handleExploreMesh = (e: React.MouseEvent) => {
    e.preventDefault();
    const meshTab = document.getElementById('tab-mesh');
    if (meshTab) {
      meshTab.click();
    }
    const exploreSection = document.getElementById('explore');
    if (exploreSection) {
      exploreSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = '#explore';
    }
  };

  return (
    <section aria-label="Multi-server mesh" className={styles.section}>
      <div className={styles.card}>
        <div className={styles.copyCol}>
          <h2 className={styles.heading}>Many upstreams. One audit trail.</h2>
          <p className={styles.subheading}>
            Named upstreams share one MCP endpoint, one pipeline, and one set of rules.
          </p>
          <p className={styles.description}>
            Put docs, CRM, and file servers behind one mesh. Write identity, policy, and audit once instead of once per server. An upstream that fails drops out of the tool list and the others stay available.
          </p>
          <div className={styles.actionRow}>
            <a
              href="#explore"
              className="btn btn-secondary"
              onClick={handleExploreMesh}
            >
              Explore the mesh example
            </a>
          </div>
        </div>

        <div className={styles.tableCol}>
          {MESH_ROWS.map((row) => (
            <div key={row.tool} className={styles.meshRow}>
              <span className={styles.toolName}>{row.tool}</span>
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
              <span className={styles.upstreamTarget}>{row.target}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
