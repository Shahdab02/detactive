import React from "react";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  UserSearch,
  ShieldCheck,
  Phone,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Users,
  Clock,
  HeartHandshake,
  MessageCircle,
  ClipboardCheck,
  Handshake,
} from "lucide-react";

import missingImage from "../../assets/images/servicess/missing.jpg";

const investigationServices = [
  {
    icon: UserSearch,
    title: "Missing Person Search Assistance",
    description:
      "Assistance in gathering relevant information and examining available leads to support efforts to locate a missing individual.",
  },
  {
    icon: MapPin,
    title: "Last Known Location Review",
    description:
      "Review of lawfully available information about a person's last known location, movements, and relevant circumstances.",
  },
  {
    icon: Users,
    title: "Family & Relative Enquiries",
    description:
      "Careful enquiries with relevant individuals, where appropriate and lawful, to understand circumstances and identify possible leads.",
  },
  {
    icon: FileSearch,
    title: "Background Information Review",
    description:
      "Review of available identity, contact, and background information that may help establish relevant facts.",
  },
  {
    icon: Search,
    title: "Local Area Enquiries",
    description:
      "Discreet enquiries in relevant locations to gather information and follow up on credible leads.",
  },
  {
    icon: ClipboardCheck,
    title: "Information & Findings Report",
    description:
      "Organized documentation of relevant findings and information gathered during the agreed investigation.",
  },
];

const process = [
  {
    number: "01",
    title: "Share Case Details",
    description:
      "Tell us about the missing individual, the circumstances, and the information available.",
  },
  {
    number: "02",
    title: "Case Assessment",
    description:
      "Our team reviews the details and identifies possible leads and appropriate next steps.",
  },
  {
    number: "03",
    title: "Investigation & Enquiries",
    description:
      "Relevant enquiries and lawful information-gathering activities are carried out within the agreed scope.",
  },
  {
    number: "04",
    title: "Findings & Updates",
    description:
      "Receive updates and a structured summary of relevant findings, subject to the circumstances of the case.",
  },
];

const faqs = [
  {
    question: "Can you help locate a missing person?",
    answer:
      "We can provide private investigation assistance by reviewing available information and following relevant leads through lawful methods. Results depend on the details and circumstances of each case.",
  },
  {
    question: "What information should I provide?",
    answer:
      "Useful information may include the person's name, recent photograph, last known location, last contact details, known associates, and circumstances of disappearance. Share only information you are legally entitled to provide.",
  },
  {
    question: "What if the person has been missing for a long time?",
    answer:
      "You can still discuss the case with our team. The available information, age of the case, and potential leads will help determine whether further enquiries may be appropriate.",
  },
  {
    question: "Will you keep the case confidential?",
    answer:
      "We handle client information discreetly and share case details only as appropriate and legally permitted. Safety and legal requirements always take priority.",
  },
  {
    question: "Should I contact the police first?",
    answer:
      "Yes. Report a missing person to the police immediately. Do not wait to hire a private investigator. In an emergency or where someone may be in danger, contact the police or emergency services.",
  },
  {
    question: "Do you guarantee that the person will be found?",
    answer:
      "No investigation can guarantee a result. Outcomes depend on the available information, circumstances, credible leads, and other factors beyond an investigator's control.",
  },
];

const MissingPerson = () => {
  return (
    <main className="overflow-hidden bg-white text-[#252025]">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[360px] items-center bg-[#511D43] bg-cover bg-center py-10 sm:min-h-[400px] sm:py-12 md:min-h-[460px] md:py-14">
        <div className="absolute inset-0">
          <img
            src={missingImage}
            alt="Missing person investigation assistance"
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
              <Search size={17} />
              Missing Person Investigation
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Every Lead Matters.
              <span className="block text-[#9BC09C]">
                Help Bring Them Closer to Home.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
              When someone goes missing, every piece of information matters. Our
              team provides discreet investigation assistance to review
              available details, examine leads, and support families during
              difficult circumstances.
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

            <p className="mt-4 text-sm text-white/65">
              If someone is missing or in immediate danger, contact the police
              immediately. Do not delay reporting.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="font-semibold uppercase tracking-[3px] text-[#901E3E]">
              About Our Service
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#511D43] sm:text-4xl">
              Supporting Families Through Difficult Times
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              The disappearance of a loved one can create uncertainty, emotional
              stress, and many unanswered questions. Finding reliable
              information and following relevant leads can be an important part
              of understanding the situation.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Vision Detective Service offers missing person investigation
              assistance through careful information review, appropriate
              enquiries, and responsible investigation practices. We work within
              legal boundaries and do not interfere with official
              investigations.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-5">
              {[
                "Discreet Enquiries",
                "Careful Lead Assessment",
                "Client Communication",
                "Responsible Approach",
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
              src={missingImage}
              alt="Professional missing person search support"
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
              Missing Person Search & Enquiry Services
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Structured assistance to review information, understand
              circumstances, and follow relevant leads.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {investigationServices.map((service, index) => {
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
              Looking for Answers About a Missing Loved One?
            </h2>
            <p className="mt-4 leading-7 text-white/80">
              Share the available details with our team. We will understand your
              concern and discuss appropriate investigation assistance.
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
              How We Handle a Missing Person Case
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              A careful, step-by-step approach focused on relevant information,
              appropriate enquiries, and communication.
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
              A Responsible Approach When It Matters Most
            </h2>

            <p className="mt-6 leading-8 text-white/70">
              We understand that missing person cases can be sensitive and
              emotionally challenging. Our approach emphasizes careful
              communication, discretion, and responsible handling of
              information.
            </p>

            <div className="mt-9 space-y-5">
              {[
                {
                  icon: HeartHandshake,
                  title: "Sensitive Case Handling",
                  text: "We understand the importance of respectful communication.",
                },
                {
                  icon: Search,
                  title: "Careful Lead Review",
                  text: "Available information is examined methodically.",
                },
                {
                  icon: ShieldCheck,
                  title: "Confidentiality",
                  text: "Client details are handled discreetly and responsibly.",
                },
                {
                  icon: Handshake,
                  title: "Clear Communication",
                  text: "We explain the scope and appropriate next steps.",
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

            <h3 className="mt-7 text-2xl font-bold">Safety Comes First</h3>

            <p className="mt-5 leading-8 text-white/75">
              Private investigation support does not replace police or emergency
              services. We do not interfere with official investigations,
              trespass, access private accounts without authorization, or put
              anyone at risk.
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
            We Are Here to Listen
          </span>

          <h2 className="mt-5 text-3xl font-bold text-white sm:text-5xl">
            Every Missing Person Case Deserves Attention
          </h2>

          <p className="mt-6 leading-8 text-white/75">
            Contact Vision Detective Service to discuss your situation and
            explore appropriate investigation support. Every detail may help us
            understand the case better.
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

export default MissingPerson;
