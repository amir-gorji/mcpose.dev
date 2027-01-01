/* Single source of truth for site-wide strings, URLs, and package versions. */

export const PUBLISHED_V2 = {
  core: '2.1.1',
  audit: '2.0.3',
  testing: '2.0.3',
} as const;

export const PUBLISHED_V3 = {
  core: '3.2.0',
  policy: '1.0.2',
  consent: '1.0.1',
  dlp: '0.1.1',
  audit: '3.2.0',
  testing: '3.0.0',
  otel: '0.1.1',
  storeRedis: '0.1.1',
  storePostgres: '0.1.1',
  /* Experimental, and independent of the 3.x packages above. */
  hold: '0.1.0',
} as const;

export const SITE = {
  url: 'https://mcpose.dev',
  name: 'mcpose',
  title: 'mcpose | Control risky MCP tool calls, and prove what happened',
  description:
    'Decide which MCP tool calls an agent may make, and keep a record of them. mcpose 3.x is the stable proxy. @mcpose/hold, experimental, holds risky calls for approval.',
  github: 'https://github.com/amir-gorji/mcpose',
  githubSecurity: 'https://github.com/amir-gorji/mcpose/blob/main/SECURITY.md',
  npm: {
    core: 'https://www.npmjs.com/package/mcpose',
    policy: 'https://www.npmjs.com/package/@mcpose/policy',
    consent: 'https://www.npmjs.com/package/@mcpose/consent',
    dlp: 'https://www.npmjs.com/package/@mcpose/dlp',
    audit: 'https://www.npmjs.com/package/@mcpose/audit',
    testing: 'https://www.npmjs.com/package/@mcpose/testing',
    otel: 'https://www.npmjs.com/package/@mcpose/otel',
    storeRedis: 'https://www.npmjs.com/package/@mcpose/store-redis',
    storePostgres: 'https://www.npmjs.com/package/@mcpose/store-postgres',
    hold: 'https://www.npmjs.com/package/@mcpose/hold',
  },
  published: PUBLISHED_V3,
  publishedV2: PUBLISHED_V2,
  installCommand: 'npm install mcpose @modelcontextprotocol/sdk',
  holdInstallCommand:
    'npm install @mcpose/hold @modelcontextprotocol/server @modelcontextprotocol/client',
  versions: {
    current: 'v3',
    currentLabel: 'v3 Current',
    previous: 'v2',
    previousLabel: 'v2 Previous',
    coreTag: 'v3.x',
  },
  keywords: [
    'mcpose',
    'MCP',
    'Model Context Protocol',
    'MCP audit trail',
    'MCP governance',
    'MCP authorization',
    'human in the loop',
    'tool call approval',
    'policy',
    'RBAC',
    'consent',
    'compliance',
    'MCP proxy',
    'MCP gateway',
    'middleware',
    'tool filtering',
    'observability',
    'TypeScript',
  ],
  creator: 'Amir Gorji',
} as const;
