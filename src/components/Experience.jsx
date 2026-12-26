import React from "react";
import { Github } from "lucide-react";

const experience = [
  {
    org: "M&M Software India",
    role: "Software Engineering Intern",
    place: "Vadodara",
    date: "Jul – Dec 2026",
    points: [
      "Containerised Keycloak SSO with Docker Compose and versioned its realm export, giving a 3-developer team identical local environments.",
      "Built ephemeral SQL Server Docker containers on Rancher for Playwright E2E runs, seeded from repo scripts and auto-deleted after each run.",
      "Developed .NET APIs and Angular features for an ERP proof of concept, tracking sprint work in Azure DevOps.",
    ],
    tech: ["Docker", "Docker Compose", "Rancher", "Keycloak", "Playwright", "Azure DevOps", ".NET", "Angular"],
  },
  {
    org: "Lesson Planning Portal",
    role: "Project Lead & Full-Stack Developer",
    place: "CHARUSAT College Project",
    date: "Apr – Jul 2025",
    points: [
      "Led a 6-member team delivering a role-based portal for 50+ faculty, automating semester unit and internal exam planning.",
      "Designed RBAC dashboards with full CRUD across 3 user roles, cutting manual planning effort by 40%.",
      "Reviewed 25+ pull requests and managed staged deployments, keeping production releases low-downtime.",
      "Set up branching conventions, review workflows and deployment checklists for a team new to CI/CD.",
    ],
    tech: ["Node.js", "React.js", "PostgreSQL", "RBAC"],
    githubUrl: "https://github.com/PriyanshuValiya/lesson-planning-application",
  },
];

const card =
  "border-[0.5px] border-gray-400 rounded-xl p-5 sm:p-6 dark:border-white leading-6";

function Experience() {
  return (
    <div id="experience" className="w-full px-[6%] sm:px-[12%] pb-10 scroll-mt-20">
      <h2 className="text-center text-4xl sm:text-5xl font-Ovo">Experience</h2>

      <div className="flex flex-col gap-6 mt-10 mb-20 max-w-4xl mx-auto">
        {experience.map((job) => (
          <div key={job.org} className={card}>
            <div className="flex flex-wrap justify-between items-baseline gap-x-4">
              <h3 className="text-xl font-semibold">{job.org}</h3>
              <span className="text-sm text-gray-500 dark:text-gray-400">{job.date}</span>
            </div>
            <p className="text-gray-600 dark:text-gray-300">
              {job.role} · {job.place}
            </p>
            <ul className="list-disc pl-5 mt-3 space-y-1 text-sm text-gray-700 dark:text-gray-200">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-1 mt-4">
              {job.tech.map((t) => (
                <span key={t} className="border border-black dark:border-white rounded-xl py-0.5 px-2 text-xs">
                  {t}
                </span>
              ))}
              {job.githubUrl && (
                <a
                  href={job.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto flex items-center gap-1.5 text-sm underline underline-offset-4"
                >
                  <Github size={16} /> Code
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Education() {
  return (
    <div id="education" className="w-full px-[6%] sm:px-[12%] pb-10 scroll-mt-20">
      <h2 className="text-center text-4xl sm:text-5xl font-Ovo">Education</h2>

      <div className={`${card} mt-10 mb-20 max-w-4xl mx-auto`}>
        <div className="flex flex-wrap justify-between items-baseline gap-x-4">
          <h3 className="text-xl font-semibold">
            Charotar University of Science &amp; Technology (CHARUSAT)
          </h3>
          <span className="text-sm text-gray-500 dark:text-gray-400">Jul 2023 – May 2027</span>
        </div>
        <p className="text-gray-600 dark:text-gray-300">
          B.Tech in Computer Science &amp; Engineering · Anand, Gujarat
        </p>
        <p className="mt-2 text-sm font-medium">CGPA: 8.87 / 10</p>
      </div>
    </div>
  );
}

export default Experience;
