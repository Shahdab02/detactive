import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Users,
  Search,
  FileText,
  Target,
  Eye,
  LockKeyhole,
  Scale,
  Wallet,
  MessageCircle,
  ThumbsUp,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

import HeroImage from "../../assets/images/home/Hero.jpeg";
import AboutImage from "../../assets/images/home/About.jpg";
import WhyImage from "../../assets/images/home/why.jpg";

const trustPoints = [
  { icon: LockKeyhole, title: "Confidential Case Handling" },
  { icon: Users, title: "Professional Approach" },
  { icon: Scale, title: "Responsible Investigation Practices" },
  { icon: Wallet, title: "Transparent Pricing Discussion" },
  { icon: MessageCircle, title: "Clear Communication" },
  { icon: Search, title: "Focused Fact-Finding" },
  { icon: FileText, title: "Detailed Reporting" },
  { icon: ShieldCheck, title: "Client-Focused Support" },
];

const features = [
  {
    icon: Users,
    title: "Professional Approach",
    description:
      "Every enquiry is approached with attention, care, and an understanding of client requirements.",
  },
  {
    icon: LockKeyhole,
    title: "Confidential Handling",
    description:
      "We understand the sensitive nature of investigations and value the privacy of every client.",
  },
  {
    icon: Search,
    title: "Focused Investigation",
    description:
      "Investigation strategies are considered according to the nature and requirements of each case.",
  },
  {
    icon: FileText,
    title: "Detailed Reporting",
    description:
      "Relevant findings are organized and communicated through a clear reporting process.",
  },
];

const About = () => {
  return (
    <main className="overflow-hidden bg-white">
      {/* ABOUT BANNER */}
      <section
        className="relative flex min-h-[300px] items-center bg-cover bg-center py-20 md:min-h-[370px]"
        style={{ backgroundImage: `url(${HeroImage})` }}
      >
        <div className="absolute inset-0 bg-[#101827]/80" />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-4 inline-block bg-[#DC2525] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
              Who We Are
            </span>

            <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
              About Us
            </h1>

            <div className="mt-5 flex items-center gap-3 text-sm text-white/75">
              <Link to="/" className="transition hover:text-[#9BC09C]">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-white">About Us</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT INTRODUCTION */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl rounded-bl-[65px] shadow-xl">
              <img
                src={AboutImage}
                alt="Vision Detective Service investigation"
                className="h-[280px] w-full object-cover sm:h-[350px] lg:h-[450px]"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="pt-5 lg:pt-0"
          >
            <span className="inline-block bg-[#DC2525] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
              About Vision
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#511D43] sm:text-4xl">
              Why Choose Vision Detective Service?
            </h2>

            <div className="mt-4 h-1 w-16 rounded-full bg-[#DC2525]" />

            <p className="mt-6 text-base leading-8 text-gray-600">
              Vision Detective Service specializes in personal, corporate,
              matrimonial, legal, surveillance, and background investigations.
              We focus on understanding each client's requirements and following
              a professional, ethical, and discreet approach.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
              Our objective is to help clients make informed decisions by
              providing relevant information, clear communication, and
              case-specific investigation support.
            </p>

            <div className="mt-8 grid gap-x-6 gap-y-6 sm:grid-cols-2">
              {[
                { icon: Users, title: "Client-Focused Support" },
                { icon: ShieldCheck, title: "Discreet Approach" },
                { icon: Search, title: "Focused Fact-Finding" },
                { icon: FileText, title: "Detailed Reporting" },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#9BC09C]/20 text-[#901E3E]">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-sm font-semibold text-[#511D43]">
                      {item.title}
                    </h3>
                  </div>
                );
              })}
            </div>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#DC2525] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#511D43]"
            >
              Talk to Our Team
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-[#F8F5F6] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-block bg-[#DC2525] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
              Our Purpose
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#511D43] sm:text-4xl">
              Our Mission & Vision
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Guided by professionalism, responsibility, and a commitment to
              helping clients understand their concerns.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-[#511D43]/10 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl md:p-10"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-[#511D43] text-white">
                <Target size={32} />
              </div>

              <h3 className="text-2xl font-bold text-[#511D43]">Our Mission</h3>

              <p className="mt-5 leading-8 text-gray-600">
                Our mission is to provide professional investigation support
                through careful fact-finding, responsible practices,
                confidential communication, and a clear understanding of every
                client's requirements.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="rounded-2xl border border-[#901E3E]/10 bg-[#511D43] p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl md:p-10"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-white/10 text-[#9BC09C]">
                <Eye size={32} />
              </div>

              <h3 className="text-2xl font-bold text-white">Our Vision</h3>

              <p className="mt-5 leading-8 text-white/75">
                Our vision is to build a trusted investigation service focused
                on ethical practices, professional communication, client
                privacy, and reliable support for individuals and organizations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHY CLIENTS TRUST US */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-[#DC2525] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
              Why Choose Us
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#511D43] sm:text-4xl">
              Why Clients Trust Us
            </h2>

            <div className="mt-4 h-1 w-16 rounded-full bg-[#DC2525]" />

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-600">
              We understand that choosing an investigation service requires
              confidence and careful consideration. Our approach focuses on
              communication, discretion, and understanding each case.
            </p>

            {/* Trust Points */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {trustPoints.map((point, index) => {
                const Icon = point.icon;

                return (
                  <motion.div
                    key={point.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.07 }}
                    className="flex min-h-[58px] items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-3 transition-all duration-300 hover:border-[#901E3E]/30 hover:shadow-md"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F8F0E0] text-[#DC2525]">
                      <Icon size={18} />
                    </div>

                    <span className="text-sm font-semibold text-[#511D43]">
                      {point.title}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl rounded-bl-[75px] shadow-xl">
              <img
                src={WhyImage}
                alt="Investigation planning and research"
                className="h-[280px] w-full object-cover sm:h-[350px] lg:h-[430px]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY WE WORK DIFFERENTLY */}
      <section className="bg-[#F8F5F6] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-block bg-[#DC2525] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
              Our Values
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#511D43] sm:text-4xl">
              What Makes Our Approach Different?
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              We believe every investigation deserves attention, responsibility,
              and a professional approach.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#901E3E]/20 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#511D43] text-white transition-colors group-hover:bg-[#DC2525]">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-lg font-bold text-[#511D43]">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {feature.description}
                  </p>

                  <div className="mt-6 h-1 w-10 rounded-full bg-[#DC2525] transition-all group-hover:w-16" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
