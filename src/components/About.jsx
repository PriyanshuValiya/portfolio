"use client";

import React from "react";
import { assets, infoList } from "../../assets/assets";
import Image from "next/image";
import { useTheme } from "../context/theme";
import * as motion from "motion/react-client";

function About() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.div
      id="about"
      className="w-full px-[12%] pt-10 pb-10 scroll-mt-20"
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <motion.h4
        className="text-center mb-2 text-lg font-Ovo"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        Introduction
      </motion.h4>
      <motion.h2 className="text-center text-5xl font-Ovo">About me</motion.h2>

      <motion.div
        className="flex w-full flex-col items-center gap-10 mt-8 mb-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="w-full max-w-3xl pt-4">
          <div className="mb-10 font-Ovo justify-center text-lg leading-relaxed space-y-5">
            <p>
              I'm a 2x AWS Certified Full Stack Developer based in India,
              passionate about building cloud native architect, AI-integrated systems that
              are production ready by design. I focus on architecting scalable
              microservices, automating CI/CD pipelines, and deploying reliable
              workloads on AWS.
            </p>
            <p>
              I enjoy diving deep into system design and backend architecture to
              ensure performance, reliability, and cost-efficiency at every
              layer of the stack.
            </p>
            <p>
              Beyond terminal, I actively contribute to open-source communities
              and enjoy leading engineering efforts end-to-end from initial
              design through deployment.
            </p>
          </div>

          <motion.ul
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {infoList.map((ele, idx) => (
              <motion.li
                className="border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:-translate-y-1 duration-500 hover:shadow-black dark:border-white dark:hover:shadow-white dark:hover:bg-darkHover/50"
                key={idx}
                whileInView={{ scale: 1.05 }}
              >
                <Image
                  src={theme === "dark" ? ele.iconDark : ele.icon}
                  alt={ele.title}
                  className="w-7 mt-3"
                />
                <h3 className="my-4 font-semibold text-gray-700 dark:text-white">
                  {ele.title}
                </h3>
                <p className="text-gray-600 text-sm dark:text-white/80">
                  {ele.description}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default About;
