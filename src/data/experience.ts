/**
 * Work history, newest first. In bullets, `**…**` marks the key phrase
 * (rendered bright; the rest is dimmed). Source: résumé Dec 2026 + goldmine.
 */

/** `case` = id of the matching case study (links to #case-<id>). */
/** `case`: id of the matching case study, linked as "→ case". */
export type Bullet = { text: string; case?: string };

export interface Role {
  org: string;
  title: string;
  location: string;
  period: string;
  stack: string[];
  bullets: Bullet[];
  /** An earlier role at the same employer (e.g. the internship before a return offer). */
  previously?: { title: string; period: string; bullets: Bullet[] };
}

export const experience: Role[] = [
  {
    org: "RoonCyber.AI",
    title: "Software Engineer Co-op",
    location: "Boston, MA",
    period: "Jan – Aug 2026",
    stack: ["Go", "Postgres", "Neo4j", "AWS SQS", "React", "Claude Code"],
    bullets: [
      { text: "Took over **AI Identities 3\u00a0weeks before a board-requested launch** and shipped it on schedule in 13\u00a0PRs, from Neo4j privilege queries to dormant-identity detection on AWS IAM.", case: "identities" },
      { text: "Built **real-time AI-security alerting**: zero duplicate or dropped alerts across tenants, critical risks flagged within 60\u00a0s.", case: "alerts" },
      { text: "Co-built an **8-stage agentic dev harness** that takes a requirements doc to a pull request, with a human approval gate at each stage; 9\u00a0of\u00a012\u00a0engineers shipped 25+\u00a0features with it in 4\u00a0months.", case: "harness" },
    ],
  },
  {
    org: "Everpure (Pure Storage)",
    title: "Member of Technical Staff 2",
    location: "Bengaluru, India",
    period: "Jan 2023 – Dec 2024",
    stack: ["Python", "Go", "Temporal", "OpenStack", "Consul", "Redis", "Packer"],
    bullets: [
      { text: "Cut **testbed recovery from 5+\u00a0hours to ~10\u00a0min** across 2,000\u00a0testbeds and 9,000+\u00a0VMs with a self-healing reconciliation controller.", case: "fleet" },
      { text: "Designed the **rollout-safety gate** for fleet image deploys: a 3,000-machine pool restarts in bounded waves, never all at once.", case: "rollout" },
      { text: "Led the **postmortem of a 1,000+ agent retry storm**: load shedding, jittered backoff and a partner team's read-through cache cut peak DB reads ~7×." },
    ],
  },
  {
    org: "Mercedes-Benz R&D India",
    title: "Software Engineer",
    location: "Bengaluru, India",
    period: "Aug – Dec 2022",
    stack: ["Java", "Spring Boot", "Azure Event Hubs", "PySpark", "Delta Lake"],
    bullets: [
      { text: "Built a **multi-source telemetry ingestion service** on Azure Event Hubs feeding PySpark / Delta Lake across 90+\u00a0TB of over-the-air (OTA) update data." },
      { text: "Traced the slowest OTA endpoints to an N+1 query and **cut p95 latency by 50%**." },
    ],
    previously: {
      title: "Software Engineer Intern",
      period: "Mar – Aug 2022",
      bullets: [
        { text: "Pitched a **central data warehouse**, got it greenlit, then built it after converting to full-time." },
        { text: "Built a Spring Boot + Vue.js **OTA analytics dashboard**: release management's first visual read on rollout and adoption." },
      ],
    },
  },
];
