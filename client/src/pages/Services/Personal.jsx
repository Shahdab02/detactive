import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  UserRound,
  ShieldCheck,
  Search,
  Heart,
  Eye,
  Users,
  MapPin,
  FileSearch,
  ClipboardCheck,
  LockKeyhole,
  BadgeCheck,
  ArrowRight,
  Phone,
  ChevronDown,
  CheckCircle2,
  UserCheck,
  Fingerprint,
  Handshake,
  MessageCircle,
} from "lucide-react";

import HeroImage from "../../assets/images/servicess/personal.jpg";

const services = [
  {
    icon: UserRound,
    title: "Personal Background Verification",
    description:
      "Verify relevant personal details and available background information to help you make informed decisions.",
  },
  {
    icon: Heart,
    title: "Relationship Investigation",
    description:
      "Get professional assistance with legitimate relationship-related concerns that require clarity and verification.",
  },
  {
    icon: Eye,
    title: "Personal Surveillance",
    description:
      "Discuss lawful and authorized observation services for legitimate personal investigation requirements.",
  },
  {
    icon: Users,
    title: "Family Matter Investigation",
    description:
      "Assistance with gathering relevant information in sensitive family-related matters through appropriate methods.",
  },
  {
    icon: Search,
    title: "Missing Person Assistance",
    description:
      "Get assistance in tracing missing individuals using lawful information-gathering and verification methods.",
  },
  {
    icon: MapPin,
    title: "Address & Identity Verification",
    description:
      "Verification of relevant identity and address information through appropriate and legally accessible sources.",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Confidential Approach",
    description:
      "Personal concerns are handled with discretion and appropriate confidentiality.",
  },
  {
    icon: BadgeCheck,
    title: "Informed Decisions",
    description:
      "Relevant information can help you understand a situation more clearly.",
  },
  {
    icon: LockKeyhole,
    title: "Privacy Conscious",
    description:
      "Investigation requests are assessed with applicable privacy and legal requirements in mind.",
  },
  {
    icon: FileSearch,
    title: "Structured Findings",
    description:
      "Receive a clear summary of relevant findings and available verified information.",
  },
];

const process = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Share Your Concern",
    description:
      "Tell us about your situation and the type of assistance you require.",
  },
  {
    number: "02",
    icon: UserCheck,
    title: "Initial Assessment",
    description:
      "Our team reviews your requirement and discusses suitable lawful methods.",
  },
  {
    number: "03",
    icon: Fingerprint,
    title: "Investigation",
    description:
      "The agreed investigation is carried out with discretion and appropriate care.",
  },
  {
    number: "04",
    icon: FileSearch,
    title: "Findings & Report",
    description:
      "Receive relevant findings in a structured and understandable format.",
  },
];

const faqs = [
  {
    question: "What are personal investigation services?",
    answer:
      "Personal investigation services involve gathering and verifying relevant information for legitimate individual concerns, such as background checks, relationship matters and family-related issues.",
  },
  {
    question: "Can I discuss a sensitive personal matter confidentially?",
    answer:
      "Yes. You can contact our team to discuss your concern. We handle inquiries with appropriate discretion and confidentiality, subject to applicable legal obligations.",
  },
  {
    question: "Do you provide relationship investigation services?",
    answer:
      "We can discuss legitimate relationship-related verification and investigation requirements. Every request is assessed for legality, privacy and appropriate authorization.",
  },
  {
    question: "Can you help locate a missing person?",
    answer:
      "We can discuss missing-person assistance through lawful information gathering and available sources. If someone may be in immediate danger, contact the police or emergency services first.",
  },
  {
    question: "How long does a personal investigation take?",
    answer:
      "The duration depends on the nature of the matter, available information, location and complexity of the investigation.",
  },
  {
    question: "How can I contact your investigation team?",
    answer:
      "You can use our contact page or call our team directly to explain your requirements and understand the next steps.",
  },
];

