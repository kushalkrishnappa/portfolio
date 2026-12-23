import { SkillGroup } from "@/types";

/** The six groups a recruiter scans first. */
export const skillGroups: SkillGroup[] = [
  { label: "Languages", skills: ["Go", "Python", "Rust", "Java", "TypeScript", "SQL", "C", "C++"] },
  { label: "Backend & distributed", skills: ["gRPC", "Protocol Buffers", "REST / OpenAPI", "Spring Boot", "Multi-tenancy", "Concurrency"] },
  { label: "Orchestration", skills: ["Temporal", "Kubernetes", "Docker", "Nomad", "KubeVirt"] },
  { label: "Data & messaging", skills: ["PostgreSQL", "Redis", "MongoDB", "RabbitMQ", "SQS / SNS", "Azure Event Hubs"] },
  { label: "Cloud & infra", skills: ["AWS", "Azure", "GCP", "Terraform", "Linux", "OpenStack", "Ansible"] },
  { label: "Observability & testing", skills: ["OpenTelemetry", "Prometheus", "Grafana", "Datadog", "Mutation testing", "Property-based tests"] },
];

/** Everything else, folded away under "more tools". */
export const moreSkills: SkillGroup[] = [
  { label: "Data", skills: ["Neo4j", "TimescaleDB", "PySpark", "Delta Lake"] },
  { label: "Cloud & infra", skills: ["AWS Lambda", "API Gateway", "Azure Policy", "Packer", "Dominator", "Consul", "nginx", "Tailscale", "Cloudflare Tunnel"] },
  { label: "Security", skills: ["Postgres RLS", "mTLS / PKI", "OAuth 2.0", "eBPF (cilium/ebpf)", "Infisical", "Vault"] },
  { label: "AI & agents", skills: ["Claude Code", "MCP", "Agentic workflows", "LangGraph", "Pinecone", "vLLM"] },
  { label: "Testing", skills: ["Race detector", "testcontainers", "Playwright", "pytest"] },
  { label: "CI/CD & frontend", skills: ["GitHub Actions", "Jenkins", "Azure DevOps", "React", "TanStack Query", "Vue.js", "Flask"] },
];
