// Solution pages are generated from this file (src/pages/solutions/[slug].astro).
// Add a solution = add one object.

export const categories = [
  { id: 'ai', name: 'AI Systems', blurb: 'Agents and assistants that do real work, with guardrails you set.' },
  { id: 'software', name: 'Business Software', blurb: 'CRMs, portals and internal tools built around how you operate.' },
  { id: 'automation', name: 'Workflow Automation', blurb: 'The repetitive steps between your tools, handled for you.' },
  { id: 'data', name: 'Data & Integrations', blurb: 'Systems that share data instead of copy-paste.' },
  { id: 'apps', name: 'Custom Applications', blurb: 'Web apps, dashboards and tools that don’t exist yet.' },
];

export const solutions = [
  {
    slug: 'ai-agents',
    name: 'AI Agents',
    category: 'ai',
    short: 'Agents that answer, research and act, and ask before anything risky.',
    headline: ['AI that does the job.', 'Not just the demo.'],
    lead:
      'We build AI agents that sit inside your existing tools. They answer customers, research leads, draft replies and update your systems. Each one has a clear job, clear limits and a human approval step for anything that leaves the building.',
    problem: {
      title: 'Most AI projects stall after the demo',
      points: [
        'A chatbot that hallucinates prices is worse than no chatbot.',
        'Off-the-shelf agents can’t see your data, so they guess.',
        'Nobody knows what the agent did yesterday, or why.',
      ],
    },
    jobs: [
      {
        role: 'Support agent',
        runs: '24/7 on website, WhatsApp, email',
        touches: 'Helpdesk, order system, knowledge base',
        approval: 'Refunds, discounts, anything off-script',
        first: 'Answer “where is my order?” with live tracking data',
      },
      {
        role: 'Research agent',
        runs: 'Every new lead, within 60 seconds',
        touches: 'CRM, company registries, LinkedIn, website',
        approval: 'Nothing. It only reads and writes notes.',
        first: 'Build a one-page brief before your sales call',
      },
      {
        role: 'Inbox agent',
        runs: 'Every incoming email',
        touches: 'Gmail / Outlook, CRM, calendar',
        approval: 'Every outgoing reply until you trust it',
        first: 'Sort, label and draft replies to quote requests',
      },
    ],
    guardrails: [
      ['Read your knowledge base', 'Always'],
      ['Draft a reply', 'Always'],
      ['Send a reply to a customer', 'Ask first'],
      ['Issue a refund or discount', 'Ask first'],
      ['Delete records', 'Never'],
    ],
    how: [
      { title: 'Define the job', body: 'One agent, one job description: what it handles, which systems it touches and what needs your OK.' },
      { title: 'Ground it in your data', body: 'We connect it to your real sources, such as your help centre, product data and CRM, so it answers from facts.' },
      { title: 'Ship with a human in the loop', body: 'It starts in draft mode. As accuracy is proven, you decide what it may do on its own.' },
      { title: 'Log everything', body: 'Every conversation and action is logged and reviewable. You can always see what it did and why.' },
    ],
    run: {
      title: 'support-agent · ticket #4821',
      steps: [
        ['09:14:02', 'Message received', 'WhatsApp · “Where is my order 10482?”'],
        ['09:14:02', 'Intent classified', 'order_status · confidence 0.97'],
        ['09:14:03', 'Order looked up', 'Shop API → shipped, PostNL 3SABC…'],
        ['09:14:03', 'Tracking fetched', 'Out for delivery · ETA 14:00–16:00'],
        ['09:14:04', 'Reply sent', 'Within policy, no approval needed'],
        ['09:14:04', 'Logged to CRM', 'Contact timeline updated'],
      ],
      done: 'Resolved in 2.1s · no human needed',
    },
    caseId: 'support',
    stack: ['Claude', 'OpenAI', 'Gemini', 'Mistral', 'WhatsApp API', 'Supabase'],
    timeline: '1–3 weeks to first agent live',
    faq: [
      ['Which AI model do you use?', 'Whichever fits the job. We’re model-agnostic and often use different models for different steps, chosen on accuracy, cost and where your data may be processed.'],
      ['Will it make things up?', 'Agents answer from your data, and they hand over to a human when they aren’t sure. Anything with outside impact waits for approval until you decide otherwise.'],
      ['Where does our data go?', 'We default to EU-hosted infrastructure and providers that don’t train on your data. It’s documented per project.'],
    ],
  },
  {
    slug: 'custom-crm',
    name: 'Custom CRM Systems',
    category: 'software',
    short: 'A CRM shaped around your sales process, not the other way round.',
    headline: ['Your sales process.', 'Finally in one system.'],
    lead:
      'Off-the-shelf CRMs make you adapt to their model. We build CRMs around yours: your stages, your fields, your hand-offs between office, warehouse and field. Automation is built in from the first day.',
    problem: {
      title: 'When the CRM fights the business',
      points: [
        'Half the team lives in the CRM, the other half in spreadsheets.',
        'Every “simple” change needs a consultant and a higher tier.',
        'Per-seat pricing punishes you for growing.',
      ],
    },
    how: [
      { title: 'Map how you actually sell', body: 'We sit with sales, ops and finance and map every stage, field and hand-off that matters.' },
      { title: 'Start from a proven core', body: 'Contacts, companies, deals and tasks come from our own CRM foundation. Your budget goes into what makes you different.' },
      { title: 'Automate the hand-offs', body: 'Stage changes trigger tasks, emails, documents and notifications without anyone remembering to.' },
      { title: 'Migrate and train', body: 'We move your data over, clean it and walk your team through it. You own the code and the database.' },
    ],
    run: {
      title: 'deal.stage_changed · Vermeer Interiors',
      steps: [
        ['14:02:11', 'Stage → Won', 'Deal €18,400 · owner Lotte J.'],
        ['14:02:11', 'Invoice drafted', 'Moneybird · 50% deposit'],
        ['14:02:12', 'Project created', 'Ops board · kick-off task for Daan'],
        ['14:02:12', 'Warehouse notified', 'Materials reserved · 6 items'],
        ['14:02:13', 'Welcome email queued', 'Template: onboarding-nl'],
      ],
      done: '5 hand-offs · 0 manual steps',
    },
    caseId: 'logistics',
    stack: ['TypeScript', 'Postgres', 'Supabase', 'Next.js', 'Moneybird / Exact', 'Gmail / Outlook'],
    timeline: '2–4 weeks for a production CRM',
    faq: [
      ['Why not just use HubSpot or Pipedrive?', 'If they fit, use them. Start on our free CRM, even. Custom makes sense when your process doesn’t fit their model, or when per-seat costs keep climbing as you grow.'],
      ['Can you migrate our existing data?', 'Yes. We migrate from spreadsheets, HubSpot, Pipedrive, Salesforce and most other systems, and clean duplicates on the way.'],
      ['Who owns it?', 'You do. Code, database and hosting account are yours, and we can maintain it or hand it over.'],
    ],
  },
  {
    slug: 'lead-generation',
    name: 'Lead Generation Engines',
    category: 'ai',
    short: 'Find, enrich, score and reach the right prospects automatically.',
    headline: ['A pipeline that', 'fills itself.'],
    lead:
      'We build lead engines that find companies matching your ideal customer and enrich them with verified data. They score each lead and draft personal outreach for your approval. Your team spends its time in conversations, not in research tabs.',
    problem: {
      title: 'Prospecting is where sales time goes to die',
      points: [
        'Reps spend hours researching before writing a single email.',
        'Bought lead lists are stale, generic and shared with competitors.',
        'Most inbound leads wait hours for a reply. Speed decides deals.',
      ],
    },
    how: [
      { title: 'Define your ideal customer', body: 'Industry, size, signals, tech stack, hiring: we turn your best customers into a precise target profile.' },
      { title: 'Harvest and enrich', body: 'Sources are scraped and cross-checked. Contacts are verified and companies enriched with the signals that matter to you.' },
      { title: 'Score and route', body: 'Every lead gets a score and a reason. Hot leads reach the right rep in seconds.' },
      { title: 'Personal outreach, approved', body: 'Agents draft messages that reference real context. You approve, edit or let trusted sequences run.' },
    ],
    run: {
      title: 'lead-engine · nightly run',
      steps: [
        ['02:00:00', 'Sources scanned', 'KvK, websites, job boards · 1,240 companies'],
        ['02:06:41', 'ICP filter applied', '186 match profile'],
        ['02:11:09', 'Contacts verified', '171 decision-makers · 92% deliverable'],
        ['02:14:30', 'Scored & reasoned', '38 hot · “hiring 3 sales reps”'],
        ['02:15:02', 'Drafts prepared', '38 personal emails awaiting approval'],
        ['07:30:00', 'Morning brief sent', 'Slack #sales · top 10 to call today'],
      ],
      done: '38 qualified leads ready before 08:00',
    },
    caseId: 'leadgen',
    stack: ['Python', 'Playwright', 'Claude', 'Postgres', 'SendGrid', 'Your CRM'],
    timeline: '2–3 weeks to first leads',
    faq: [
      ['Is scraping legal?', 'We only collect publicly available business data and handle personal data under GDPR, with a documented legal basis and opt-outs built in.'],
      ['Will emails land in spam?', 'We set up proper domains, warm-up, volume limits and deliverability monitoring. Quality over volume, always.'],
      ['Can it plug into our CRM?', 'Yes, it writes directly to HubSpot, Pipedrive, Salesforce, our free CRM or your custom system.'],
    ],
  },
  {
    slug: 'workflow-automation',
    name: 'Workflow Automation',
    video: 'workflow',
    category: 'automation',
    short: 'The repetitive steps between your tools, gone.',
    headline: ['Less manual work.', 'Better systems.'],
    lead:
      'Invoices, onboarding, reporting, scheduling, approvals: the work that happens between your tools. We automate it in code that runs reliably and logs every step. When something unusual happens, it tells a human.',
    problem: {
      title: 'Your team is the integration layer',
      points: [
        'People copy data between systems that should talk to each other.',
        'The same report is rebuilt by hand every Monday.',
        'No-code zaps break silently, and nobody notices for weeks.',
      ],
    },
    how: [
      { title: 'Find the expensive steps', body: 'We time your real processes and start with the automation that saves the most hours per euro.' },
      { title: 'Engineer, don’t glue', body: 'Workflows are versioned code with retries, error handling and tests. No fragile 40-step zaps.' },
      { title: 'Humans for exceptions', body: 'Routine cases run on their own. Edge cases arrive in Slack or email with one-click decisions.' },
      { title: 'Monitor it', body: 'Every run is logged. If something fails, we know before you do.' },
    ],
    run: {
      title: 'invoice-flow · INV-2026-1187',
      steps: [
        ['08:41:16', 'Invoice received', 'inbox: facturen@ · PDF 212 KB'],
        ['08:41:17', 'Data extracted', 'Supplier, €3,480.00, due 21 Dec'],
        ['08:41:17', 'Matched to PO', 'PO-5521 · amounts agree'],
        ['08:41:18', 'Booked', 'Exact Online · ledger 4300'],
        ['08:41:18', 'Payment scheduled', 'Batch Friday · approval not needed'],
      ],
      done: 'Processed in 2.4s · was 12 min by hand',
    },
    caseId: 'logistics',
    stack: ['TypeScript', 'Python', 'Postgres', 'Queues & cron', 'Gmail / Outlook', 'Exact / Moneybird'],
    timeline: '3–5 days for a focused workflow',
    faq: [
      ['Do we need Zapier or Make?', 'Usually not. We write code that runs on infrastructure you own, so there’s no per-task bill. If a platform is genuinely the better fit, we’ll tell you.'],
      ['What happens when it breaks?', 'Every workflow has retries, alerts and logs. On a care plan we monitor and fix it, usually before you notice.'],
      ['Can our team change it later?', 'Settings people need to change, like thresholds, templates and recipients, are exposed in a simple admin. Everything is documented.'],
    ],
  },
  {
    slug: 'api-integrations',
    name: 'API Integrations',
    category: 'data',
    short: 'Make your systems share data instead of people copying it.',
    headline: ['Every system.', 'One source of truth.'],
    lead:
      'Your shop, CRM, accounting, planning and website each hold part of the picture. We connect them through their APIs, with proper syncing, validation and error handling, so data is entered once and is correct everywhere.',
    problem: {
      title: 'Systems that never spoke',
      points: [
        'The same customer exists five times, slightly different each time.',
        'Stock, orders and invoices disagree, and someone reconciles by hand.',
        'An integration broke three weeks ago. You found out today.',
      ],
    },
    how: [
      { title: 'Map the data', body: 'Which system owns which field? We design the flow before writing a line of code.' },
      { title: 'Build robust connectors', body: 'Webhooks where possible, polling where necessary. Rate limits, retries and idempotency are handled.' },
      { title: 'Validate and reconcile', body: 'Bad data is caught at the edge. Nightly reconciliation flags anything that drifts.' },
      { title: 'Observe', body: 'A dashboard shows every sync, failure and fix. No more silent breakage.' },
    ],
    run: {
      title: 'sync · shop → crm → accounting',
      steps: [
        ['11:20:44', 'Order paid', 'Shopify #8842 · €264.00'],
        ['11:20:44', 'Customer matched', 'CRM contact (dedupe on email + KvK)'],
        ['11:20:45', 'Invoice created', 'Moneybird · VAT 21% applied'],
        ['11:20:45', 'Stock updated', 'Warehouse system · 3 SKUs'],
        ['11:20:46', 'Webhook acknowledged', 'Idempotency key stored'],
      ],
      done: '4 systems in sync · 1.8s',
    },
    caseId: 'logistics',
    stack: ['REST & GraphQL', 'Webhooks', 'Stripe', 'Shopify', 'Exact / Moneybird', 'Google Workspace'],
    timeline: '1–2 weeks per integration',
    faq: [
      ['What if a system has no API?', 'There’s usually a way: exports, email parsing or browser automation as a last resort. We’ll tell you the trade-offs honestly.'],
      ['Real-time or batched?', 'Whatever the process needs. Payments and stock are usually real-time; reporting can be nightly.'],
      ['Can you fix an integration someone else built?', 'Yes. Rescue projects are common. We audit what exists and stabilise it first.'],
    ],
  },
  {
    slug: 'custom-software',
    name: 'Custom Business Software',
    category: 'apps',
    short: 'Portals, dashboards and web apps for problems no product solves.',
    headline: ['Software that fits.', 'Because it’s yours.'],
    lead:
      'Client portals, internal tools, dashboards, quoting tools, AI-powered products. When the software you need doesn’t exist, we design and build it, deploy it and hand you the keys.',
    problem: {
      title: 'The tool you need doesn’t exist yet',
      points: [
        'You’ve stitched together five apps to do one job, badly.',
        'Your edge is a process no SaaS product understands.',
        'Spreadsheets became the “system”, and now they can’t keep up.',
      ],
    },
    how: [
      { title: 'Design before code', body: 'Clickable prototypes first, so you see and test the product before a sprint is spent.' },
      { title: 'Build on a modern stack', body: 'TypeScript, Postgres and managed cloud: boring, proven technology that any good developer can maintain.' },
      { title: 'Ship in increments', body: 'A working version in week one, then weekly releases you can use and give feedback on.' },
      { title: 'Own it outright', body: 'Repository, hosting and data are in your name. Documented and handed over, or maintained by us.' },
    ],
    run: {
      title: 'deploy · client-portal v1.4.0',
      steps: [
        ['16:05:01', 'Tests passed', '214 passed · 0 failed'],
        ['16:05:39', 'Build complete', 'Bundle 182 KB · LCP 0.9s'],
        ['16:05:52', 'Database migrated', '2 migrations · zero downtime'],
        ['16:06:04', 'Deployed', 'EU region · 3 instances healthy'],
        ['16:06:10', 'Changelog sent', 'Client notified · 4 new features'],
      ],
      done: 'Live in 69s · rollback ready',
    },
    caseId: 'homemade',
    stack: ['TypeScript', 'React / Next.js', 'Postgres', 'Supabase', 'Vercel', 'Stripe'],
    timeline: 'First version in 1–4 weeks',
    faq: [
      ['How much does custom software cost?', 'It depends on scope, so we quote a fixed price after the free audit. No hourly surprises. Most first versions are measured in weeks, not months.'],
      ['Can you work with our existing developer?', 'Yes. We regularly build alongside in-house teams or take over projects that stalled.'],
      ['What happens after launch?', 'You choose: we maintain and improve it on a care plan, or we hand over everything with documentation.'],
    ],
  },
];

export const solutionBySlug = Object.fromEntries(solutions.map((s) => [s.slug, s]));
