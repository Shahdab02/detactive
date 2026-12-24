import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  LockKeyhole,
  Search,
  ChevronDown,
} from "lucide-react";

import heroImage from "../../assets/images/home/Hero.jpeg";

const HHero = () => {
  return (
    <section className="relative flex min-h-[620px] items-center overflow-hidden bg-[#24151F] sm:min-h-[640px] lg:min-h-[680px]">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Vision Detective Service Investigation"
          className="h-full w-full object-cover object-[62%_center] sm:object-center"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(36,21,31,0.96)_0%,rgba(81,29,67,0.9)_100%)] sm:bg-[linear-gradient(90deg,#24151F_0%,#511D43_38%,rgba(81,29,67,0.98)_58%,rgba(36,21,31,0.25)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#24151F]/70 via-transparent to-transparent" />
      </div>

      <div className="absolute top-20 right-10 hidden h-72 w-72 rounded-full border border-white/10 lg:block" />
      <div className="absolute top-28 right-20 hidden h-52 w-52 rounded-full border border-white/10 lg:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#9BC09C]/40 bg-[#511D43]/50 px-3 py-2 backdrop-blur-md sm:mb-6 sm:gap-3 sm:px-5 sm:py-2.5"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9BC09C] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#9BC09C]" />
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[1.2px] text-[#DCEBDD] sm:text-xs sm:tracking-[2px]">
              Professional Private Detective Agency
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-[clamp(2.25rem,8vw,3rem)] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl sm:leading-[1.12] md:text-6xl lg:text-[64px]"
          >
            <span className="block">When The Truth</span>
            <span className="text-[#9BC09C]">Matters Most.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-5 max-w-xl text-sm leading-6 text-white/80 sm:mt-6 sm:text-base sm:leading-7 lg:text-lg"
          >
            Some questions deserve clear answers. At Vision Detective Service,
            we provide professional investigation support for personal,
            matrimonial and corporate matters with discretion, care and a
            responsible approach.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4"
          >
            <Link
              to="/contact"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-md bg-[#DC2525] px-6 py-3.5 font-bold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#901E3E] sm:w-auto sm:px-7"
            >
              Talk To Investigator
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/services"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-md border border-white/50 px-6 py-3.5 font-bold text-white transition-all duration-300 hover:border-[#9BC09C] hover:bg-white hover:text-[#511D43] sm:w-auto sm:px-7"
            >
              <Search size={19} />
              Explore Our Services
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-7 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-white/20 pt-5 sm:mt-10 sm:flex sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-4 sm:pt-6"
          >
            <div className="flex items-center gap-2.5 sm:gap-3">
              <ShieldCheck size={21} className="shrink-0 text-[#9BC09C]" />
              <span className="text-sm font-medium text-white/85">
                Professional Approach
              </span>
            </div>
            <div className="flex items-center gap-2.5 sm:gap-3">
              <LockKeyhole size={21} className="shrink-0 text-[#9BC09C]" />
              <span className="text-sm font-medium text-white/85">
                Confidential Enquiries
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 lg:flex">
        <span className="text-[10px] uppercase tracking-[3px]">
          Discover More
        </span>
        <ChevronDown size={20} className="animate-bounce text-[#9BC09C]" />
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#511D43] via-[#DC2525] to-[#9BC09C]" />
    </section>
  );
};

export default HHero;
