import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  HeartHandshake,
  Search,
  UserCheck,
  FileSearch,
  Eye,
  LockKeyhole,
  ClipboardCheck,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Phone,
  MessageCircle,
  BriefcaseBusiness,
  Users,
  GraduationCap,
  MapPin,
  Fingerprint,
} from "lucide-react";
import { Link } from "react-router-dom";

import HeroImage from "../../assets/images/servicess/matermonial1.jpg";
import banner from "../../assets/images/home/CallToAction.jpg";

const services = [
  {
    icon: UserCheck,
    title: "Pre-Matrimonial Investigation",
    description:
      "Understand relevant background information about a prospective partner before making an important marriage decision.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Employment Verification",
    description:
      "Verification of employment-related information and professional background, within lawful and appropriate limits.",
  },
  {
    icon: GraduationCap,
    title: "Education Verification",
    description:
      "Review of educational qualifications and academic information relevant to your verification requirements.",
  },
  {
    icon: Users,
    title: "Family Background Verification",
    description:
      "Understand relevant family background details through appropriate and lawful verification methods.",
  },
  {
    icon: MapPin,
    title: "Lifestyle & Social Background",
    description:
      "Review relevant lifestyle and social background information within the agreed scope of investigation.",
  },
  {
    icon: FileSearch,
    title: "Post-Matrimonial Investigation",
    description:
      "Assistance with specific concerns arising after marriage through discreet and lawful fact-finding.",
  },
];

const reasons = [
  {
    icon: ShieldCheck,
    title: "Informed Decisions",
    description:
      "Make important relationship decisions with better access to relevant verified information.",
  },
  {
    icon: LockKeyhole,
    title: "Discreet Approach",
    description:
      "Enquiries and case information are handled with appropriate discretion.",
  },
  {
    icon: Search,
    title: "Focused Verification",
    description:
      "Investigation activities are planned according to the requirements of each case.",
  },
  {
    icon: ClipboardCheck,
    title: "Clear Reporting",
    description:
      "Receive findings and updates in a clear and understandable manner.",
  },
];

const process = [
  {
    number: "01",
    title: "Initial Consultation",
    description:
      "Discuss your concerns, requirements and the information you need verified.",
  },
  {
    number: "02",
    title: "Case Assessment",
    description:
      "Our team reviews the scope and explains suitable, lawful verification options.",
  },
  {
    number: "03",
    title: "Investigation",
    description:
      "Approved investigation activities are carried out within the agreed scope.",
  },
  {
    number: "04",
    title: "Findings & Updates",
    description:
      "Relevant findings and updates are shared through an appropriate communication channel.",
  },
];

const faqs = [
  {
    question: "What is a pre-matrimonial investigation?",
    answer:
      "A pre-matrimonial investigation is a background verification process conducted before marriage. Depending on the agreed scope, it may involve reviewing relevant personal, educational, professional and family background information through lawful methods.",
  },
  {
    question: "Is matrimonial investigation confidential?",
    answer:
      "We understand the sensitive nature of matrimonial enquiries. Information is handled discreetly, with access and communication limited as appropriate to the agreed service and applicable law.",
  },
  {
    question: "Can you verify employment and education details?",
    answer:
      "Employment and educational information may be checked through appropriate verification methods, subject to availability, consent where required and applicable legal requirements.",
  },
  {
    question: "How long does the investigation take?",
    answer:
      "The duration depends on the scope, complexity, location and availability of information. An estimated timeline can be discussed after the initial consultation.",
  },
  {
    question: "How can I enquire about this service?",
    answer:
      "You can call, message us on WhatsApp or submit the contact form. Our team can discuss your requirements and explain the next steps.",
  },
];