const Personal = () => {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION WITH CTA */}
      <section className="relative flex min-h-[360px] items-center bg-[#511D43] bg-cover bg-center py-10 sm:min-h-[400px] sm:py-12 md:min-h-[460px] md:py-14">
        <div className="absolute inset-0">
          <img
            src={HeroImage}
            alt="Professional personal investigation services"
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
              TRUST • PRIVACY • PROFESSIONAL INVESTIGATION
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
            >
              Personal Matters.
              <span className="block text-[#9BC09C]">
                Professional Investigation.
              </span>
              Clearer Answers.
            </motion.h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
              When personal concerns need clarity, get professional
              investigation assistance. Vision Detective Service helps
              individuals understand sensitive situations through
              confidential and responsible information gathering.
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
                Confidential Communication
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#9BC09C]" />
                Individual-Focused Assistance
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
              About Personal Investigation
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#511D43] mt-4 leading-tight">
              Get Clarity When Personal Matters Become Complicated
            </h2>

            <p className="text-gray-600 mt-6 leading-8">
              Personal situations can sometimes raise questions that are
              difficult to resolve without reliable information. Whether
              you have concerns about a relationship, need background
              verification or require assistance with a family matter,
              a professional approach can help.
            </p>

            <p className="text-gray-600 mt-4 leading-8">
              Vision Detective Service provides personal investigation
              assistance based on individual requirements. We focus on
              responsible information gathering, confidentiality and
              appropriate investigation methods.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-8 font-bold text-[#901E3E] hover:text-[#DC2525]"
            >
              Discuss Your Concern <ArrowRight size={19} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -top-5 -left-5 w-32 h-32 bg-[#9BC09C]/30 rounded-2xl" />

            <div className="relative bg-[#F8F5F6] rounded-3xl p-7 sm:p-10">
              <div className="bg-white rounded-2xl shadow-lg p-7 sm:p-9">
                <div className="w-16 h-16 rounded-2xl bg-[#511D43] flex items-center justify-center text-white">
                  <UserRound size={35} />
                </div>

                <h3 className="text-2xl font-bold text-[#511D43] mt-7">
                  Your Concerns Deserve Attention
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  Every personal matter is different. We take time to
                  understand your requirements before discussing the
                  appropriate investigation approach.
                </p>

                <div className="mt-7 space-y-4">
                  {[
                    "Personal background verification",
                    "Relationship-related concerns",
                    "Family matter assistance",
                    "Missing-person assistance",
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
              Our Approach
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#511D43] mt-4">
              Why Choose Professional Personal Investigation?
            </h2>

            <p className="text-gray-600 mt-5 leading-7">
              Sensitive personal matters require careful handling,
              appropriate methods and clear communication.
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
              Our Personal Services
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#511D43] mt-4">
              Personal Investigation Services We Offer
            </h2>

            <p className="text-gray-600 mt-5 leading-7">
              Investigation assistance for a range of legitimate
              personal and family-related requirements.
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

      {/* MIDDLE CTA */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rounded-3xl bg-[#F8F5F6] border border-[#901E3E]/10 p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-[#901E3E] font-bold uppercase tracking-widest text-sm">
                Need Personal Assistance?
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#511D43] mt-3">
                Let's Understand Your Concern and Discuss the Next Step.
              </h2>

              <p className="text-gray-600 mt-3 leading-7">
                Speak with our team about your requirements. Your inquiry
                will be handled with appropriate discretion.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#DC2525] hover:bg-[#901E3E] text-white px-6 py-4 rounded-lg font-semibold transition-all"
              >
                Enquire Now <ArrowRight size={18} />
              </Link>

              <a
                href="tel:+917982009882"
                className="inline-flex items-center gap-2 bg-[#511D43] hover:bg-[#901E3E] text-white px-6 py-4 rounded-lg font-semibold transition-all"
              >
                <Phone size={18} /> Call Us
              </a>
            </div>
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
              How Our Personal Investigation Process Works
            </h2>

            <p className="text-white/70 mt-5 leading-7">
              A clear process designed to understand your requirements
              and discuss the appropriate next steps.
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
              A Thoughtful Approach to Sensitive Personal Matters
            </h2>

            <p className="text-gray-600 leading-8 mt-5">
              We understand that personal investigations can involve
              sensitive situations. Our team focuses on understanding
              each concern, discussing appropriate methods and handling
              information responsibly.
            </p>

            <div className="mt-8 space-y-5">
              {[
                [
                  "Discreet Communication",
                  "Your inquiry is handled with appropriate discretion.",
                ],
                [
                  "Individual-Focused Assistance",
                  "We understand your requirement before planning the work.",
                ],
                [
                  "Responsible Investigation",
                  "We follow applicable legal and privacy requirements.",
                ],
                [
                  "Clear Findings",
                  "Relevant information is communicated in an understandable manner.",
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
              <Handshake size={42} />
            </div>

            <h3 className="text-3xl font-bold text-[#511D43] mt-8">
              Your Trust Matters to Us.
            </h3>

            <p className="text-gray-600 leading-8 mt-5">
              Every personal concern deserves to be understood carefully.
              Speak with our team and discuss how we may assist with your
              investigation requirements.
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
              Personal Investigation FAQs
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
                Looking for Clarity in a Personal Matter?
              </h2>

              <p className="text-white/75 max-w-2xl mx-auto mt-5 leading-8">
                Talk to Vision Detective Service about your concern.
                Get professional assistance and understand the
                appropriate next steps.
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

export default Personal;