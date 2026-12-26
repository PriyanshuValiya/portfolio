"use client";

import React from "react";
import { moreProjects } from "../../../assets/assets";
import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { ExternalLink, Github } from "lucide-react";

function Projects() {
  return (
    <div>
      <Navbar />

      <h1 className="text-center text-4xl sm:text-5xl font-Ovo mt-32">
        More Projects
      </h1>
      <p className="text-center mt-2 px-6">
        Earlier full-stack and open-source work.{" "}
        <a href="/#projects" className="underline underline-offset-4">
          Back to featured Cloud/DevOps projects
        </a>
      </p>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-10 mb-8 px-6 sm:px-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {moreProjects.map((project, idx) => (
          <motion.div
            className="border-[0.5px] border-gray-400 rounded-xl p-0.5 hover:-translate-y-1 duration-500 hover:shadow-black dark:border-white dark:hover:shadow-white dark:hover:bg-darkHover/50 overflow-hidden flex flex-col h-full"
            key={idx}
            whileInView={{ scale: 1.05 }}
          >
            {/* Consistent Image Height */}
            <div className="relative aspect-video overflow-hidden rounded-lg">
              <Image
                src={project.image}
                alt={project.title}
                className="hover:scale-105 duration-200 object-cover"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>

            <div className="p-4 flex flex-col flex-grow">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-black dark:text-white text-xl font-semibold font-Ovo">
                  {project.title}
                </h3>
                <div className="flex gap-x-3 text-gray-600 dark:text-gray-300">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="hover:text-black dark:hover:text-white transition-colors"
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {project.prodUrl && (
                    <a
                      href={project.prodUrl}
                      target="_blank"
                      className="hover:text-black dark:hover:text-white transition-colors"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1 mt-4">
                {project.tech.map((ele, idx) => (
                  <p
                    key={idx}
                    className="border border-black dark:border-white rounded-xl py-1 px-2 text-xs"
                  >
                    {ele}
                  </p>
                ))}
              </div>

              {/* Safety check for feats to prevent mapping error */}
              {(project.feats || []).length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <ul className="list-disc list-inside text-sm text-gray-700 dark:text-gray-300">
                    {project.feats.map((feat, idx) => (
                      <li key={idx} className="truncate">
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default Projects;
