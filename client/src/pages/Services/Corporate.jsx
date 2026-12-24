import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Building2,
  ShieldCheck,
  Search,
  BriefcaseBusiness,
  UserCheck,
  FileSearch,
  ClipboardCheck,
  LockKeyhole,
  BadgeCheck,
  Users,
  TrendingUp,
  Fingerprint,
  ArrowRight,
  Phone,
  ChevronDown,
  AlertTriangle,
  Eye,
  Scale,
  CheckCircle2,
} from "lucide-react";

import HeroImage from "../../assets/images/servicess/corparate.jpg";

const services = [
  {
    icon: AlertTriangle,
    title: "Corporate Fraud Investigations",
    description:
      "Examine suspected fraudulent activities, irregularities and potential financial misconduct through lawful investigation methods.",
  },
  {
    icon: UserCheck,
    title: "Employee Background Checks",
    description:
      "Verify relevant employment history, professional credentials and other job-related information.",
  },
  {
    icon: Eye,
    title: "Employee Misconduct Investigation",
    description:
      "Investigate reported workplace misconduct, policy violations and other legitimate corporate concerns.",
  },
  {
    icon: Building2,
    title: "Business Partner Verification",
    description:
      "Review business credentials, available company records and relevant background information before entering partnerships.",
  },
  {
    icon: FileSearch,
    title: "Corporate Due Diligence",
    description:
      "Assess relevant business information, available records and potential concerns before important commercial decisions.",
  },
  {
    icon: Search,
    title: "Internal Theft Investigation",
    description:
      "Investigate suspected workplace theft, asset misuse and inventory-related discrepancies.",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Protect Business Interests",
    description:
      "Identify potential concerns that could affect your business operations and reputation.",
  },
  {
    icon: BadgeCheck,
    title: "Better Business Decisions",
    description:
      "Use relevant verified information when evaluating employees, vendors and business partners.",
  },
  {
    icon: LockKeyhole,
    title: "Confidential Handling",
    description:
      "Sensitive corporate matters are handled with discretion and appropriate confidentiality.",
  },
  {
    icon: Scale,
    title: "Responsible Investigation",
    description:
      "Investigation activities are planned with applicable legal and privacy requirements in mind.",
  },
];

const process = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Understand Your Concern",
    description:
      "Share your business concern and the investigation requirements with our team.",
  },
  {
    number: "02",
    icon: FileSearch,
    title: "Investigation Planning",
    description:
      "We assess the available information and identify suitable investigation methods.",
  },
  {
    number: "03",
    icon: Search,
    title: "Corporate Investigation",
    description:
      "Our team conducts the agreed verification and investigation activities using lawful methods.",
  },
  {
    number: "04",
    icon: BadgeCheck,
    title: "Findings & Reporting",
    description:
      "Receive a structured report of relevant findings and available verified information.",
  },
];

const faqs = [
  {
    question: "What is corporate investigation?",
    answer:
      "Corporate investigation involves examining business-related concerns such as suspected fraud, employee misconduct, internal theft, business partner risks and other organizational issues.",
  },
  {
    question: "Which businesses can request corporate investigation?",
    answer:
      "Businesses, companies, organizations and authorized representatives can contact us to discuss legitimate corporate investigation requirements.",
  },
  {
    question: "Can you investigate suspected employee misconduct?",
    answer:
      "Yes. We can discuss workplace misconduct and policy violation investigations, subject to appropriate authorization and applicable employment, privacy and legal requirements.",
  },
  {
    question: "Do you provide business partner verification?",
    answer:
      "Yes. Relevant business credentials, available company records and other appropriate information can be reviewed as part of a business partner verification request.",
  },
  {
    question: "Will corporate investigation details remain confidential?",
    answer:
      "We understand the sensitive nature of corporate matters and handle client information with appropriate confidentiality, subject to applicable legal obligations.",
  },
  {
    question: "How can I request corporate investigation services?",
    answer:
      "Contact our team through the website or phone. Share your requirements so we can understand the matter and discuss the appropriate investigation process.",
  },
];

