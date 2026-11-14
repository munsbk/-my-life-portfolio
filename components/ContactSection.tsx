"use client";

import { useState } from "react";
import {
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaPhone,
  FaWhatsapp,
  FaArrowUp,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { SiGooglescholar } from "react-icons/si";

export default function ContactSection() {
  const [showContact, setShowContact] = useState("");

  const baseIcon =
    "flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 bg-white text-xl text-slate-800 shadow-lg transition duration-300 hover:-translate-y-2 hover:text-white hover:shadow-2xl dark:border-white/20 dark:bg-white/10 dark:text-white dark:shadow-purple-900/30";

  const pill =
    "mt-3 max-w-[260px] break-words rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold shadow-sm dark:border-white/10 dark:bg-black/30";

  return (
    <footer className="mt-24 w-full">
      <div className="relative w-full overflow-hidden border-t border-slate-200 bg-gradient-to-br from-slate-50 via-white to-purple-50 px-6 py-20 text-center text-slate-900 transition-colors duration-300 sm:px-10 lg:px-16 dark:border-purple-500/20 dark:from-[#111827] dark:via-[#1d2a3d] dark:to-[#0b0b0f] dark:text-white">
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-70" />

        <div className="absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full bg-purple-500/10 blur-3xl dark:bg-purple-600/20" />

        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-300">
            Get In Touch
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Let&apos;s Connect
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base dark:text-gray-300">
            Reach me through my professional and personal platforms.
          </p>

          <div className="mx-auto mt-10 flex max-w-2xl flex-wrap items-start justify-center gap-4 sm:gap-5">
            <a
              href="https://www.linkedin.com/in/mkawsareteruet"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={`${baseIcon} hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:shadow-[#0A66C2]/50`}
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://web.facebook.com/mohamod.kowsar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={`${baseIcon} hover:border-[#1877F2] hover:bg-[#1877F2] hover:shadow-[#1877F2]/50`}
            >
              <FaFacebookF />
            </a>

            <div className="flex flex-col items-center">
              <button
                type="button"
                aria-label="Show WhatsApp number"
                onClick={() =>
                  setShowContact(showContact === "whatsapp" ? "" : "whatsapp")
                }
                className={`${baseIcon} hover:border-[#25D366] hover:bg-[#25D366] hover:shadow-[#25D366]/50`}
              >
                <FaWhatsapp />
              </button>

              {showContact === "whatsapp" && (
                <p className={`${pill} text-green-700 dark:text-green-300`}>
                  +8801857835311
                </p>
              )}
            </div>

            <div className="flex flex-col items-center">
              <button
                type="button"
                aria-label="Show phone number"
                onClick={() =>
                  setShowContact(showContact === "phone" ? "" : "phone")
                }
                className={`${baseIcon} hover:border-purple-500 hover:bg-purple-600 hover:shadow-purple-500/50`}
              >
                <FaPhone />
              </button>

              {showContact === "phone" && (
                <p className={`${pill} text-purple-700 dark:text-purple-300`}>
                  +8801857835311
                </p>
              )}
            </div>

            <div className="flex flex-col items-center">
              <button
                type="button"
                aria-label="Show email address"
                onClick={() =>
                  setShowContact(showContact === "email" ? "" : "email")
                }
                className={`${baseIcon} hover:border-[#EA4335] hover:bg-[#EA4335] hover:shadow-[#EA4335]/50`}
              >
                <MdEmail />
              </button>

              {showContact === "email" && (
                <p className={`${pill} text-red-700 dark:text-red-300`}>
                  mkawsar.eteruet@gmail.com
                </p>
              )}
            </div>

            <a
              href="https://github.com/munsbk"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={`${baseIcon} hover:border-[#181717] hover:bg-[#181717] hover:shadow-black/30 dark:hover:shadow-white/30`}
            >
              <FaGithub />
            </a>

            <a
              href="https://scholar.google.com/citations?user=ZMXDPAoAAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Scholar"
              className={`${baseIcon} hover:border-[#4285F4] hover:bg-[#4285F4] hover:shadow-[#4285F4]/50`}
            >
              <SiGooglescholar />
            </a>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mx-auto mt-10 flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/10 dark:text-white"
          >
            <FaArrowUp />
            Back to Top
          </button>

          <p className="mt-10 text-xs text-slate-500 dark:text-gray-500">
            © {new Date().getFullYear()} Mohammad Kawsar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}