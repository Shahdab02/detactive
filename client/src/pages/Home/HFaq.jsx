import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
  {
    question: "What services does Vision Detective Service provide?",
    answer:
      "We provide investigation-related services such as matrimonial investigations, background verification, corporate investigations, personal investigations, cyber investigations, missing person investigations, loyalty tests, and legal investigation support.",
  },
  {
    question: "Is my personal information kept confidential?",
    answer:
      "We understand the importance of privacy. Client information and case details are handled discreetly and shared only when necessary for the agreed service and applicable legal requirements.",
  },
  {
    question: "How do I start an investigation?",
    answer:
      "You can contact us through our website, phone, or email. Share your concern, and our team can discuss your requirements and the appropriate next steps.",
  },
  {
    question: "How much does an investigation cost?",
    answer:
      "The cost depends on the nature of the case, its complexity, requirements, and resources involved. Contact us to discuss your case and understand the applicable charges.",
  },
  {
    question: "How long does an investigation take?",
    answer:
      "The duration varies depending on the type of investigation, available information, and complexity of the case. A suitable timeline can be discussed after understanding your requirements.",
  },
  {
    question: "Can I discuss my case before hiring your services?",
    answer:
      "Yes. You can contact us for an initial discussion about your concerns, requirements, and the services that may be suitable for your situation.",
  },
  {
    question: "Do you provide investigation services across India?",
    answer:
      "Please contact our team with your location and investigation requirements. We can discuss service availability and the possibilities for your specific case.",
  },
  {
    question: "Will I receive updates about my investigation?",
    answer:
      "Updates and communication can be discussed during the initial consultation. The reporting process will depend on the nature and scope of the agreed investigation.",
  },
];

const HFaq = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-20">
      {/* Background Decoration */}
      <div className="absolute -right-32 top-20 h-72 w-72 rounded-full bg-[#9BC09C]/10 blur-3xl" />
      <div className="absolute -left-32 bottom-10 h-72 w-72 rounded-full bg-[#901E3E]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#901E3E]/20 bg-[#F8F5F6] px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#901E3E]">
            <span className="h-2 w-2 rounded-full bg-[#DC2525]" />
            Frequently Asked Questions
          </span>

          <h2 className="text-3xl font-bold leading-tight text-[#511D43] sm:text-4xl md:text-5xl">
            Got Questions?
            <span className="text-[#DC2525]"> We Have Answers.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
            Find answers to common questions about our investigation services,
            process, confidentiality, and client support.
          </p>
        </motion.div>

        {/* FAQ Layout */}
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          {/* Left Information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#511D43] text-white shadow-lg shadow-[#511D43]/20">
              <MessageCircle size={26} />
            </div>

            <h3 className="text-2xl font-bold leading-snug text-[#511D43] md:text-3xl">
              Still Have Questions About Your Case?
            </h3>

            <p className="mt-4 text-base leading-7 text-gray-600">
              Every situation is different. If you cannot find the answer you
              are looking for, get in touch with our team to discuss your
              concerns.
            </p>

            <Link
              to="/contact"
              className="mt-6 inline-flex w-fit items-center gap-3 rounded-lg bg-[#511D43] px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#901E3E]"
            >
              Ask Your Question
              <ArrowRight size={18} />
            </Link>

            <div className="mt-8 rounded-xl border border-[#9BC09C]/40 bg-[#9BC09C]/10 p-4">
              <p className="text-sm font-semibold text-[#511D43]">
                Your concerns deserve careful attention.
              </p>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Contact us to understand the appropriate next steps for your
                requirements.
              </p>
            </div>
          </motion.div>

          {/* Right FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={index}
                  className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[#901E3E]/30 bg-[#F8F5F6] shadow-md"
                      : "border-gray-200 bg-white hover:border-[#901E3E]/30"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="flex w-full items-center justify-between gap-5 px-5 py-4 text-left sm:px-6"
                  >
                    <span
                      className={`text-sm font-bold leading-6 sm:text-base ${
                        isOpen ? "text-[#901E3E]" : "text-[#511D43]"
                      }`}
                    >
                      <span className="mr-3 text-xs font-bold text-[#DC2525]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 bg-[#901E3E] text-white"
                          : "bg-[#F8F5F6] text-[#511D43]"
                      }`}
                    >
                      {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#901E3E]/10 px-5 pb-5 pt-4 sm:px-6">
                          <p className="pl-8 text-sm leading-7 text-gray-600">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HFaq;
