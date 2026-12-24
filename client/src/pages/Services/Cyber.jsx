import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Search,
  LockKeyhole,
  Globe,
  Smartphone,
  Fingerprint,
  FileSearch,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Phone,
  Eye,
  Database,
  Monitor,
  UserCheck,
  MessageCircle,
} from "lucide-react";

import cyberImage from "../../assets/images/servicess/cyber.jpg";

const cyberServices = [
  {
    icon: ShieldCheck,
    title: "Online Fraud Investigation",
    description:
      "Assistance in examining online fraud incidents, suspicious transactions, and digital deception through lawful investigation methods.",
  },
  {
    icon: Smartphone,
    title: "Social Media Investigation",
    description:
      "Investigating suspicious social media profiles, impersonation, online harassment, and misleading digital identities.",
  },
  {
    icon: LockKeyhole,
    title: "Digital Identity Verification",
    description:
      "Verification of available digital identity information to help identify suspicious or misleading online activities.",
  },
  {
    icon: Globe,
    title: "Cyber Harassment Investigation",
    description:
      "Support in documenting and examining cases involving online threats, cyberbullying, and digital harassment.",
  },
  {
    icon: Database,
    title: "Digital Footprint Analysis",
    description:
      "Review of lawfully accessible online information to understand digital activity and identify relevant leads.",
  },
  {
    icon: FileSearch,
    title: "Email & Online Scam Investigation",
    description:
      "Examination of suspicious emails, scam communications, and online interactions to help establish relevant facts.",
  },
];

const process = [
  {
    number: "01",
    title: "Initial Consultation",
    description:
      "Discuss your concern and share the relevant information with our investigation team.",
  },
  {
    number: "02",
    title: "Case Assessment",
    description:
      "We evaluate the available information and identify suitable, lawful investigation methods.",
  },
  {
    number: "03",
    title: "Investigation",
    description:
      "Our team examines relevant digital information using appropriate and authorized methods.",
  },
  {
    number: "04",
    title: "Findings & Report",
    description:
      "Receive a structured summary of findings and relevant supporting information, subject to legal limitations.",
  },
];

const faqs = [
  {
    question: "What is cyber investigation?",
    answer:
      "Cyber investigation involves examining digital activities, online interactions, suspicious profiles, and other relevant digital information to help establish facts.",
  },
  {
    question: "Can you investigate online fraud?",
    answer:
      "We can assist with reviewing available information related to online fraud and identifying relevant leads. For financial fraud, report the incident promptly to the appropriate authorities and official cybercrime channels.",
  },
  {
    question: "Can you investigate fake social media profiles?",
    answer:
      "We can review publicly available information and lawfully accessible details to help examine suspected impersonation or suspicious profiles.",
  },
  {
    question: "Is my information kept confidential?",
    answer:
      "We handle client information discreetly and share case details only as appropriate and legally permitted.",
  },
  {
    question: "Do you provide a final investigation report?",
    answer:
      "Depending on the nature and scope of the case, we can provide a summary of findings and relevant information gathered through lawful methods.",
  },
];

const Cyber = () => {
  return (
    <main className="overflow-hidden bg-white text-[#252025]">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[360px] items-center bg-[#511D43] bg-cover bg-center py-10 sm:min-h-[400px] sm:py-12 md:min-h-[460px] md:py-14">
        <div className="absolute inset-0">
          <img
            src={cyberImage}
            alt="Cyber investigation services"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#211020]/95 via-[#511D43]/80 to-[#511D43]/30" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span             className="inline-flex items-center gap-2 bg-[#DC2525] px-4 py-2 text-xs font-bold uppercase tracking-widest text-white">
              <ShieldCheck size={17} />
              Professional Cyber Investigation
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Uncover Digital Truth With
              <span className="block text-[#9BC09C]">
                Professional Cyber Investigation
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
              From online fraud and suspicious digital identities to cyber
              harassment and social media concerns, get professional
              investigation assistance with confidentiality and care.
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
              About Cyber Investigation
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#511D43] sm:text-4xl">
              When Digital Problems Need Professional Attention
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              The digital world creates new opportunities, but it also brings
              challenges such as online fraud, impersonation, suspicious
              profiles, and cyber harassment. Understanding what happened
              requires careful examination of relevant digital information.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Vision Detective Service provides discreet cyber investigation
              assistance to individuals and businesses. Our approach focuses on
              lawful information gathering, confidentiality, and responsible
              investigation practices.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-5">
              {[
                "Confidential Handling",
                "Professional Approach",
                "Careful Information Review",
                "Responsible Investigation",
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
              src={cyberImage}
              alt="Digital investigation and cyber security"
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
              What We Investigate
            </span>
            <h2 className="mt-4 text-3xl font-bold text-[#511D43] sm:text-4xl">
              Our Cyber Investigation Services
            </h2>
            <p className="mt-5 leading-7 text-gray-600">
              Professional assistance for a range of digital concerns through
              responsible and lawful investigation practices.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {cyberServices.map((service, index) => {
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
              Facing a Digital Threat or Online Concern?
            </h2>
            <p className="mt-4 leading-7 text-white/80">
              Discuss your situation with our team and understand the
              appropriate next steps for your case.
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
              How Our Cyber Investigation Works
            </h2>
            <p className="mt-5 leading-7 text-gray-600">
              A structured approach designed to understand your concern and
              handle relevant information responsibly.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <div
                key={item.number}
                className="relative rounded-2xl border border-gray-100 bg-white p-7 shadow-sm"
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
              Discretion, Responsibility & Professional Attention
            </h2>
            <p className="mt-6 leading-8 text-white/70">
              Every cyber-related concern deserves a careful and responsible
              approach. We focus on understanding your situation, reviewing
              relevant information, and maintaining appropriate confidentiality
              throughout the engagement.
            </p>

            <div className="mt-9 space-y-5">
              {[
                {
                  icon: Eye,
                  title: "Discreet Approach",
                  text: "Sensitive case information is handled with care.",
                },
                {
                  icon: UserCheck,
                  title: "Client-Focused Support",
                  text: "We understand your concern before suggesting an approach.",
                },
                {
                  icon: FileSearch,
                  title: "Structured Investigation",
                  text: "Relevant information is reviewed methodically.",
                },
                {
                  icon: ShieldCheck,
                  title: "Lawful Practices",
                  text: "We respect privacy, applicable laws, and authorization requirements.",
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
              <LockKeyhole size={32} />
            </div>
            <h3 className="mt-7 text-2xl font-bold">Your Privacy Matters</h3>
            <p className="mt-5 leading-8 text-white/75">
              We believe that professional investigation begins with trust. We
              handle information responsibly and do not undertake unauthorized
              access to accounts, devices, private messages, or protected
              systems.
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
            {faqs.map((faq, index) => (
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
            Need Professional Cyber Investigation Assistance?
          </h2>
          <p className="mt-6 leading-8 text-white/75">
            Get in touch with Vision Detective Service to discuss your concerns.
            Our team is here to understand your situation and guide you toward
            appropriate next steps.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#DC2525] px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#511D43]"
            >
              Get Free Consultation <ArrowRight size={18} />
            </a>
            <a
              href="tel:+917982009882"
              className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#511D43]"
            >
              <Phone size={18} /> Call Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Cyber;
