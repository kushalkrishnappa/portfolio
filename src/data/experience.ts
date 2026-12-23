/**
 * Work history, newest first. In bullets, `**…**` marks the key phrase
 * (rendered bright; the rest is dimmed). Source: résumé Dec 2026 + goldmine.
 */

export interface Role {
  org: string;
  title: string;
  location: string;
  period: string;
  stack: string[];
  bullets: string[];
  /** An earlier role at the same employer (e.g. the internship before a return offer). */
  previously?: { title: string; period: string; bullets: string[] };
}

export const experience: Role[] = [
  {
    org: "RoonCyber.AI",
    title: "Software Engineer Co-op",
    location: "Boston, MA",
    period: "Jan – Aug 2026",
    stack: ["Go", "Postgres", "Neo4j", "AWS SQS", "React", "Claude Code"],
    bullets: [
      "Took over **AI Identities 3 weeks before a board-requested launch** and shipped it on schedule: 13 PRs of Neo4j path queries for effective IAM privileges, dormancy detection and identity-to-workload links.",
      "Built **real-time AI-security alerting** with zero duplicate or dropped alerts across tenants; 3 detectors flag critical risks within 60 s.",
      "Designed **multi-tenant API-key auth** on Postgres row-level security: revoked keys die in seconds, not after a 5-min cache TTL. Reused to secure the MCP server.",
      "Co-built an **8-stage agentic dev harness** taking Claude from PRD to merged PR behind human approval gates; 9 of 12 engineers shipped 25+ features with it in 4 months.",
    ],
  },
  {
    org: "Everpure (Pure Storage)",
    title: "Member of Technical Staff 2",
    location: "Bengaluru, India",
    period: "Jan 2023 – Dec 2024",
    stack: ["Python", "Go", "Temporal", "OpenStack", "Consul", "Redis", "Packer"],
    bullets: [
      "Cut **testbed recovery from 5+ hours to ~10 min** across 2,000 testbeds and 9,000+ VMs with a reconciliation controller that routes each failure to a snapshot restore or full rebuild.",
      "Designed the **rollout-safety gate** for fleet image deploys: per-group concurrency budgets, test-aware gating and health-checked restart waves across a 3,000-machine pool.",
      "Led the **postmortem of a 1,000+ agent retry storm**: shipped load shedding and jittered backoff, partnered on a read-through cache (~7× fewer peak DB reads), added p95 SLO alerts.",
      "Moved **1,500 dev VMs from Ubuntu 14 to 22** with 100% compatibility, then kept it as a permanent CI release gate: one Packer golden image plus a pytest suite every new image must pass.",
    ],
  },
  {
    org: "Mercedes-Benz R&D India",
    title: "Software Engineer",
    location: "Bengaluru, India",
    period: "Aug – Dec 2022",
    stack: ["Java", "Spring Boot", "Azure Event Hubs", "PySpark", "Delta Lake"],
    bullets: [
      "Built a **multi-source telemetry ingestion service** into Azure Event Hubs, partitioned by vehicle ID for per-car ordering, feeding PySpark / Delta Lake pipelines over 90 TB+ of OTA data.",
      "On call for OTA: traced the slowest endpoints to an N+1 query and **cut p95 latency by 50%**.",
    ],
    previously: {
      title: "Software Engineer Intern",
      period: "Mar – Aug 2022",
      bullets: [
        "Pitched a **central data warehouse**, got it greenlit, then built it after converting to full-time.",
        "Built a Spring Boot + Vue.js **OTA analytics dashboard**: release management's first visual read on rollout and adoption.",
      ],
    },
  },
];
