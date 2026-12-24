import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  LockKeyhole,
  Search,
  Target,
  Users,
  FileCheck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import whyImage from "../../assets/images/home/why.jpg";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Professional Approach",
    description:
      "Every enquiry is handled with attention, responsibility and a professional mindset.",
  },
  {
    icon: LockKeyhole,
    title: "Confidential Handling",
    description:
      "We treat client information and sensitive enquiries with appropriate discretion.",
  },
  {
    icon: Search,
    title: "Focused Fact-Finding",
    description:
      "Our approach focuses on relevant information and carefully conducted enquiries.",
  },
  {
    icon: Target,
    title: "Case-Specific Solutions",
    description:
      "We understand that every situation is different and requires individual attention.",
  },
  {
    icon: Users,
    title: "Client-Centred Support",
    description:
      "We listen to your concerns and help you understand the available investigation options.",
  },
  {
    icon: FileCheck,
    title: "Clear Communication",
    description:
      "We aim to maintain clear communication about the enquiry process and its scope.",
  },
];

const HWhyUs = () => {
  return (
    <section className="relative py-16 lg:py-20 bg-white overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#9BC09C]/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={whyImage}
                alt="Investigation planning and evidence analysis"
                loading="lazy"
                className="h-[280px] w-full object-cover sm:h-[360px] lg:h-[460px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#511D43]/75 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 lg:right-auto lg:max-w-[60%]">
                <span className="text-[#9BC09C] text-xs font-bold tracking-[3px] uppercase">
                  Vision Detective Service
                </span>

                <h3 className="text-white text-2xl sm:text-3xl font-extrabold mt-3 max-w-md leading-tight">
                  A Responsible Approach To Every Investigation.
                </h3>
              </div>
            </div>

            {/* Decorative Border */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-[#DC2525] rounded-tl-2xl -z-10" />
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="pt-5 lg:pt-0"
          >
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[2px] bg-[#DC2525]" />

              <span className="text-[#901E3E] text-xs font-bold uppercase tracking-[3px]">
                Why Choose Us
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#511D43] leading-tight">
              Your Concerns.
              <br />
              <span className="text-[#DC2525]">Our Commitment.</span>
            </h2>

            <p className="text-gray-500 text-base leading-7 mt-5">
              Choosing an investigation agency is an important decision. We
              believe in responsible enquiry handling, clear communication and
              an approach that respects the sensitivity of every case.
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 mt-7">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: (index % 2) * 0.1,
                    }}
                    className="flex gap-4 group"
                  >
                    <div className="shrink-0 w-11 h-11 rounded-lg bg-[#F8F1F5] flex items-center justify-center text-[#901E3E] group-hover:bg-[#511D43] group-hover:text-white transition-all duration-300">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h3 className="text-[#511D43] font-bold text-base">
                        {benefit.title}
                      </h3>

                      <p className="text-gray-500 text-sm leading-6 mt-2">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-[#DC2525] hover:bg-[#901E3E] text-white px-7 py-3.5 rounded-md font-bold transition-all duration-300 hover:-translate-y-1 shadow-lg"
              >
                Discuss Your Case
                <ArrowRight size={19} />
              </Link>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <CheckCircle2 size={19} className="text-[#9BC09C]" />
                Individual Attention
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HWhyUs;
