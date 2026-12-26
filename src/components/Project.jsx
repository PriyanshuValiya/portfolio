"use client";

import React from "react";
import { assets, projects } from "../../assets/assets";
import Image from "next/image";
import { useTheme } from "../context/theme";
import { motion } from "framer-motion";
import { ExternalLink, Github, Video } from "lucide-react";

const linkCls =
  "flex items-center gap-1.5 border border-gray-500 rounded-full px-3 py-1 text-sm hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors";

function Project() {
  const { theme } = useTheme();

  return (
    <motion.div
      id="projects"
      className="w-full px-[6%] sm:px-[10%] pt-10 pb-10 scroll-mt-20"
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h4 className="text-center mb-2 text-lg font-Ovo text-gray-600 dark:text-gray-300">
        My Work
      </h4>
      <h2 className="text-center text-4xl sm:text-5xl font-Ovo text-gray-800 dark:text-white">
        Featured Projects
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10 mb-12">
        {projects.map((project) => (
          <div
            key={project.title}
            className="border-[0.5px] border-gray-400 rounded-xl p-0.5 dark:border-white overflow-hidden flex flex-col"
          >
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <Image
                src={project.image}
                alt={project.title}
                className="object-cover"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="p-5 flex flex-col flex-grow gap-3 leading-6">
              <div>
                <div className="flex flex-wrap justify-between items-baseline gap-x-3">
                  <h3 className="text-black dark:text-white text-2xl font-semibold font-Ovo">
                    {project.title}
                  </h3>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {project.date}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-sm text-gray-700 dark:text-gray-200">
                <span className="font-semibold">Problem: </span>
                {project.problem}
              </p>

              <div className="text-sm text-gray-700 dark:text-gray-200">
                <p className="font-semibold mb-1">What I built:</p>
                <ul className="list-disc pl-5 space-y-1">
                  {project.built.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>

              <p className="text-sm rounded-lg bg-gray-100 dark:bg-darkHover px-3 py-2">
                <span className="font-semibold">Result: </span>
                {project.result}
              </p>

              <div className="flex flex-wrap gap-1 mt-auto pt-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="border border-black dark:border-white rounded-xl py-0.5 px-2 text-xs"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    <Github size={16} /> Code
                  </a>
                )}
                {project.prodUrl && (
                  <a href={project.prodUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    <ExternalLink size={16} /> Live
                  </a>
                )}
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    <Video size={16} /> Demo video
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mb-20">
        <a
          href="/projects"
          className="px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2 text-lg bg-white dark:text-black"
        >
          More projects
          <Image
            src={
              theme === "dark" ? assets.right_arrow_bold : assets.right_arrow
            }
            alt=""
            className="w-4"
            width={16}
            height={16}
          />
        </a>
      </div>
    </motion.div>
  );
}

export default Project;
