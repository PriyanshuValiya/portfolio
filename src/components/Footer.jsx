"use client";

import Image from "next/image";
import React from "react";
import { assets } from "../../assets/assets";

function Footer() {

  return (
    <div className="mt-20">
      <div className="text-center">
        <Image src={assets.logo} alt="Priyanshu Valiya" className="w-72 mx-auto mb-2 dark:invert" />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-x-2">
          <a href="mailto:hello@priyanshuvaliya.dev">hello@priyanshuvaliya.dev</a>
          <p className="hidden sm:block">|</p>
          <a href="tel:+916351597276">+91 63515 97276</a>
        </div>
      </div>

      <div className="text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6">
        <a href="/#home">Priyanshu Valiya</a>
        <ul className="flex items-center gap-10 justify-center mt-4 sm:mt-0">
          <li>
            <a href="https://github.com/PriyanshuValiya" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/priyanshu-valiya"
              target="_blank" rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href="https://x.com/ValiyaPriyanshu?t=BguDeLByQSzAIHQ7ldhmrg&s=08"
              target="_blank" rel="noopener noreferrer"
            >
              Twitter
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Footer;
