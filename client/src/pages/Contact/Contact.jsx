
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Send,
  MessageCircle,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import HeroImage from "../../assets/images/home/Hero.jpeg";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

const faqs = [
  {
    question: "Is your investigation confidential?",
    answer:
      "We understand that investigation-related matters can be sensitive. Client information and case details are handled discreetly and communicated only as necessary for the agreed service and applicable legal requirements.",
  },
  {
    question: "How long does an investigation take?",
    answer:
      "The duration depends on the nature, complexity, and requirements of the case. Our team can discuss an estimated timeline after understanding your situation.",
  },
  {
    question: "Do you provide legal evidence?",
    answer:
      "We can discuss investigation findings and documentation relevant to your requirements. Any evidence or report is subject to applicable laws and the circumstances of the case.",
  },
  {
    question: "How much does an investigation cost?",
    answer:
      "Charges depend on the type of investigation, case complexity, location, and resources required. Contact our team to discuss the scope and applicable pricing.",
  },
  {
    question: "How can I start an investigation?",
    answer:
      "You can call us, send an email, or submit the enquiry form on this page. Share your basic requirements so our team can discuss the next steps with you.",
  },
];

const Contact = () => {
  const [activeFAQ, setActiveFAQ] = useState(0);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    if (FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
      setLoading(false);
      setStatus({
        type: "error",
        message: "Please configure your Formspree endpoint before submitting.",
      });
      return;
    }

    try {
      const formData = new FormData(e.currentTarget);

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus({
          type: "success",
          message: "Thank you! Your enquiry has been submitted successfully.",
        });
        e.currentTarget.reset();
      } else {
        setStatus({
          type: "error",
          message: "Unable to send your message. Please try again.",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Something went wrong. Please check your connection.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="overflow-hidden bg-white">

      {/* ================= HERO BANNER ================= */}
      <section
        className="relative flex min-h-[260px] items-center bg-cover bg-center py-20 md:min-h-[320px]"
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
              Get In Touch
            </span>

            <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
              Contact Us
            </h1>

            <div className="mt-5 flex items-center gap-3 text-sm text-white/75">
              <Link to="/" className="transition hover:text-[#9BC09C]">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-white">Contact Us</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= FAQ + CONTACT FORM ================= */}
      <section className="py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-10">

          {/* LEFT: FAQ */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-[#DC2525] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
              FAQ
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#511D43] sm:text-4xl">
              Frequently Asked Questions
            </h2>

            <div className="mt-4 h-1 w-10 rounded-full bg-[#DC2525]" />

            <p className="mt-5 text-sm leading-7 text-gray-500">
              Have questions about our investigation services? Find answers
              to some of the most common questions below.
            </p>

            <div className="mt-7 divide-y divide-gray-200">
              {faqs.map((faq, index) => {
                const isOpen = activeFAQ === index;

                return (
                  <div key={index} className="py-1">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveFAQ(isOpen ? null : index)
                      }
                      aria-expanded={isOpen}
                      className={`flex w-full items-center justify-between gap-4 py-5 text-left transition ${
                        isOpen
                          ? "text-[#DC2525]"
                          : "text-[#511D43] hover:text-[#901E3E]"
                      }`}
                    >
                      <span className="text-sm font-bold leading-6 sm:text-base">
                        {index + 1}. {faq.question}
                      </span>

                      <ChevronDown
                        size={20}
                        className={`shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-5 text-sm leading-7 text-gray-600">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* FAQ Help Card */}
            <div className="mt-8 flex items-center gap-4 rounded-xl border border-[#9BC09C]/30 bg-[#9BC09C]/10 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#511D43]">
                <MessageCircle size={24} />
              </div>

              <div>
                <h3 className="font-bold text-[#511D43]">
                  Still have questions?
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Contact our team to discuss your requirements.
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl bg-gradient-to-br from-[#243F88] to-[#17264D] p-6 shadow-2xl sm:p-8 md:p-10"
          >
            <span className="inline-block bg-[#DC2525] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
              Get In Touch
            </span>

            <h2 className="mt-5 text-3xl font-bold text-white">
              Send a Message
            </h2>

            <div className="mt-4 h-1 w-10 rounded-full bg-[#9BC09C]" />

            <p className="mt-5 text-sm leading-7 text-white/70">
              Fill out the form below and tell us how we can assist you.
              Our team will review your enquiry.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">

              {/* Name + Phone */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-white">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-md border border-white/20 bg-white px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#9BC09C] focus:ring-2 focus:ring-[#9BC09C]/30"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="mb-2 block text-sm font-medium text-white">
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Enter phone number"
                    required
                    pattern="[0-9+\-\s()]{7,20}"
                    className="w-full rounded-md border border-white/20 bg-white px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#9BC09C] focus:ring-2 focus:ring-[#9BC09C]/30"
                  />
                </div>
              </div>

              {/* Email + Subject */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-white">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter email address"
                    required
                    className="w-full rounded-md border border-white/20 bg-white px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#9BC09C] focus:ring-2 focus:ring-[#9BC09C]/30"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-white">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Enter subject"
                    className="w-full rounded-md border border-white/20 bg-white px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#9BC09C] focus:ring-2 focus:ring-[#9BC09C]/30"
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label htmlFor="contact-service" className="mb-2 block text-sm font-medium text-white">
                  Investigation Service
                </label>

                <select
                  id="contact-service"
                  name="service"
                  defaultValue=""
                  className="w-full rounded-md border border-white/20 bg-white px-4 py-3.5 text-sm text-gray-700 outline-none focus:border-[#9BC09C] focus:ring-2 focus:ring-[#9BC09C]/30"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Matrimonial Investigation</option>
                  <option>Background Verification</option>
                  <option>Corporate Investigation</option>
                  <option>Personal Investigation</option>
                  <option>Cyber Investigation</option>
                  <option>Missing Person Investigation</option>
                  <option>Loyalty Test Investigation</option>
                  <option>Legal Investigation</option>
                  <option>Other Enquiry</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-white">
                  Your Message *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about your requirements..."
                  required
                  className="w-full resize-y rounded-md border border-white/20 bg-white px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#9BC09C] focus:ring-2 focus:ring-[#9BC09C]/30"
                />
              </div>

              {/* Status */}
              {status.message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg p-3 text-sm ${
                    status.type === "success"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {status.message}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#DC2525] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#511D43] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending Message..." : "Send Message"}
                <Send size={18} />
              </button>

              <p className="text-center text-xs leading-6 text-white/60">
                Your enquiry details will be used to respond to your request.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* ================= CONTACT INFORMATION ================= */}
      <section className="bg-[#F8F5F6] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-block bg-[#DC2525] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
              Contact Information
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#511D43] sm:text-4xl">
              We're Here to Hear From You
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              Reach out through your preferred contact method to discuss
              your investigation requirements.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {/* Phone */}
            <a
              href="tel:+917982009882"
              className="group rounded-2xl border border-gray-100 bg-white p-7 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#511D43] text-white transition group-hover:bg-[#DC2525]">
                <Phone size={27} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#511D43]">
                Call Us
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                +91 79820 09882
              </p>

              <p className="mt-3 text-xs font-semibold text-[#DC2525]">
                Call Our Team
              </p>
            </a>

            {/* Email */}
            <a
              href="mailto:detectiveservice@gmail.com"
              className="group rounded-2xl border border-gray-100 bg-white p-7 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#511D43] text-white transition group-hover:bg-[#DC2525]">
                <Mail size={27} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#511D43]">
                Email Us
              </h3>

              <p className="mt-2 break-all text-sm text-gray-600">
                detectiveservice@gmail.com
              </p>

              <p className="mt-3 text-xs font-semibold text-[#DC2525]">
                Send an Email
              </p>
            </a>

            {/* Location */}
            <div className="rounded-2xl border border-gray-100 bg-white p-7 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#511D43] text-white">
                <MapPin size={27} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#511D43]">
                Service Location
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                India
              </p>

              <p className="mt-3 text-xs font-semibold text-[#DC2525]">
                Contact for Availability
              </p>
            </div>

          </div>
        </div>
      </section>


    </main>
  );
};

export default Contact;
