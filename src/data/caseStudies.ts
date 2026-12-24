/**
 * Case studies for the TUI home ([4] case studies) and the "also built" list.
 *
 * Diagram markup: `{text}` = bright (the key path), `⟦text⟧` = accent (the one
 * critical component); everything else renders dim. Keep each line ≤ 76
 * visible columns (caseStudies.test.ts checks it).
 */

export interface CaseStudy {
  id: string;
  title: string;
  org: string;
  year: string;
  /** Headline number, read with `context` (≤ 45 chars). */
  metric: string;
  context: string;
  problem: string;
  built: string;
  result: string;
  /** A recorded trade-off: what he chose, what he rejected, why. Only from the goldmine. */
  chose?: string;
  link?: { href: string; label: string };
  stack: string[];
  diagram: string;
  /** Text equivalent of the diagram (the art itself is aria-hidden). */
  caption: string;
}

const art = (s: TemplateStringsArray) => s.raw[0].replace(/^\n/, "").replace(/\n$/, "");

export const caseStudies: CaseStudy[] = [
  {
    id: "fleet",
    title: "Fleet reconciliation",
    org: "Everpure (Pure Storage)",
    year: "2023–24",
    metric: "5+\u00a0h → ~10\u00a0min",
    context: "testbed recovery across 9,000+\u00a0VMs",
    problem:
      "2,000 OpenStack testbeds (9,000+\u00a0VMs). A failed testbed waited hours on a contractor, a Slack thread and a script that rebuilt 8 at a time.",
    built:
      "An event-driven reconciliation controller on Temporal: one workflow per testbed, a concurrency limit read live from Consul, and each failure routed to a snapshot restore or a full rebuild.",
    chose: "Act only on system-raised offlines. An engineer's deliberate offline looks identical to a failure, so the controller checks who set the state and never undoes it.",
    result: "Recovery fell from 5+\u00a0hours to about 10 minutes; testbed availability rose above 95%.",
    stack: ["Python", "Go", "Temporal", "RabbitMQ", "Consul", "OpenStack"],
    diagram: art`
 {testbed fails} ──► {inventory DB} ──► {RabbitMQ}  "offline" event
                                    │
                                    │ system-raised offlines only,
                                    │ never a user's own
                                    ▼
 ⟦┌─────────────────────────────────────────────────────────┐⟧
 ⟦│ reconciliation controller                     Temporal  │⟧
 ⟦│⟧ {one workflow per testbed} · semaphore sized from Consul  ⟦│⟧
 ⟦└────────────────────────────┬────────────────────────────┘⟧
                              │ route each failure
                ┌─────────────┴─────────────┐
                ▼                           ▼
       {┌──────────────────┐}        ┌──────────────────┐
       {│ snapshot restore │}        │ full rebuild     │
       {└────────┬─────────┘}        └────────┬─────────┘
                └─────────────┬─────────────┘
                              ▼
                   {testbed back in the pool}`,
    caption:
      "A failed testbed raises an offline event on RabbitMQ. The reconciliation controller takes only system-raised offlines, runs one Temporal workflow per testbed, and sends each failure to a snapshot restore or a full rebuild until the testbed is back in the pool.",
  },
  {
    id: "rollout",
    title: "Rollout-safety gate",
    org: "Everpure (Pure Storage)",
    year: "2023–24",
    metric: "3,000\u00a0machines",
    context: "in a pool, never all restarted at once",
    problem:
      "A disruptive image restarted every machine in a group together: a 3,000-machine test pool could drop to zero, and one bad image broke all of it.",
    built:
      "A gate that Dominator, the fleet image deployer, checks before any restart: per-group concurrency budgets in Consul, and a wait for running tests.",
    chose: "A plug-in interface on the deployer's existing check\u00a0/\u00a0request\u00a0/\u00a0cancel hook, not a testbed-only gate: other teams plug in their own state checks.",
    result: "Restarts roll through a pool in bounded waves. I then led the postmortem of a 1,000+ agent retry storm: load shedding (503 + Retry-After), jittered backoff and a partner team's read-through cache cut peak DB reads ~7×.",
    link: {
      href: "https://github.com/Cloud-Foundations/Dominator/tree/master/cmd/disruption-manager",
      label: "Later rebuilt in Go and open-sourced by the deployer's maintainer",
    },
    stack: ["Python", "Consul", "Dominator"],
    diagram: art`
 {Dominator pushes an image to a 3,000-machine pool}
                      │
                      ▼
           {1,000+ agents, one per VM}
                      │ check · request · cancel
                      ▼                           ▲ permitted ·
 ⟦┌─────────────────────────────────────────────┐⟧  │ requested ·
 ⟦│ disruption manager                          ├──┘⟧ denied
 ⟦│⟧ overloaded? shed load: 503 + Retry-After    ⟦│⟧
 ⟦└─────┬────────────────┬─────────────────┬────┘⟧
       ▼                ▼                 ▼
 {tests running?}   {group budget}      state reads
 wait for them    N at a time       read-through cache
 (inventory DB)   (Consul)          ~7× fewer peak reads`,
    caption:
      "Each VM's agent asks the disruption manager before a disruptive update. The manager answers permitted, requested or denied: it waits for running tests, keeps each group within a Consul concurrency budget, serves state reads from a read-through cache, and sheds load with 503 and Retry-After when overloaded.",
  },
  {
    id: "alerts",
    title: "AI-security alerting",
    org: "RoonCyber.AI",
    year: "2026",
    metric: "0 dupes, 0 drops",
    context: "retries and replicas can't double-send",
    problem:
      "Critical AI risks had to reach the right tenant within a minute, from consumers that retry and run as several replicas.",
    built:
      "Designed and built it end to end, from the PM's PRD to the UI. Each tenant's sweep is one transaction: a row lock serializes replicas, a dedup tracker keyed per concern absorbs retries, and the watermark rises in the same commit as the notification.",
    chose: "Defer overflow past the per-tick cap to the next tick instead of dropping it, so a burst never loses an alert.",
    result: "Shipped to production with every guard mutation-tested under the real least-privilege DB role.",
    stack: ["Go", "Postgres", "SQS", "React"],
    diagram: art`
 {findings} ─► {SQS} ─► {consumer} ─► {Postgres}  open concerns
                                 │
                                 ▼ every 60 s, each tenant
 ⟦┌─────────────────────────────────────────────────────────┐⟧
 ⟦│ sweep · one transaction per tenant · 3 detectors        │⟧
 ⟦│⟧ {1 lock the tenant row}       replicas serialize here     ⟦│⟧
 ⟦│⟧ {2 sync the dedup tracker}    one key per concern         ⟦│⟧
 ⟦│⟧ {3 notify + raise watermark}  in the same commit          ⟦│⟧
 ⟦│⟧ 4 cap per tick              overflow waits, never drops ⟦│⟧
 ⟦│⟧ cold start                  one baseline row, no flood  ⟦│⟧
 ⟦└────────────────────────────┬────────────────────────────┘⟧
                              ▼
               {feed} ─► {API} ─► {bell (React)}

 detectors: high/critical · AI identity risk · shadow AI`,
    caption:
      "Findings arrive over SQS into Postgres. Every 60 seconds each tenant gets one sweep transaction: lock the tenant row so replicas serialize, sync a dedup tracker keyed per concern, then notify and raise the watermark in the same commit; overflow waits for the next tick. Three detectors feed it, and the feed reaches the bell through the API.",
  },
  {
    id: "identities",
    title: "AI Identities launch",
    org: "RoonCyber.AI",
    year: "2026",
    metric: "3\u00a0weeks",
    context: "from takeover to an on-schedule launch",
    problem:
      "The engineer building AI Identities left 3\u00a0weeks before a board-requested launch, with the write paths and privilege analysis unfinished.",
    built:
      "Took over the whole pipeline and shipped 13\u00a0PRs: Neo4j path queries computing effective IAM privileges, evidence-based dormancy from AWS last-used data, identity-to-workload links, read-after-write from the primary.",
    result: "Launched on the board's date; thanked by the CEO and the Director of Product.",
    stack: ["Go", "Neo4j", "Postgres", "AWS IAM"],
    diagram: art`
 {AWS IAM}  roles · policies · RoleLastUsed
    │ scan
    ▼
 {identity hydrator (Go)} ─────────────────┐
    │                                    ▼
    ▼                                 {Postgres}
 ⟦┌─ Neo4j · path query ────────────┐⟧  owner, read from the primary
 ⟦│⟧ {identity}                        ⟦│⟧  last used ─► dormant?
 ⟦│⟧  └─► {policy}                     ⟦│⟧
 ⟦│⟧       └─► {statement}             ⟦│⟧  identity
 ⟦│⟧            └─► {actions}          ⟦│⟧   └─runs-as─► workload
 ⟦│⟧                 └─► ⟦privilege⟧   ⟦│⟧                └─► application
 ⟦└─────────────────────────────────┘⟧`,
    caption:
      "A scan pulls roles, policies and last-used data from AWS IAM into an identity hydrator. In Neo4j a path query walks identity to policy to statement to actions to compute the effective privilege; Postgres holds owners, dormancy and the identity-to-workload-to-application links.",
  },
  {
    id: "auth",
    title: "Multi-tenant API keys",
    org: "RoonCyber.AI",
    year: "2026",
    metric: "5\u00a0min → seconds",
    context: "for a revoked API key to stop working",
    problem:
      "An enterprise prospect needed programmatic API access to a multi-tenant platform, with no path from one tenant's key to another's data.",
    built:
      "Designed the request path: hashed, prefixed keys shown once; a format check before any DB work; the tenant taken from the key, never the URL; row-level security set per transaction; one opaque 401 for every bad key; pub/sub eviction so a revoked key leaves the cache in seconds.",
    chose: "Validate keys against the primary, not a replica, so a just-revoked key can't pass on replica lag.",
    result: "The design was later reused to secure the platform's MCP server.",
    stack: ["Go", "Postgres RLS", "SHA-256"],
    diagram: art`
 {client} ── {X-API-Key} ──┐
                       ▼
 ⟦┌─────────────────────────────────────────────────────────┐⟧
 ⟦│ auth middleware                                         │⟧
 ⟦│⟧ {1 prefix + format check}      before any DB work         ⟦│⟧
 ⟦│⟧ {2 SHA-256 ─► cache} ─miss─► Postgres (primary)           ⟦│⟧
 ⟦│⟧ {3 tenant = the key's tenant}  never the URL              ⟦│⟧
 ⟦│⟧ {4 SET tenant per transaction} row-level security         ⟦│⟧
 ⟦└──────────────┬───────────────────────────▲──────────────┘⟧
                │ bad key: one opaque 401   │ evict
                ▼                           │
          {handler (scoped)}       revoke ─► pub/sub`,
    caption:
      "A request's API key passes a format check, is hashed with SHA-256 and looked up in a cache backed by the Postgres primary. The tenant comes from the key, never the URL, and is set per transaction so row-level security scopes every query. Any bad key gets the same 401; a revoke publishes an eviction to every cache.",
  },
  {
    id: "harness",
    title: "Agentic dev harness",
    org: "RoonCyber.AI",
    year: "2026",
    metric: "9 of 12",
    context: "engineers adopted it; 25+\u00a0features, 4\u00a0months",
    problem:
      "AI-written work drifted from its spec: requirements fell out between PRD, spec and plan, and a wrong spec surfaced in code review, days late.",
    built:
      "An 8-stage harness, co-built with our tech lead, that takes Claude from PRD to PR with a human approval gate after every stage. I designed the stage pipeline, the validators, and the implementation and ticketing stages. Drift and spec-fidelity validators feed one auto-revise loop; every dropped requirement needs a recorded decision.",
    chose: "Gate every stage, not just the final diff: engineers approve a short spec at each step, which is why they trusted it.",
    result: "9\u00a0of\u00a012\u00a0engineers shipped 25+\u00a0features through it in 4\u00a0months; a wrong spec is caught at a gate, not days later in review.",
    stack: ["Claude Code", "MCP", "Jira", "git worktrees"],
    diagram: art`
 {PRD}
  │                              {◆} = human approval gate
  ▼
 {1 research}  ─────────── {◆}        each draft
 {2 tech spec} ─────────── {◆}            │
 {3 ticketing (Jira)} ──── {◆}            ▼
 {4 impl plan} ─────────── {◆}   ⟦┌─────────────────────────┐⟧
 {5 orchestrator} ──────── {◆}   ⟦│ drift + spec-fidelity   │⟧
 {6 implementation} ────── {◆}   ⟦│ validators              │⟧
 {7 screenshots} ───────── {◆}   ⟦└────────────┬────────────┘⟧
 {8 compliance} ────────── {◆}                ▼
  │                         auto-revise loop; a dropped
  ▼                         requirement needs a decision
 {PR} ─► a human merges`,
    caption:
      "A PRD moves through eight stages, research to compliance, with a human approval gate after each. Every draft is checked by drift and spec-fidelity validators that feed an auto-revise loop; the output is a pull request a human merges.",
  },
];

