import { SkillGroup } from "@/types";

/** The six groups a recruiter scans first. */
export const skillGroups: SkillGroup[] = [
  { label: "Languages", skills: ["Go", "Python", "Rust", "Java", "TypeScript", "SQL", "C", "C++"] },
  { label: "Backend & distributed", skills: ["gRPC", "Protocol Buffers", "REST / OpenAPI", "Spring Boot", "Multi-tenancy", "Concurrency"] },
  { label: "Orchestration", skills: ["Temporal", "Kubernetes", "Docker", "Nomad", "KubeVirt"] },
  { label: "Data & messaging", skills: ["PostgreSQL", "Redis", "MongoDB", "RabbitMQ", "SQS / SNS", "Azure Event Hubs"] },
  { label: "Cloud & infra", skills: ["AWS", "Azure", "GCP", "Terraform", "Linux", "OpenStack", "Ansible"] },
  { label: "Observability & testing", skills: ["OpenTelemetry", "Prometheus", "Grafana", "Datadog", "Mutation testing", "Property-based tests"] },
  { label: "Security & agents", skills: ["Postgres RLS", "mTLS / PKI", "OAuth 2.0", "eBPF", "MCP", "Claude Code"] },
];

