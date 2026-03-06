import Image from "next/image";
import React from "react";

const skills = [
  // Languages
  {
    name: "TypeScript",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg",
    height: 70,
    width: 70,
  },
  {
    name: "Java",
    logo: "https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg",
    height: 60,
    width: 60,
  },
  // Frontend
  {
    name: "React",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
    height: 80,
    width: 80,
  },
  {
    name: "Next.js",
    logo: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg",
    height: 110,
    width: 110,
  },
  // Backend
  {
    name: "Node.js",
    logo: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg",
    height: 100,
    width: 100,
  },
  {
    name: "Express",
    logo: "https://upload.wikimedia.org/wikipedia/commons/6/64/Expressjs.png",
    height: 150,
    width: 150,
  },
  // Cloud & DevOps
  {
    name: "AWS",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
    height: 90,
    width: 90,
  },
  {
    name: "Docker",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Docker_%28container_engine%29_logo.svg",
    height: 150,
    width: 150,
  },
  {
    name: "Kubernetes",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/39/Kubernetes_logo_without_workmark.svg",
    height: 90,
    width: 90,
  },
  {
    name: "Terraform",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0FmSZfsRKTWxBzBlE-eDYyi9o5zpa4HdMRA&s",
    height: 110,
    width: 110,
  },
  {
    name: "Nginx",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Nginx_logo.svg",
    height: 110,
    width: 110,
  },
  {
    name: "Cloudflare",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/94/Cloudflare_Logo.png",
    height: 110,
    width: 110,
  },
  {
    name: "GitHub Actions",
    logo: "https://avatars.githubusercontent.com/u/44036562?s=200&v=4",
    height: 70,
    width: 70,
  },
  // Databases
  {
    name: "PostgreSQL",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/29/Postgresql_elephant.svg",
    height: 70,
    width: 70,
  },
  {
    name: "MySQL",
    logo: "https://upload.wikimedia.org/wikipedia/en/d/dd/MySQL_logo.svg",
    height: 100,
    width: 100,
  },
  {
    name: "MongoDB",
    logo: "https://www.svgrepo.com/show/331488/mongodb.svg",
    height: 80,
    width: 80,
  },
  {
    name: "Supabase",
    logo: "https://www.vectorlogo.zone/logos/supabase/supabase-icon.svg",
    height: 70,
    width: 70,
  },
  {
    name: "Pinecone",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0PTkg-v8wZ-BuZEjG1XCfe9XLwW5B2HipfA&s",
    height: 160,
    width: 160,
  },
  // Tools
  {
    name: "Git",
    logo: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Git-logo.svg",
    height: 100,
    width: 100,
  },
  {
    name: "Prisma",
    logo: "https://images.icon-icons.com/3914/PNG/512/prisma_logo_icon_248778.png",
    height: 70,
    width: 70,
  },
  {
    name: "Inngest",
    logo: "https://www.inngest.com/favicon-june-2025-light.svg",
    height: 100,
    width: 100,
  },
  {
    name: "Linux",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/35/Tux.svg",
    height: 70,
    width: 70,
  },
];

function Skill() {
  return (
    <div className="mt-8">
      <h2 className="text-center text-5xl font-Ovo">Skills & Tools</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 mt-8 mb-20 px-10 sm:px-20">
        {skills.map((skill, idx) => (
          <div
            key={idx}
            className="h-36 flex flex-col items-center justify-center p-4 border-[0.5px] border-gray-400 rounded-xl hover:-translate-y-1 duration-500 hover:shadow-black dark:bg-white dark:border-white dark:hover:shadow-white"
          >
            <Image
              src={skill.logo}
              alt={skill.name}
              width={skill.width}
              height={skill.height}
              className="mb-2"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skill;