const Matrimonial = () => {
  const [activeFAQ, setActiveFAQ] = useState(0);

  return (
    <main className="overflow-hidden bg-white">
      {/* HERO */}
      <section
        className="relative flex min-h-[360px] items-center bg-cover bg-center py-10 sm:min-h-[400px] sm:py-12 md:min-h-[460px] md:py-14"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#211020]/95 via-[#511D43]/80 to-[#511D43]/30" />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 bg-[#DC2525] px-4 py-2 text-xs font-bold uppercase tracking-widest text-white">
              <HeartHandshake size={16} />
              Matrimonial Investigation
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Know the Truth Before You
              <span className="block text-[#9BC09C]">
                Make a Lifetime Decision.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
              Important relationships deserve informed decisions. Our
              matrimonial investigation services help you review relevant
              background information with a discreet and professional approach.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#DC2525] px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#511D43] sm:w-auto"
              >
                Discuss Your Case
                <ArrowRight size={18} />
              </Link>

              <a
                href="tel:+917982009882"
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg border border-white/40 px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#511D43] sm:w-auto"
              >
                <Phone size={17} />
                Call Our Team
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-white/80">
              <span className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-[#9BC09C]" />
                Discreet Approach
              </span>
              <span className="flex items-center gap-2">
                <LockKeyhole size={17} className="text-[#9BC09C]" />
                Privacy Conscious
              </span>
              <span className="flex items-center gap-2">
                <FileSearch size={17} className="text-[#9BC09C]" />
                Focused Verification
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src={HeroImage}
              alt="Matrimonial background investigation"
              className="relative z-10 h-[280px] w-full rounded-2xl object-cover shadow-xl sm:h-[350px] lg:h-[440px]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-[#511D43]/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#901E3E]">
              About The Service
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#511D43] sm:text-4xl">
              Making Important Relationship Decisions With Clarity
            </h2>

            <div className="mt-4 h-1 w-14 rounded-full bg-[#DC2525]" />

            <p className="mt-6 text-sm leading-8 text-gray-600">
              Marriage is an important life decision. Before taking this step,
              individuals and families may want to understand relevant
              information about a prospective partner.
            </p>

            <p className="mt-4 text-sm leading-8 text-gray-600">
              Vision Detective Service offers matrimonial background
              verification and investigation assistance based on the
              requirements of each case. Our approach focuses on relevant
              information, discretion and lawful methods.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Pre-matrimonial background verification",
                "Professional and educational information checks",
                "Case-specific investigation planning",
                "Clear communication of relevant findings",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#901E3E]"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-3 font-bold text-[#901E3E] transition hover:text-[#DC2525]"
            >
              Talk to Our Team <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* WHY VERIFICATION */}
      <section className="bg-[#F8F5F6] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block bg-[#511D43]/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#901E3E]">
              Make Informed Decisions
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#511D43] sm:text-4xl">
              Why Does Matrimonial Verification Matter?
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-600">
              A thoughtful verification process can help individuals and
              families understand relevant information before making an
              important personal decision.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#511D43] text-white transition group-hover:bg-[#DC2525]">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#511D43]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block bg-[#511D43]/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#901E3E]">
              Our Services
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#511D43] sm:text-4xl">
              Our Matrimonial Investigation Services
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-600">
              Explore the types of background verification and investigation
              assistance we can discuss with you.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#9BC09C] hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#511D43]/10 text-[#511D43] transition group-hover:bg-[#DC2525] group-hover:text-white">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#511D43]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>

                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#901E3E] transition group-hover:text-[#DC2525]"
                  >
                    Enquire Now <ArrowRight size={16} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#511D43] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#9BC09C]">
              How It Works
            </span>

            <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
              Our Investigation Process
            </h2>

            <p className="mt-5 text-sm leading-8 text-white/65">
              A structured approach designed around your requirements and the
              agreed scope of work.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="relative border-l border-white/20 pl-6"
              >
                <span className="text-5xl font-bold text-[#9BC09C]/30">
                  {item.number}
                </span>

                <h3 className="mt-5 text-lg font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/65">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div>
            <span className="inline-block bg-[#511D43]/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#901E3E]">
              Why Vision Detective Service
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#511D43] sm:text-4xl">
              A Thoughtful Approach to Sensitive Matters
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-600">
              We understand that matrimonial enquiries can involve personal and
              sensitive concerns. Our focus is to understand your requirements
              and discuss an appropriate way forward.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  title: "Discreet Communication",
                  text: "Sensitive enquiries are approached with care and discretion.",
                },
                {
                  title: "Case-Specific Planning",
                  text: "Every enquiry is assessed according to its individual requirements.",
                },
                {
                  title: "Professional Approach",
                  text: "Our focus remains on relevant facts and appropriate methods.",
                },
                {
                  title: "Clear Updates",
                  text: "We aim to keep clients informed about the agreed process.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#9BC09C]/20 text-[#511D43]">
                    <CheckCircle2 size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#511D43]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-3xl bg-[#F8F5F6] p-8 sm:p-12">
            <div className="absolute right-8 top-8 text-[#9BC09C]">
              <Fingerprint size={65} strokeWidth={1} />
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#511D43] text-white">
              <Eye size={30} />
            </div>

            <h3 className="mt-8 text-2xl font-bold text-[#511D43]">
              Clarity Begins With the Right Questions.
            </h3>

            <p className="mt-5 text-sm leading-8 text-gray-600">
              Share your concerns with our team. We will help you understand the
              available verification options and the next appropriate steps.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#DC2525] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#511D43]"
            >
              Contact Our Team <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F8F5F6] py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <span className="inline-block bg-[#511D43]/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#901E3E]">
              FAQs
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#511D43] sm:text-4xl">
              Matrimonial Investigation FAQs
            </h2>
          </div>

          <div className="mt-12 divide-y divide-gray-200 border-y border-gray-200 bg-white px-6 sm:px-8">
            {faqs.map((faq, index) => {
              const isOpen = activeFAQ === index;

              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveFAQ(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left"
                  >
                    <span
                      className={`font-bold ${isOpen ? "text-[#DC2525]" : "text-[#511D43]"}`}
                    >
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={20}
                      className={`shrink-0 transition-transform ${isOpen ? "rotate-180 text-[#DC2525]" : "text-[#511D43]"}`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-3xl pb-6 text-sm leading-8 text-gray-600">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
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
            Need Matrimonial Investigation Support?
          </h2>
          <p className="mt-6 leading-8 text-white/75">
            Discuss your concerns with Vision Detective Service and learn about
            appropriate, confidential verification options before making an
            important relationship decision.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#DC2525] px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#511D43]"
            >
              Get Free Consultation <ArrowRight size={18} />
            </Link>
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

export default Matrimonial;
