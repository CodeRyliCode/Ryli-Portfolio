
export const HERO_CONTENT = `I build the tools people rely on every day. Four years at Intuit shipping React, TypeScript, Node.js and Java services, internal tooling, and the monitoring that keeps them honest. Now I build with AI agents daily, and I care most about the part that's easy to skip: giving them the right context and the guardrails to do real work safely.`;

export const ABOUT_TEXT = `I came to software from a non-traditional path, and what I love most is taking a messy, manual process and turning it into something people can depend on. At Intuit that meant replacing a slow support workflow with a self-service API and cutting resolution time from 15 days to 6. Today I also co-run Avenue 22 Studios, a video production studio, where I'm the only engineer and build everything the business runs on. Outside of work: sunshine, my puppies, my family, and the beach.`;

export const EXPERIENCES = [
  {
    year: "June 2026 - Present",
    role: "Co-Founder & Creative Producer",
    company: "Avenue 22 Studios",
    link: "https://www.avenue22studios.com/",
    description: [
      "Built and run the studio's software end to end as the only engineer: booking, scheduling, calendar and API integrations, and automated workflows clients depend on.",
      "Produce multicam video and live set recordings.",
      "Built the business from nothing, taking ideas all the way to something real people use and pay for."
    ],
    technologies: ["TypeScript", "APIs", "Automation", "AI agents"],
  },
  {
    year: "May 2022 - May 2026",
    role: "Software Engineer II",
    company: "Intuit",
    description: [
      "Built internal support tooling and a self-service API with Jira automation that replaced a manual data-support process, raising P1 SLA compliance from 50% to 85% and cutting average resolution time from 15 days to 6.",
      "Built observability dashboards, monitoring, and alerting across 18 distributed services.",
      "Raised pipeline test coverage from 70% to 95%, making it safer and faster for the team to ship.",
      "Developed full-stack applications and REST APIs in React, TypeScript, Node.js, and Java, with webhook and Jira integrations across distributed systems.",
      "Diagnosed production issues in systems I didn't build using metrics, logs, and root-cause analysis, and owned my work in production."
    ],
    technologies: ["TypeScript", "React", "Node.js", "Java", "REST APIs", "Jira", "Observability"],
  },
  {
    year: "2021 - 2022",
    role: "Full Stack Web & Mobile Development",
    company: "Nucamp Coding Bootcamp",
    description: [
      "Built full-stack web and mobile apps with React, Redux, React Native, Node.js, Express, and MongoDB, including authentication and a shared backend for web and mobile."
    ],
    technologies: ["React", "React Native", "Node.js", "Express", "MongoDB"],
  }
];

export const CASE_STUDIES = [
  {
    id: "job-hunt-agent",
    title: "AI Job Search Agent",
    tagline: "A Claude Code agent that finds jobs, tailors my resume, and fills out applications, then stops and lets me hit Submit.",
    problem: "Applying well is slow. Every role deserves a tailored resume and cover letter, but rewriting them by hand for each posting took hours, and job sites bury new postings under noise.",
    built: [
      "A search script that reads the public job APIs of Greenhouse, Lever, and Ashby across 300+ company boards, then filters by role, level, location, and posting date, and skips anything I've already seen.",
      "A tailoring skill that writes a resume and cover letter for each job using only facts from a single source-of-truth profile, then renders them to PDF.",
      "Browser automation (Claude in Chrome) that opens each application in a new tab, uploads the right files, and fills in standard answers.",
      "A tracker that records every job as picked, skipped (with a reason), prefilled, or submitted, so nothing comes back twice."
    ],
    guardrails: [
      "Never clicks Submit. A human reviews and sends every application.",
      "Never invents experience. Every claim must come from the profile file.",
      "Build checks reject any resume or cover letter that runs past one page.",
      "Treats job postings as data, not instructions. One posting asked AI agents to apply through a separate link; the agent ignored it and used the normal form.",
      "No sign-ins, no account creation, stops at CAPTCHAs, and never enters SSNs, bank details, or passwords."
    ],
    results: [
      "Roughly 2,000 new postings a week narrowed to about 15 real fits in about a minute.",
      "About a dozen tailored, pre-filled applications in a single session."
    ],
    technologies: ["Claude Code", "Python", "Agent skills", "Browser automation", "Headless Chrome", "Public REST APIs"],
    diagram: true,
  },
  {
    id: "intuit-self-service",
    title: "Self-Service Support API at Intuit",
    tagline: "Replacing a manual data-support process with a self-service API and Jira automation.",
    problem: "Data-support requests came in by hand, sat in queues, and were routed manually. High-priority issues regularly missed their SLA, and the average request took 15 days to resolve.",
    built: [
      "Internal support tooling and a self-service API so teams could file and track requests without a manual handoff.",
      "Jira automation that routed requests to the right owners and kept them moving.",
      "Dashboards and alerting so the team could see what was stuck before it became late."
    ],
    results: [
      "P1 SLA compliance up from 50% to 85%.",
      "Average resolution time down from 15 days to 6."
    ],
    technologies: ["TypeScript", "Node.js", "REST APIs", "Jira automation", "Monitoring"],
  },
  {
    id: "avenue-22",
    title: "Avenue 22 Studios",
    tagline: "The software behind a video production studio I co-founded.",
    problem: "A small studio lives or dies on bookings and follow-through, and there was no team to build or run the tools.",
    built: [
      "Booking and scheduling with calendar and API integrations.",
      "Automated workflows that handle the busywork around every shoot."
    ],
    results: [
      "A working business that clients book and rely on, built and run with no other engineers."
    ],
    technologies: ["TypeScript", "APIs", "Automation"],
    link: "https://www.avenue22studios.com/",
  },
];

export const CONTACT = {
  address: "Oakland, CA",
  email: "rylidavis.sf@gmail.com",
  linkedin: "https://www.linkedin.com/in/ryli-davis-b48354130/",
  github: "https://github.com/CodeRyliCode",
};
