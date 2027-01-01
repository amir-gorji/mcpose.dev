export type PresetId = 'policy' | 'audit' | 'filter' | 'mesh' | 'transform';

export interface PresetData {
  readonly id: PresetId;
  readonly label: string;
  readonly heading: string;
  readonly request: string;
  readonly before: readonly string[];
  readonly after: readonly string[];
  readonly explanation: string;
  readonly guideUrl: string;
  readonly codeSnippet: string;
  readonly secondaryAction?: {
    readonly label: string;
    readonly request: string;
    readonly result: string;
    readonly explanation: string;
  };
}

export const PRESETS: readonly PresetData[] = [
  {
    id: 'policy',
    label: 'Authorize',
    heading: 'Authorize by role',
    request: 'delete_index({ name: "accounts" })',
    before: ['Identity role: analyst', 'Tool: delete_index'],
    after: ['Policy decision: deny', 'POLICY_DENIED · upstream not called'],
    explanation:
      'No rule allows this role to call delete_index, so the call is rejected. Audit sits outside the gate and records the refusal.',
    guideUrl: '/docs/v3/packages/policy/',
    codeSnippet: `const policy = createPolicyMiddleware({
  rules: [{
    id: 'analyst-read',
    effect: 'allow',
    roles: ['analyst'],
    tools: ['search', 'summary'],
  }],
});
// In ProxyOptions: gate inside, observer outside.
toolMiddleware: [policy.middleware, audit.middleware]`,
  },
  {
    id: 'audit',
    label: 'Audit',
    heading: 'Keep the evidence',
    request: 'search({ query: "account" })',
    before: ['Identity role: analyst', 'Tool: search'],
    after: ['Response returned', 'Audit event recorded'],
    explanation:
      'The event joins an HMAC chain. A signed replay manifest covers the session when the HTTP session closes.',
    guideUrl: '/docs/v3/packages/audit/',
    codeSnippet: `// In ProxyOptions:
toolMiddleware: [policy.middleware, audit.middleware],
promptMiddleware: [policy.promptMiddleware, audit.promptMiddleware]
// In the HTTP proxy lifecycle options:
onSessionClosed: async (id) => {
  await audit.closeSession(id);
}`,
  },
  {
    id: 'filter',
    label: 'Filter tools',
    heading: 'Shape the tool catalog',
    request: 'tools/list',
    before: ['Tool: search', 'Tool: delete_document'],
    after: ['Visible: search', 'Hidden: delete_document'],
    explanation:
      'Only search is on the list of allowed tools. Any other tool is hidden, also one that the upstream adds later.',
    guideUrl: '/docs/v3/concepts/allowed-tools/',
    secondaryAction: {
      label: 'Try hidden call',
      request: 'delete_document({ id: "doc-123" })',
      result: 'TOOL_HIDDEN · upstream not called',
      explanation:
        'A direct call to delete_document is rejected with TOOL_HIDDEN before reaching the upstream.',
    },
    codeSnippet: `await startProxy(upstream, {
  name: 'docs-proxy',
  allowedTools: ['search'],
});`,
  },
  {
    id: 'mesh',
    label: 'Connect servers',
    heading: 'Connect named upstreams',
    request: 'docs__search({ query: "deployment" })',
    before: ['Upstream: docs / search', 'Upstream: crm / lookup'],
    after: [
      'docs__search -> docs / search',
      'crm__lookup -> crm / lookup',
    ],
    explanation:
      'Backend keys are part of the public tool name. The selected call routes to docs.',
    guideUrl: '/docs/v3/concepts/mesh/',
    codeSnippet: `await startHttpProxy(
  { docs: docsClient, crm: crmClient },
  {
    name: 'workspace-proxy',
    allowedTools: ['docs__search', 'crm__lookup'],
    toolMiddleware: [policy.middleware, audit.middleware],
  },
  { resolveIdentity, validateSession, onSessionClosed: audit.closeSession },
);`,
  },
  {
    id: 'transform',
    label: 'Transform',
    heading: 'Transform a response',
    request: 'search({ query: "account" })',
    before: ['Account: demo@example.test'],
    after: ['Account: [REDACTED]'],
    explanation:
      'Redaction is one example of a transformer. Others add context, reshape content, or drop fields.',
    guideUrl: '/docs/v3/recipes/transform-responses/',
    codeSnippet: `const redact: ToolMiddleware = async (req, next) =>
  mapToolResult(await next(req), {
    onText: (block) => ({
      ...block,
      text: block.text.replace(/demo@example\\.test/g, '[REDACTED]'),
    }),
    onOther: () => null,
    onStructured: () => undefined,
  });
// In ProxyOptions: transformer inside, observer outside.
toolMiddleware: [redact, audit.middleware]`,
  },
] as const;