const Corporate = () => {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[360px] items-center bg-[#511D43] bg-cover bg-center py-10 sm:min-h-[400px] sm:py-12 md:min-h-[460px] md:py-14">
        <div className="absolute inset-0">
          <img
            src={HeroImage}
            alt="Corporate investigation and business security services"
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
              <Building2 size={17} />
              CORPORATE INTELLIGENCE • BUSINESS SECURITY
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
            >
              Protect Your Business.
              <span className="block text-[#9BC09C]">
                Uncover the Facts.
              </span>
              Make Informed Decisions.
            </motion.h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
              Protect your organization's interests with professional
              corporate investigation services. From suspected fraud and
              employee misconduct to business verification and due diligence,
              get the information you need to move forward confidently.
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
                Business-Focused Solutions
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
              About Corporate Investigation
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#511D43] mt-4 leading-tight">
              Stronger Business Decisions Begin With the Right Information
            </h2>

            <p className="text-gray-600 mt-6 leading-8">
              Every organization faces challenges that can affect its
              operations, assets, employees and business reputation.
              Suspected fraud, internal misconduct, questionable partnerships
              and other business concerns require careful examination.
            </p>

            <p className="text-gray-600 mt-4 leading-8">
              Vision Detective Service provides corporate investigation
              assistance to help businesses understand relevant concerns,
              evaluate available information and make informed decisions.
              Every assignment is approached with discretion and attention
              to applicable legal requirements.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-8 font-bold text-[#901E3E] hover:text-[#DC2525]"
            >
              Discuss Your Business Concern <ArrowRight size={19} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -top-5 -left-5 w-32 h-32 bg-[#9BC09C]/30 rounded-2xl" />

            <div className="relative bg-[#F8F5F6] rounded-3xl p-7 sm:p-10">
              <div className="bg-white rounded-2xl shadow-lg p-7 sm:p-9">
                <div className="w-16 h-16 rounded-2xl bg-[#511D43] flex items-center justify-center text-white">
                  <BriefcaseBusiness size={35} />
                </div>

                <h3 className="text-2xl font-bold text-[#511D43] mt-7">
                  Business Security Starts With Awareness
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  Understand relevant business risks through structured
                  investigation and responsible information gathering.
                </p>

                <div className="mt-7 space-y-4">
                  {[
                    "Corporate fraud and misconduct",
                    "Employee and vendor verification",
                    "Business partner due diligence",
                    "Internal theft and asset concerns",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2
                        className="text-[#901E3E] shrink-0"
                        size={19}
                      />
                      <span className="text-gray-700 text-sm font-medium">
                        {item}
                      </span>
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
              Business Protection
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#511D43] mt-4">
              Why Does Your Business Need Corporate Investigation?
            </h2>

            <p className="text-gray-600 mt-5 leading-7">
              Having reliable information can help organizations identify
              potential risks and protect their long-term interests.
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
              Our Corporate Services
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#511D43] mt-4">
              Corporate Investigation Solutions
            </h2>

            <p className="text-gray-600 mt-5 leading-7">
              Professional investigation support for organizations,
              employers and business owners.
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
              How Our Corporate Investigation Works
            </h2>

            <p className="text-white/70 mt-5 leading-7">
              A structured approach designed to understand your concern
              and provide relevant findings.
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
              Why Choose Us
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#511D43] mt-4">
              Your Business Deserves a Professional Investigation Approach
            </h2>

            <p className="text-gray-600 leading-8 mt-5">
              Corporate concerns require careful handling, relevant
              information and responsible investigation. We work to
              understand your requirements and discuss an appropriate
              approach for each assignment.
            </p>

            <div className="mt-8 space-y-5">
              {[
                [
                  "Confidential Communication",
                  "Sensitive corporate concerns are handled discreetly.",
                ],
                [
                  "Requirement-Based Planning",
                  "Investigation methods are selected according to the matter.",
                ],
                [
                  "Responsible Information Gathering",
                  "We respect applicable legal and privacy requirements.",
                ],
                [
                  "Structured Reporting",
                  "Relevant findings are presented clearly.",
                ],
              ].map(([title, description]) => (
                <div key={title} className="flex gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-[#9BC09C]/30 flex items-center justify-center text-[#511D43]">
                    <CheckCircle2 size={23} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#511D43]">{title}</h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#F8F5F6] p-8 sm:p-12">
            <div className="w-20 h-20 rounded-2xl bg-[#511D43] text-white flex items-center justify-center">
              <Building2 size={42} />
            </div>

            <h3 className="text-3xl font-bold text-[#511D43] mt-8">
              Protect What You Have Built.
            </h3>

            <p className="text-gray-600 leading-8 mt-5">
              Whether you are dealing with a business concern or planning
              an important partnership, get professional assistance to
              understand your investigation requirements.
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
              Corporate Investigation FAQs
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
                Need Professional Corporate Investigation Support?
              </h2>

              <p className="text-white/75 max-w-2xl mx-auto mt-5 leading-8">
                Discuss your corporate concerns with our team and explore
                an appropriate investigation approach for your organization.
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

export default Corporate;