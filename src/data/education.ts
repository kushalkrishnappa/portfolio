import { Education } from "@/types";

export const education: Education[] = [
  {
    school: "Northeastern University",
    degree: "M.S. Computer Science",
    period: "Jan 2025 – May 2027",
    gpa: "4.0/4.0",
    projects: [
      "Multithreaded key-value server in C (pthreads): 7,000+\u00a0requests at 16\u00a0threads, zero corrupt reads",
      "Agentic RAG over SEC 10-K filings: recall@5 0.67\u00a0→\u00a01.00",
      "Calendar app (pair project) on an AVL-balanced interval tree, 368\u00a0tests, mutation-tested",
    ],
  },
  {
    school: "PES University",
    degree: "B.Tech Computer Science & Engineering",
    period: "Aug 2018 – Jun 2022",
    honors: "Specialization in Machine Intelligence & Data Science",
  },
];
