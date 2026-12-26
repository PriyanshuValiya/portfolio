"use client";

import React from "react";
import Image from "next/image";
import * as motion from "motion/react-client";
import { ExternalLink } from "lucide-react";
import { assets } from "../../assets/assets";

const certificates = [
  {
    src: assets.aws_saa,
    title: "AWS Certified Solutions Architect – Associate",
    meta: "SAA-C03 · Feb 2026",
    verifyUrl:
      "https://www.credly.com/badges/7650d95a-b25c-4d10-8152-820cb8f734be/public_url",
  },
  {
    src: assets.aws_clf,
    title: "AWS Certified Cloud Practitioner",
    meta: "CLF-C02 · Jan 2026",
    verifyUrl:
      "https://www.credly.com/badges/2351c7ce-ceab-4735-8fba-061fc598c3b9/public_url",
  },
  {
    src: assets.gssoc,
    title: "GirlScript Summer of Code 2024 Extended",
    meta: "Open-source contributor · Oct – Nov 2024",
  },
  {
    src: assets.lesson_appreciation,
    title: "Project Achievement – Lesson Planning Portal",
    meta: "Appreciation from CHARUSAT DEPSTAR",
  },
];

function Contribution() {
  return (
    <motion.div
      id="certifications"
      className="w-full px-[6%] sm:px-[12%] pb-10 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h4 className="text-center mb-2 text-lg font-Ovo">
        Certifications &amp; Recognition
      </h4>
      <h2 className="text-center text-4xl sm:text-5xl font-Ovo">
        Certifications
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 mb-20">
        {certificates.map((cert) => (
          <div
            key={cert.title}
            className="border border-gray-300 rounded-xl overflow-hidden flex flex-col"
          >
            <div className="relative w-full aspect-[4/3]">
              <Image
                src={cert.src}
                alt={cert.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="p-4 flex flex-col gap-1 leading-6 flex-grow">
              <h3 className="font-semibold text-gray-800 dark:text-white">
                {cert.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {cert.meta}
              </p>
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-2 text-sm font-medium underline underline-offset-4 flex items-center gap-1"
                >
                  Verify on Credly <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default Contribution;
