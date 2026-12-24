import React from "react";
import { motion } from "framer-motion";
import {
  Heart,
  ShieldCheck,
  Search,
  Eye,
  UserCheck,
  FileSearch,
  ClipboardCheck,
  MessageCircle,
  Phone,
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  Handshake,
  Users,
} from "lucide-react";

import loyaltyImage from "../../assets/images/servicess/loyalty.jpg";

const loyaltyServices = [
  {
    icon: Heart,
    title: "Relationship Loyalty Investigation",
    description:
      "Discreet assistance in examining relationship-related concerns and understanding available information through appropriate methods.",
  },
  {
    icon: Eye,
    title: "Suspected Infidelity Enquiries",
    description:
      "Professional enquiries into concerns about possible infidelity, using lawful and privacy-conscious investigation practices.",
  },
  {
    icon: UserCheck,
    title: "Partner Background Verification",
    description:
      "Review of relevant background information to help individuals make informed personal and relationship decisions.",
  },
  {
    icon: Search,
    title: "Behaviour & Activity Enquiries",
    description:
      "Examination of relevant, lawfully accessible information to understand specific concerns raised by a client.",
  },
  {
    icon: Users,
    title: "Pre-Matrimonial Loyalty Enquiries",
    description:
      "Additional verification assistance for individuals and families who want clarity before making a marriage-related decision.",
  },
  {
    icon: FileSearch,
    title: "Investigation Findings Report",
    description:
      "Organized documentation of relevant findings and observations within the agreed scope of the investigation.",
  },
];

const process = [
  {
    number: "01",
    title: "Private Consultation",
    description:
      "Discuss your concerns with our team in a discreet and professional manner.",
  },
  {
    number: "02",
    title: "Understand the Case",
    description:
      "We review the available details and clarify the scope of your enquiry.",
  },
  {
    number: "03",
    title: "Investigation",
    description:
      "Relevant enquiries are conducted through lawful, proportionate, and authorized methods.",
  },
  {
    number: "04",
    title: "Findings & Report",
    description:
      "Receive a structured summary of relevant findings and observations.",
  },
];

const faqs = [
  {
    question: "What is a loyalty investigation?",
    answer:
      "A loyalty investigation involves examining specific relationship-related concerns to help a client understand relevant facts through lawful and appropriate enquiries.",
  },
  {
    question: "Can you investigate suspected infidelity?",
    answer:
      "We can discuss your concerns and assess whether lawful investigation assistance is appropriate. No outcome or conclusion is guaranteed.",
  },
  {
    question: "Will my identity remain confidential?",
    answer:
      "We handle client information discreetly and share case details only as appropriate and legally permitted.",
  },
  {
    question: "Can I receive a report after the investigation?",
    answer:
      "Depending on the agreed scope and available information, we can provide a structured summary of relevant findings and observations.",
  },
  {
    question: "How long does a loyalty investigation take?",
    answer:
      "The duration depends on the nature of the concern, available information, and scope of the enquiry. The expected timeline can be discussed during consultation.",
  },
  {
    question: "Do you guarantee proof of infidelity?",
    answer:
      "No. Investigations cannot guarantee a particular result. Findings depend on available evidence and the circumstances of the case.",
  },
];

const Loyality = () => {
  return (
    <main className="overflow-hidden bg-white text-[#252025]">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[360px] items-center bg-[#511D43] bg-cover bg-center py-10 sm:min-h-[400px] sm:py-12 md:min-h-[460px] md:py-14">
        <div className="absolute inset-0">
          <img
            src={loyaltyImage}
            alt="Professional loyalty investigation services"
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
              Confidential Loyalty Investigation
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              When Trust Matters,
              <span className="block text-[#9BC09C]">
                Clarity Matters More.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
              Relationship concerns can be emotionally difficult. Get
              professional, discreet investigation assistance to understand
              relevant facts and make informed personal decisions.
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
              About Loyalty Investigation
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#511D43] sm:text-4xl">
              Understand the Facts Before Making Important Decisions
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Trust is an important part of every relationship. However,
              unresolved doubts, unusual circumstances, and conflicting
              information can create uncertainty and emotional stress.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Vision Detective Service provides discreet loyalty investigation
              assistance for individuals seeking clarity about specific
              relationship concerns. Our approach focuses on responsible
              enquiries, confidentiality, and lawful information gathering.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-5">
              {[
                "Discreet Approach",
                "Confidential Handling",
                "Professional Enquiries",
                "Clear Communication",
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
              src={loyaltyImage}
              alt="Discreet relationship investigation support"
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
              Our Services
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#511D43] sm:text-4xl">
              Our Loyalty Investigation Services
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Professional assistance for relationship-related concerns, handled
              with discretion and responsibility.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {loyaltyServices.map((service, index) => {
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
              Looking for Clarity in Your Relationship?
            </h2>

            <p className="mt-4 leading-7 text-white/80">
              Speak with our team privately. Share your concerns and understand
              what investigation assistance may be appropriate.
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
              How Our Loyalty Investigation Works
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              A structured process to understand your concerns and handle
              enquiries responsibly.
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
              Discretion and Respect at Every Step
            </h2>

            <p className="mt-6 leading-8 text-white/70">
              Relationship matters are personal and sensitive. We understand the
              importance of handling every enquiry with care, confidentiality,
              and a professional attitude.
            </p>

            <div className="mt-9 space-y-5">
              {[
                {
                  icon: LockKeyhole,
                  title: "Confidential Consultation",
                  text: "Your concerns are handled discreetly.",
                },
                {
                  icon: ShieldCheck,
                  title: "Responsible Investigation",
                  text: "We follow appropriate and lawful investigation practices.",
                },
                {
                  icon: MessageCircle,
                  title: "Clear Communication",
                  text: "We explain the scope and process before proceeding.",
                },
                {
                  icon: Handshake,
                  title: "Client-Focused Support",
                  text: "Every enquiry is approached with professionalism and respect.",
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
              <ShieldCheck size={32} />
            </div>

            <h3 className="mt-7 text-2xl font-bold">
              Trust Begins With Confidentiality
            </h3>

            <p className="mt-5 leading-8 text-white/75">
              We respect personal privacy and do not undertake unauthorized
              access to phones, private accounts, messages, or protected
              information. Every enquiry must remain within applicable legal
              boundaries.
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
            Sometimes, Clarity Is the First Step Forward.
          </h2>

          <p className="mt-6 leading-8 text-white/75">
            Contact Vision Detective Service for a confidential discussion about
            your concerns. We are here to understand your situation and guide
            you toward appropriate next steps.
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

export default Loyality;
