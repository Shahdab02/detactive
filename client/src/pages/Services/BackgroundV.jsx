import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  UserCheck,
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
  FileCheck,
  Search,
  ClipboardCheck,
  Building2,
  BadgeCheck,
  LockKeyhole,
  CheckCircle2,
  ArrowRight,
  Phone,
  ChevronDown,
  Fingerprint,
  Users,
  Shield,
} from "lucide-react";

import HeroImage from "../../assets/images/servicess/background-verfi.jpg"

const services = [
  {
    icon: UserCheck,
    title: "Identity Verification",
    description:
      "Verification of identity details through appropriate and legally accessible sources.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Employment Verification",
    description:
      "Review of employment history, previous work experience and professional background.",
  },
  {
    icon: GraduationCap,
    title: "Education Verification",
    description:
      "Verification of academic qualifications, educational records and credentials.",
  },
  {
    icon: MapPin,
    title: "Address Verification",
    description:
      "Verification of residential and permanent address information through lawful methods.",
  },
  {
    icon: Building2,
    title: "Business Verification",
    description:
      "Background checks on business entities, vendors and potential professional partners.",
  },
  {
    icon: Users,
    title: "Reference Verification",
    description:
      "Professional reference checks to understand an individual's work history and credibility.",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Reduce Potential Risks",
    description:
      "Identify inconsistencies and potential concerns before making important decisions.",
  },
  {
    icon: BadgeCheck,
    title: "Make Informed Decisions",
    description:
      "Use verified information to make more confident personal and professional choices.",
  },
  {
    icon: LockKeyhole,
    title: "Confidential Handling",
    description:
      "Your inquiry and investigation information are handled with appropriate confidentiality.",
  },
  {
    icon: FileCheck,
    title: "Detailed Reporting",
    description:
      "Receive a structured report based on information that can be lawfully verified.",
  },
];

const process = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Share Your Requirement",
    description:
      "Tell us about the person, company or details you want to verify.",
  },
  {
    number: "02",
    icon: Search,
    title: "Verification Planning",
    description:
      "Our team reviews the request and identifies appropriate verification methods.",
  },
  {
    number: "03",
    icon: Fingerprint,
    title: "Investigation",
    description:
      "Verification is conducted using lawful and appropriate sources and methods.",
  },
  {
    number: "04",
    icon: FileCheck,
    title: "Final Report",
    description:
      "Receive a clear report of the findings and available verified information.",
  },
];

const faqs = [
  {
    question: "What is background verification?",
    answer:
      "Background verification is a process of checking relevant personal, professional, educational or business information to help establish its accuracy and consistency.",
  },
  {
    question: "What details can be verified?",
    answer:
      "Depending on the requirement, verification may include identity, employment, education, address, business details and professional references.",
  },
  {
    question: "How long does background verification take?",
    answer:
      "The time depends on the type of verification, availability of records, locations involved and the cooperation of relevant parties.",
  },
  {
    question: "Is my information kept confidential?",
    answer:
      "We handle client information with appropriate confidentiality and follow applicable privacy and legal requirements.",
  },
  {
    question: "Can I request verification for a business or employee?",
    answer:
      "Yes. We can discuss employee, vendor, business and professional background verification requirements, subject to lawful access and necessary authorization.",
  },
];

