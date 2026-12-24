import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Eye,
  Search,
  CheckCircle2,
  Target,
} from "lucide-react";

import aboutImage from "../../assets/images/home/About.jpg";

const features = [
  {
    icon: ShieldCheck,
    title: "Discreet Approach",
    description:
      "We handle enquiries with care and appropriate confidentiality.",
  },
  {
    icon: Search,
    title: "Focused Investigation",
    description:
      "Every case receives attention based on its unique requirements.",
  },
  {
    icon: Eye,
    title: "Attention to Detail",
    description:
      "We focus on relevant information and responsible fact-finding.",
  },
  {
    icon: Target,
    title: "Client-Focused",
    description: "Our approach is shaped around your concerns and objectives.",
  },
];

const HAbout = () => {
  return (
    <section className="relative py-16 lg:py-20 bg-white overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#9BC09C]/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={aboutImage}
                alt="Professional investigator at work"
                loading="lazy"
                className="h-[280px] w-full object-cover sm:h-[360px] lg:h-[440px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#511D43]/60 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-6 sm:p-9 lg:max-w-[65%]">
                <span className="text-[#9BC09C] uppercase tracking-[3px] text-xs font-bold">
                  Vision Detective Service
                </span>

                <h3 className="text-white text-2xl sm:text-3xl font-bold mt-3 max-w-sm">
                  Seeking Clarity Through Responsible Investigation
                </h3>
              </div>
            </div>

            {/* Decorative Border */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-[#DC2525] rounded-tl-2xl -z-10" />
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="pt-4 lg:pt-0"
          >
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[2px] bg-[#DC2525]" />

              <span className="text-[#901E3E] text-xs font-bold tracking-[3px] uppercase">
                About Our Agency
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] leading-tight font-extrabold text-[#511D43]">
              Uncovering Facts.
              <br />
              <span className="text-[#DC2525]">Understanding Truth.</span>
            </h2>

            {/* Description */}
            <p className="text-gray-600 leading-7 mt-5 text-base">
              Vision Detective Service is a private investigation agency focused
              on helping individuals and organisations address important
              personal and professional concerns.
            </p>

            <p className="text-gray-500 leading-7 mt-3 text-sm sm:text-base">
              From matrimonial enquiries and background verification to
              corporate and personal investigations, we approach every
              assignment with professionalism, discretion and attention to
              detail.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-7">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div key={index} className="flex gap-4 group">
                    <div className="shrink-0 w-12 h-12 flex items-center justify-center bg-[#F8F1F5] text-[#901E3E] rounded-lg group-hover:bg-[#511D43] group-hover:text-white transition-all duration-300">
                      <Icon size={23} />
                    </div>

                    <div>
                      <h3 className="text-[#511D43] font-bold text-base">
                        {feature.title}
                      </h3>

                      <p className="text-gray-500 text-sm leading-6 mt-1">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap items-center gap-6 mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-3 bg-[#511D43] hover:bg-[#901E3E] text-white px-6 py-3.5 rounded-md font-bold transition-all duration-300 hover:-translate-y-1"
              >
                Discover More
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#9BC09C]/30 flex items-center justify-center">
                  <CheckCircle2 size={21} className="text-[#511D43]" />
                </div>

                <span className="text-sm font-semibold text-gray-600">
                  Client-Focused Service
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HAbout;
