import React from "react";
import { assets } from "../../assets/assets";
import Image from "next/image";
import * as motion from "motion/react-client";
import { Download, Github, Linkedin, Mail } from "lucide-react";

const btn =
  "px-6 sm:px-8 py-2.5 sm:py-3 border rounded-full flex items-center gap-2 text-base sm:text-lg";

function Header() {
  return (
    <div
      id="home"
      className="w-11/12 max-w-3xl text-center mx-auto min-h-screen flex flex-col items-center justify-center pt-28 pb-10 gap-4"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 0.8,
          delay: 0.5,
          type: "spring",
          stiffness: 100,
        }}
      >
        <Image
          src={assets.profile_img}
          alt="Priyanshu Valiya"
          className="h-[140px] w-[140px] sm:h-[180px] sm:w-[180px] rounded-full"
          width={180}
          height={180}
          priority
        />
      </motion.div>

      <motion.h3
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-2xl md:text-3xl font-Ovo"
      >
        Hello, I am <span className="font-semibold">Priyanshu Valiya</span>
      </motion.h3>

      <motion.h1
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-4xl sm:text-6xl lg:text-[66px] font-Ovo leading-tight"
      >
        Cloud &amp; DevOps Engineer
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-sm sm:text-base font-medium text-gray-600 dark:text-gray-300"
      >
        Fresher · AWS Certified (SAA-C03, CLF-C02) · B.Tech CSE, graduating May
        2027
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="max-w-2xl mx-auto text-lg md:text-xl font-Ovo"
      >
        I build CI/CD pipelines, automate AWS infrastructure with Terraform and
        run containerised workloads on Docker and Kubernetes.
      </motion.p>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mt-4"
      >
        <a
          href="/PriyanshuValiya_Resume.pdf"
          download="Priyanshu_Valiya_DevOps_Resume.pdf"
          className={`${btn} border-white bg-black text-white dark:bg-transparent`}
        >
          Resume <Download size={18} />
        </a>
        <a
          href="https://github.com/PriyanshuValiya"
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} border-gray-500 bg-white dark:text-black`}
        >
          <Github size={18} /> GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/priyanshu-valiya"
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} border-gray-500 bg-white dark:text-black`}
        >
          <Linkedin size={18} /> LinkedIn
        </a>
        <a
          href="mailto:hello@priyanshuvaliya.dev"
          className={`${btn} border-gray-500 bg-white dark:text-black`}
        >
          <Mail size={18} /> Email
        </a>
      </motion.div>
    </div>
  );
}

export default Header;