export interface SideProject {
  name: string;
  /** Omitted when the repo is private. */
  href?: string;
  stack: string;
  blurb: string;
  note?: string;
  /** Blog post about this project. */
  writeup?: string;
}

export const sideProjects: SideProject[] = [
  {
    name: "beacon",
    href: "https://github.com/kap-theorem/beacon",
    stack: "go · temporal",
    blurb: "Notification service: hashed API keys, idempotency keys, rate limits, one workflow per message, dead-letter replay.",
    note: "primary author · 90% coverage gate",
  },
  {
    name: "temporal-onprem-stack",
    href: "https://github.com/kushalkrishnappa/temporal-onprem-stack",
    stack: "nginx · mTLS",
    blurb: "Self-hosted Temporal behind mTLS: a self-renewing private CA, Cloudflare Tunnel, Tailscale.",
    writeup: "https://kushalkrishnappa.github.io/blogs/deploying-temporal-with-mtls",
  },
  {
    name: "codeflow",
    stack: "go · temporal",
    blurb: "Agentic PRD → code, tests and PR, as a durable Temporal workflow.",
    note: "private repo",
  },
  {
    name: "ebpf-http-scan",
    href: "https://github.com/kushalkrishnappa/ebpf-http-scan",
    stack: "go · ebpf",
    blurb: "HTTP capture with cilium/ebpf: fentry/fexit on tcp_recvmsg into a 256\u00a0KiB ring buffer.",
    note: "in progress",
  },
  {
    name: "context-compaction-bench",
    href: "https://github.com/kushalkrishnappa/context-compaction-bench",
    stack: "python · vllm",
    blurb: "LLM-agent benchmark: across 4,810\u00a0episodes on GH200 GPUs, context compaction cut accuracy from 68% to 59–63%; traced the drop to skipped writes.",
    note: "team project",
  },
];
