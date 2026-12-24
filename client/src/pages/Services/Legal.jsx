import React from "react";
import { motion } from "framer-motion";
import {
  Scale,
  ShieldCheck,
  Search,
  FileSearch,
  ClipboardCheck,
  BriefcaseBusiness,
  UserCheck,
  Building2,
  Fingerprint,
  Phone,
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  Handshake,
  FileText,
} from "lucide-react";

import legalImage from "../../assets/images/servicess/legal.jpg";

const legalServices = [
  {
    icon: FileSearch,
    title: "Pre-Litigation Investigation",
    description:
      "Fact-finding assistance and review of relevant information to help clients understand circumstances before pursuing legal proceedings.",
  },
  {
    icon: ClipboardCheck,
    title: "Evidence Documentation",
    description:
      "Organized documentation of lawfully obtained information, observations, and relevant findings within the agreed scope.",
  },
  {
    icon: UserCheck,
    title: "Witness & Background Enquiries",
    description:
      "Appropriate enquiries and verification of relevant background information, subject to consent and applicable laws.",
  },
  {
    icon: Building2,
    title: "Corporate Legal Investigation",
    description:
      "Investigation assistance involving business disputes, suspected misconduct, and relevant corporate background information.",
  },
  {
    icon: Search,
    title: "Asset & Property Verification",
    description:
      "Review of lawfully accessible records and available information relating to specified assets or property matters.",
  },
  {
    icon: FileText,
    title: "Case-Related Fact Finding",
    description:
      "Structured information gathering to help individuals and authorized representatives understand relevant facts and circumstances.",
  },
];

const process = [
  {
    number: "01",
    title: "Initial Consultation",
    description:
      "Discuss the matter, your concerns, and the type of investigation assistance required.",
  },
  {
    number: "02",
    title: "Case Assessment",
    description:
      "We review the available information and establish an appropriate and lawful scope of work.",
  },
  {
    number: "03",
    title: "Investigation",
    description:
      "Relevant fact-finding and verification activities are conducted using appropriate methods.",
  },
  {
    number: "04",
    title: "Findings & Documentation",
    description:
      "Receive a structured summary of relevant findings and available supporting documentation.",
  },
];

const faqs = [
  {
    question: "What is a legal investigation service?",
    answer:
      "It refers to private fact-finding and verification assistance that may help individuals, businesses, or authorized legal representatives understand relevant facts in a matter.",
  },
  {
    question: "Can you help with evidence collection?",
    answer:
      "We can assist with documenting relevant information obtained through lawful and authorized methods. The admissibility and legal relevance of any material must be assessed by a qualified advocate or court.",
  },
  {
    question: "Do you work with lawyers and law firms?",
    answer:
      "We can discuss investigation support requirements with advocates, law firms, and other authorized representatives, subject to the nature and legality of the assignment.",
  },
  {
    question: "Can you investigate property or business disputes?",
    answer:
      "We can review appropriate, lawfully accessible information and conduct relevant fact-finding enquiries within an agreed scope.",
  },
  {
    question: "Is client information confidential?",
    answer:
      "Client information is handled discreetly and shared only as appropriate and legally permitted.",
  },
  {
    question: "Do you provide legal advice or represent clients in court?",
    answer:
      "No. Vision Detective Service provides investigation assistance, not legal representation or legal advice. Please consult a qualified advocate for legal opinions and court proceedings.",
  },
];

