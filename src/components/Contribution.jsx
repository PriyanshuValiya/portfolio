"use client";

import React from "react";
import Image from "next/image";
import * as motion from "motion/react-client";
import { assets } from "../../assets/assets";

function Contribution() {
  const certificates = [
    { src: assets.aws_saa, alt: "AWS Certified Solutions Architect - Associate" },
    { src: assets.aws_clf, alt: "AWS Certified Cloud Practitioner" },
    { src: assets.gssoc, alt: "GirlScript Summer of Code" },
    { src: assets.lesson_appreciation, alt: "Lesson Planning Portal Appreciation" },
  ];

  return (
    <motion.div
      className="w-full px-[12%] pb-10 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.h4
        className="text-center mb-2 text-lg font-Ovo"
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.5 }}
      >
        Wall of Fame
      </motion.h4>
      <motion.h2
        className="text-center text-5xl font-Ovo"
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        Certificates
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 mb-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
      >
        {certificates.map((cert, idx) => (
          <motion.div
            key={idx}
            className="border border-gray-300 rounded-xl cursor-pointer hover:-translate-y-1 duration-500 hover:shadow-black dark:hover:bg-darkHover dark:hover:shadow-white overflow-hidden"
            whileHover={{ scale: 1.03 }}
          >
            <div className="relative w-full aspect-[4/3]">
              <Image
                src={cert.src}
                alt={cert.alt}
                fill
                className="object-cover rounded-xl"
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default Contribution;