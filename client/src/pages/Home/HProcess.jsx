import React from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  ClipboardList,
  Search,
  FileCheck,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    title: "Share Your Concern",
    description:
      "Tell us about your situation and the assistance you are looking for. We listen carefully to understand your concerns.",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Initial Consultation",
    description:
      "We discuss your requirements, clarify important details, and understand the scope of your investigation.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Investigation Planning",
    description:
      "A suitable investigation approach is planned according to your case, requirements, and available information.",
    icon: Search,
  },
  {
    number: "04",
    title: "Findings & Updates",
    description:
      "Relevant findings and updates are communicated through an appropriate and professional process.",
    icon: FileCheck,
  },
];

const HProcess = () => {
  return (
    <section className="relative overflow-hidden bg-[#F8F5F6] py-16 md:py-20">
      {/* Background Decoration */}
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#9BC09C]/10 blur-3xl" />
      <div className="absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-[#901E3E]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#901E3E]/20 bg-white px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#901E3E]">
            <span className="h-2 w-2 rounded-full bg-[#DC2525]" />
            How We Work
          </span>

          <h2 className="text-3xl font-bold leading-tight text-[#511D43] sm:text-4xl md:text-5xl">
            Our Investigation
            <span className="text-[#DC2525]"> Process</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
            Every case deserves a thoughtful approach. We follow a clear process
            to understand your concerns and work towards finding relevant
            information.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* Connecting Line */}
          <div className="absolute left-[12%] right-[12%] top-12 hidden h-px bg-[#901E3E]/20 lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                }}
                className="group relative rounded-2xl border border-[#511D43]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#901E3E]/30 hover:shadow-xl"
              >
                {/* Icon */}
                <div className="relative z-10 mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#511D43] text-white shadow-lg shadow-[#511D43]/20 transition-all duration-300 group-hover:rotate-3 group-hover:bg-[#901E3E]">
                  <Icon size={28} strokeWidth={1.7} />

                  <span className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-[#DC2525] text-xs font-bold text-white">
                    {step.number}
                  </span>
                </div>

                <h3 className="mb-2 text-lg font-bold text-[#511D43] transition-colors group-hover:text-[#901E3E]">
                  {step.title}
                </h3>

                <p className="text-sm leading-6 text-gray-600">
                  {step.description}
                </p>

                <div className="mt-5 h-1 w-12 rounded-full bg-[#DC2525] transition-all duration-300 group-hover:w-20" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#511D43] px-6 py-7 text-center sm:px-8 lg:flex-row lg:text-left"
        >
          <div>
            <h3 className="text-2xl font-bold text-white md:text-3xl">
              Need Help With an Investigation?
            </h3>
            <p className="mt-2 text-sm leading-7 text-white/75 md:text-base">
              Start with a conversation. Tell us what you need help with.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#DC2525] px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#511D43]"
          >
            Get in Touch
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default HProcess;
