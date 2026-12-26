import React from "react";

// Only tools listed on the resumes.
const skillGroups = [
  {
    name: "Cloud",
    items: [
      "AWS EC2",
      "Amazon S3",
      "VPC",
      "IAM",
      "Lambda",
      "CloudFront",
      "ECS",
      "ECR",
      "Cloudflare",
    ],
  },
  { name: "Infrastructure as Code", items: ["Terraform"] },
  {
    name: "CI/CD",
    items: [
      "GitHub Actions",
      "Jenkins",
      "Azure DevOps",
      "GitHub Webhooks",
      "Event-driven Pipelines",
    ],
  },
  {
    name: "Containers & Orchestration",
    items: ["Docker", "Docker Compose", "Kubernetes", "Rancher"],
  },
  { name: "Monitoring", items: ["Amazon CloudWatch"] },
  {
    name: "Scripting & Languages",
    items: ["Bash", "Python", "JavaScript", "TypeScript", "Java"],
  },
  {
    name: "OS, Networking & Security",
    items: [
      "Linux",
      "Nginx (Reverse Proxy)",
      "Private Subnets",
      "SSL/TLS",
      "IAM Least-Privilege",
      "Keycloak (OIDC/SSO)",
      "RBAC",
    ],
  },
  {
    name: "Backend & Data",
    items: [
      "Node.js",
      "Express.js",
      ".NET (C#)",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
    ],
  },
];

function Skill() {
  return (
    <div id="skills" className="w-full px-[6%] sm:px-[12%] pt-10 scroll-mt-20">
      <h2 className="text-center text-4xl sm:text-5xl font-Ovo">
        Skills &amp; Tools
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 mb-20">
        {skillGroups.map((group) => (
          <div
            key={group.name}
            className="border-[0.5px] border-gray-400 rounded-xl p-5 dark:border-white"
          >
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">
              {group.name}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="border border-black dark:border-white rounded-xl py-0.5 px-3 text-sm leading-6"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skill;
