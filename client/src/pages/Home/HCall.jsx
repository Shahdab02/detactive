import React from "react";
import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  ArrowRight,
  LockKeyhole,
} from "lucide-react";
import { Link } from "react-router-dom";

const HCall = () => {
  return (
    <section className="relative overflow-hidden bg-[#511D43] py-14 md:py-20">
      {/* Background Decorations */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
      <div className="absolute -bottom-40 -right-20 h-[450px] w-[450px] rounded-full bg-[#DC2525]/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] px-6 py-9 text-center shadow-2xl backdrop-blur-sm sm:px-12 md:py-10"
        >
          {/* Decorative Accent */}
          <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#9BC09C] via-[#DC2525] to-[#901E3E]" />

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#9BC09C]/30 bg-[#9BC09C]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#9BC09C]">
            <ShieldCheck size={15} />
            Your Concerns Matter
          </div>

          {/* Heading */}
          <h2 className="mx-auto max-w-4xl text-3xl font-bold leading-tight text-white sm:text-4xl md:text-4xl lg:text-5xl">
            When You Need Answers,
            <span className="block text-[#9BC09C]">
              Start With a Conversation.
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/70 md:text-base">
            Every situation is different. Share your concerns with our team and
            discuss the investigation support that may be suitable for your
            needs.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="tel:+917982009882"
              className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#DC2525] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#511D43] sm:w-auto"
            >
              <Phone size={19} />
              Call Us: +91 79820 09882
            </a>

            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-3 rounded-lg border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#511D43] sm:w-auto"
            >
              Contact Our Team
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Trust Points */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-white/10 pt-6">
            <div className="flex items-center gap-2 text-sm text-white/70">
              <LockKeyhole size={17} className="text-[#9BC09C]" />
              Discreet Communication
            </div>

            <div className="flex items-center gap-2 text-sm text-white/70">
              <ShieldCheck size={17} className="text-[#9BC09C]" />
              Professional Approach
            </div>

            <div className="flex items-center gap-2 text-sm text-white/70">
              <MessageCircle size={17} className="text-[#9BC09C]" />
              Personal Consultation
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HCall;