const BackgroundV = () => {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[360px] items-center bg-[#511D43] bg-cover bg-center py-10 sm:min-h-[400px] sm:py-12 md:min-h-[460px] md:py-14">
        <div className="absolute inset-0">
          <img
            src={HeroImage}
            alt="Professional background verification services"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#211020]/95 via-[#511D43]/80 to-[#511D43]/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-[#DC2525] px-4 py-2 text-xs font-bold uppercase tracking-widest text-white"
            >
              <ShieldCheck size={17} />
              TRUST • TRANSPARENCY • VERIFICATION
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
            >
              Know Who You
              <span className="block text-[#9BC09C]">
                Are Dealing With.
              </span>
              Verify With Confidence.
            </motion.h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
              Make informed personal and professional decisions with reliable
              background verification services. We help you verify important
              details through structured and confidential investigation.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#DC2525] px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#511D43] sm:w-auto"
              >
                Get Free Consultation
                <ArrowRight size={19} />
              </Link>

              <a
                href="tel:+917982009882"
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg border border-white/40 px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#511D43] sm:w-auto"
              >
                <Phone size={19} />
                Call Now
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#9BC09C]" />
                Confidential Approach
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#9BC09C]" />
                Structured Verification
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-[#901E3E] font-bold tracking-widest text-sm uppercase">
              About Our Services
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#511D43] mt-4 leading-tight">
              Accurate Information Helps You Make Better Decisions
            </h2>

            <p className="text-gray-600 mt-6 leading-8">
              Background verification plays an important role in personal,
              professional and business decisions. Whether you are hiring an
              employee, selecting a business partner or verifying important
              information, checking relevant details can help reduce uncertainty.
            </p>

            <p className="text-gray-600 mt-4 leading-8">
              Vision Detective Service provides structured background
              verification assistance tailored to your requirements. Our
              approach focuses on responsible information gathering,
              confidentiality and clear reporting.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-8 font-bold text-[#901E3E] hover:text-[#DC2525]"
            >
              Discuss Your Requirement <ArrowRight size={19} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -top-5 -left-5 w-32 h-32 bg-[#9BC09C]/30 rounded-2xl" />
            <div className="relative bg-[#F8F5F6] rounded-3xl p-7 sm:p-10">
              <div className="bg-white rounded-2xl shadow-lg p-7 sm:p-9">
                <div className="w-16 h-16 rounded-2xl bg-[#511D43] flex items-center justify-center text-white">
                  <ShieldCheck size={35} />
                </div>
                <h3 className="text-2xl font-bold text-[#511D43] mt-7">
                  Verification That Matters
                </h3>
                <p className="text-gray-600 mt-4 leading-7">
                  Relevant information, responsible verification and
                  confidentiality at every stage of the process.
                </p>
                <div className="mt-7 space-y-4">
                  {[
                    "Personal information checks",
                    "Professional background review",
                    "Business and vendor verification",
                    "Structured findings and reports",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="text-[#901E3E] shrink-0" size={19} />
                      <span className="text-gray-700 text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-20 bg-[#F8F5F6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#901E3E] uppercase tracking-widest font-bold text-sm">
              Why It Matters
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#511D43] mt-4">
              Why Is Background Verification Important?
            </h2>
            <p className="text-gray-600 mt-5 leading-7">
              Verified information can help you evaluate important decisions
              with greater clarity and confidence.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-7 rounded-2xl border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#511D43] text-white flex items-center justify-center">
                    <Icon size={27} />
                  </div>
                  <h3 className="text-xl font-bold text-[#511D43] mt-6">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-7 mt-3 text-sm">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[#901E3E] uppercase tracking-widest font-bold text-sm">
              What We Verify
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#511D43] mt-4">
              Our Background Verification Services
            </h2>
            <p className="text-gray-600 mt-5 leading-7">
              Verification solutions designed for individuals, employers
              and businesses.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group border border-gray-200 rounded-2xl p-8 hover:border-[#901E3E] hover:shadow-xl transition-all"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#F8F5F6] text-[#901E3E] flex items-center justify-center group-hover:bg-[#511D43] group-hover:text-white transition-all">
                    <Icon size={27} />
                  </div>
                  <h3 className="text-xl font-bold text-[#511D43] mt-6">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-7 mt-3">
                    {item.description}
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-[#901E3E] font-semibold mt-6 text-sm"
                  >
                    Enquire Now <ArrowRight size={16} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="py-20 bg-[#511D43]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#9BC09C] uppercase tracking-widest font-bold text-sm">
              Our Working Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4">
              How Our Verification Process Works
            </h2>
            <p className="text-white/70 mt-5 leading-7">
              A clear and organized process from your first inquiry
              to the final report.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative bg-white/10 border border-white/15 rounded-2xl p-7"
                >
                  <span className="text-4xl font-black text-[#9BC09C]/50">
                    {item.number}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-[#9BC09C] text-[#511D43] flex items-center justify-center mt-5">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mt-6">
                    {item.title}
                  </h3>
                  <p className="text-white/70 text-sm leading-7 mt-3">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-[#901E3E] uppercase tracking-widest font-bold text-sm">
              Why Vision Detective Service
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#511D43] mt-4">
              A Responsible Approach to Every Verification
            </h2>
            <p className="text-gray-600 leading-8 mt-5">
              We understand that background verification involves sensitive
              information. Our focus is on handling each inquiry carefully,
              following applicable legal requirements and communicating
              findings clearly.
            </p>

            <div className="mt-8 space-y-5">
              {[
                ["Confidential Communication", "Your inquiry is handled with discretion."],
                ["Requirement-Based Approach", "Verification plans are based on your actual needs."],
                ["Responsible Information Gathering", "We use appropriate and lawful verification methods."],
                ["Clear Reporting", "Findings are presented in a structured manner."],
              ].map(([title, description]) => (
                <div key={title} className="flex gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-[#9BC09C]/30 flex items-center justify-center text-[#511D43]">
                    <CheckCircle2 size={23} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#511D43]">{title}</h3>
                    <p className="text-gray-600 text-sm mt-1">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#F8F5F6] p-8 sm:p-12">
            <div className="w-20 h-20 rounded-2xl bg-[#511D43] text-white flex items-center justify-center">
              <Shield size={42} />
            </div>
            <h3 className="text-3xl font-bold text-[#511D43] mt-8">
              Your Trust Deserves a Careful Approach.
            </h3>
            <p className="text-gray-600 leading-8 mt-5">
              Every verification request is different. Speak with our team
              to understand the appropriate process, requirements and scope
              of your investigation.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 mt-8 bg-[#DC2525] hover:bg-[#901E3E] text-white px-7 py-4 rounded-lg font-semibold transition-all"
            >
              Talk to Our Team <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 bg-[#F8F5F6]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <span className="text-[#901E3E] uppercase tracking-widest font-bold text-sm">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#511D43] mt-4">
              Background Verification FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? -1 : index)
                  }
                  aria-expanded={activeFaq === index}
                  className="w-full flex items-center justify-between gap-5 p-6 text-left"
                >
                  <span className="font-bold text-[#511D43]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={21}
                    className={`shrink-0 text-[#901E3E] transition-transform ${
                      activeFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {activeFaq === index && (
                  <div className="px-6 pb-6 text-gray-600 leading-7 text-sm">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#511D43] px-7 py-14 sm:px-14 sm:py-16 text-center">
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5" />
            <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#9BC09C]/10" />

            <div className="relative z-10">
              <span className="text-[#9BC09C] uppercase tracking-widest font-bold text-sm">
                Take the Next Step
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-5">
                Make Decisions With Greater Confidence
              </h2>
              <p className="text-white/75 max-w-2xl mx-auto mt-5 leading-8">
                Need to verify an individual, employee or business?
                Connect with Vision Detective Service to discuss your
                background verification requirements.
              </p>

              <div className="flex flex-wrap justify-center gap-4 mt-9">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 bg-[#DC2525] hover:bg-[#901E3E] text-white px-8 py-4 rounded-lg font-bold transition-all"
                >
                  Get Free Consultation <ArrowRight size={19} />
                </Link>

                <a
                  href="tel:+917982009882"
                  className="inline-flex items-center gap-3 bg-white text-[#511D43] hover:bg-[#9BC09C] px-8 py-4 rounded-lg font-bold transition-all"
                >
                  <Phone size={19} /> Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default BackgroundV;