export const plans = [
  { name: 'Starter', monthly: 0, yearly: 0, description: 'For personal sites, prototypes, and learning the release workflow.', features: ['One workspace', 'Git-style previews', 'Basic traffic summaries'] },
  { name: 'Pro', monthly: 24, yearly: 20, description: 'For teams running applications and shipping changes together.', features: ['Shared workspaces', 'Branch controls', 'Extended observability'] },
  { name: 'Enterprise', monthly: null, yearly: null, description: 'For organizations with governance and support requirements.', features: ['Policy administration', 'Access reviews', 'Architecture reviews'] },
] as const

export const comparison = [
  { title: 'Compute', rows: [['Execution memory', '512 MB', '2 GB', 'Configurable'], ['Execution regions', 'One', 'Multiple', 'Policy-based']] },
  { title: 'Storage', rows: [['Object storage', '1 GB', '25 GB', 'Custom'], ['Key-value data', 'Shared', 'Dedicated', 'Custom']] },
  { title: 'Delivery network', rows: [['Edge routing', 'Included', 'Included', 'Policy-based'], ['Cache controls', 'Basic', 'Extended', 'Custom rules']] },
  { title: 'Analytics', rows: [['Traffic reports', '7 days', '30 days', '90 days'], ['Project breakdown', 'Included', 'Included', 'Included']] },
  { title: 'Build and deploy', rows: [['Parallel builds', '1', '3', 'Custom'], ['Deployment previews', 'Included', 'Included', 'Included']] },
  { title: 'Security', rows: [['Environment protection', 'Basic', 'Team rules', 'Organization policy'], ['Access reviews', '—', '—', 'Included']] },
  { title: 'Observability', rows: [['Runtime logs', '24 hours', '7 days', 'Custom'], ['Trace sampling', '—', 'Included', 'Custom']] },
] as const

export const faqs = [
  ['Are these real prices?', 'No. The prices and quotas illustrate how a cloud platform could present plans. There is no checkout or billing.'],
  ['What changes when I switch to yearly billing?', 'The Pro card shows a lower monthly equivalent and the total for a twelve-month term. Starter stays free in both views.'],
  ['Can I try the console without a plan?', 'Yes. Use the demo account to open a local workspace and create simulated projects and resources.'],
  ['Can I connect a repository or payment method?', 'The demo uses built-in templates and local state. It has no repository, deployment, or payment integrations.'],
] as const