const Legal = () => {
  return (
    <main className="overflow-hidden bg-white text-[#252025]">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[360px] items-center bg-[#511D43] bg-cover bg-center py-10 sm:min-h-[400px] sm:py-12 md:min-h-[460px] md:py-14">
        <div className="absolute inset-0">
          <img
            src={legalImage}
            alt="Professional legal investigation services"
            className="h-full w-full object-cover object-[65%_center] sm:object-center"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#211020]/95 via-[#511D43]/80 to-[#211020]/50" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <span className="inline-flex items-center gap-2 bg-[#DC2525] px-4 py-2 text-xs font-bold uppercase tracking-widest text-white">
              <Scale size={17} />
              Professional Legal Investigation Support
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Facts Matter.
              <span className="block text-[#9BC09C]">
                Get the Clarity Your Case Needs.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
              Professional investigation assistance for legal and case-related
              matters. We help individuals and businesses understand relevant
              facts through responsible verification, discreet enquiries, and
              organized documentation.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#DC2525] px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#511D43] sm:w-auto"
              >
                Get Free Consultation <ArrowRight size={18} />
              </a>

              <a
                href="tel:+917982009882"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/40 px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#511D43] sm:w-auto"
              >
                <Phone size={18} /> Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="font-semibold uppercase tracking-[3px] text-[#901E3E]">
              About Legal Investigation
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#511D43] sm:text-4xl">
              Reliable Fact-Finding for Important Legal Matters
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Legal and business disputes often involve complex circumstances,
              conflicting information, and unanswered questions. Understanding
              the facts can help clients and their legal representatives
              evaluate the situation more clearly.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Vision Detective Service provides private investigation assistance
              through lawful information gathering, verification, relevant
              enquiries, and structured documentation. Our role is limited to
              investigation support and does not replace the work of a qualified
              legal professional.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-5">
              {[
                "Lawful Fact Finding",
                "Discreet Enquiries",
                "Structured Documentation",
                "Professional Approach",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-1 shrink-0 text-[#901E3E]"
                    size={20}
                  />
                  <span className="font-medium text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src={legalImage}
              alt="Legal case investigation and documentation"
              loading="lazy"
              className="relative z-10 h-[280px] w-full rounded-2xl object-cover shadow-xl sm:h-[350px] lg:h-[430px]"
            />
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-[#F8F5F6] px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="font-semibold uppercase tracking-[3px] text-[#901E3E]">
              Our Investigation Services
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#511D43] sm:text-4xl">
              Legal Investigation & Verification Services
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Relevant information gathering and verification assistance for
              individuals, businesses, and authorized representatives.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {legalServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#511D43]/10 text-[#901E3E] transition group-hover:bg-[#511D43] group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#511D43]">
                    {service.title}
                  </h3>

                  <p className="mt-4 leading-7 text-gray-600">
                    {service.description}
                  </p>

                  <a
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-[#901E3E] hover:text-[#DC2525]"
                  >
                    Enquire Now <ArrowRight size={17} />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MIDDLE CTA */}
      <section className="bg-[#901E3E] px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Need Investigation Support for a Legal Matter?
            </h2>

            <p className="mt-4 leading-7 text-white/80">
              Discuss your requirements with our team and understand what lawful
              investigation assistance may be appropriate.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap justify-center gap-3">
            <a
              href="/contact"
              className="rounded-lg bg-white px-6 py-4 font-semibold text-[#511D43] transition hover:bg-[#9BC09C]"
            >
              Enquire Now
            </a>

            <a
              href="tel:+917982009882"
              className="inline-flex items-center gap-2 rounded-lg border border-white px-6 py-4 font-semibold text-white transition hover:bg-white hover:text-[#511D43]"
            >
              <Phone size={18} /> Call Us
            </a>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="font-semibold uppercase tracking-[3px] text-[#901E3E]">
              Our Working Process
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#511D43] sm:text-4xl">
              How Our Legal Investigation Process Works
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              A structured approach to understanding your requirements and
              handling investigation assignments responsibly.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm"
              >
                <span className="text-4xl font-extrabold text-[#901E3E]/20">
                  {item.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-[#511D43]">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#511D43] px-5 py-20 text-white sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="font-semibold uppercase tracking-[3px] text-[#9BC09C]">
              Why Choose Us
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Professional Investigation With Responsibility
            </h2>

            <p className="mt-6 leading-8 text-white/70">
              We understand that legal matters require careful handling of
              information. Our focus is on relevant fact-finding, appropriate
              documentation, and maintaining professional communication
              throughout the assignment.
            </p>

            <div className="mt-9 space-y-5">
              {[
                {
                  icon: ShieldCheck,
                  title: "Lawful Investigation",
                  text: "Information is gathered through appropriate and authorized methods.",
                },
                {
                  icon: LockKeyhole,
                  title: "Confidential Handling",
                  text: "Sensitive client information is handled discreetly.",
                },
                {
                  icon: FileText,
                  title: "Organized Documentation",
                  text: "Relevant findings are presented in a structured manner.",
                },
                {
                  icon: Handshake,
                  title: "Professional Coordination",
                  text: "We can discuss investigation requirements with authorized representatives.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#9BC09C]">
                      <Icon size={24} />
                    </div>

                    <div>
                      <h3 className="font-bold">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-white/65">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 p-8 sm:p-10">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#9BC09C] text-[#511D43]">
              <Scale size={32} />
            </div>

            <h3 className="mt-7 text-2xl font-bold">
              Investigation Support, Not Legal Representation
            </h3>

            <p className="mt-5 leading-8 text-white/75">
              Our services are limited to investigation and fact-finding
              assistance. We do not provide legal opinions, represent clients in
              court, or guarantee the admissibility of collected material. For
              legal advice, consult a qualified advocate.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#DC2525] px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#511D43]"
            >
              Discuss Your Case <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-[#F8F5F6] px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <span className="font-semibold uppercase tracking-[3px] text-[#901E3E]">
              FAQs
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#511D43] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-gray-200 bg-white p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#511D43]">
                  <span>{faq.question}</span>
                  <span className="text-2xl text-[#901E3E] transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 border-t border-gray-100 pt-4 leading-7 text-gray-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#511D43] px-5 py-20 text-center sm:px-8 lg:px-10">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#901E3E]/40 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#DC2525]/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <span className="font-semibold uppercase tracking-[3px] text-[#9BC09C]">
            Take the First Step
          </span>

          <h2 className="mt-5 text-3xl font-bold text-white sm:text-5xl">
            Get the Facts. Understand Your Next Step.
          </h2>

          <p className="mt-6 leading-8 text-white/75">
            Contact Vision Detective Service to discuss your legal investigation
            requirements. Our team can help you understand available
            investigation support for your matter.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#DC2525] px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#511D43] sm:w-auto"
            >
              Get Free Consultation <ArrowRight size={18} />
            </a>

            <a
              href="tel:+917982009882"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/40 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#511D43] sm:w-auto"
            >
              <Phone size={18} /> Call Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Legal;
