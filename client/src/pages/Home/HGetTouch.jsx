import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  ShieldCheck,
  Send,
  CheckCircle2,
} from "lucide-react";

const HGetTouch = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("loading");

    try {
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          phone: "",
          email: "",
          service: "",
          message: "",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const contactDetails = [
    {
      icon: Phone,
      title: "Call Us",
      value: "Contact Our Team",
      link: "tel:+917982009882",
    },
    {
      icon: Mail,
      title: "Email Us",
      value: "detectiveservice@gmail.com",
      link: "mailto:detectiveservice@gmail.com",
    },
    {
      icon: MapPin,
      title: "Our Location",
      value: "India",
      link: null,
    },
    {
      icon: Clock,
      title: "Enquiry Support",
      value: "Contact us for availability",
      link: null,
    },
  ];

  return (
    <section className="relative py-16 lg:py-20 bg-[#F8F5F6] overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#9BC09C]/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#901E3E]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-10 h-[2px] bg-[#DC2525]" />

            <span className="text-[#901E3E] text-xs font-bold tracking-[3px] uppercase">
              Get In Touch
            </span>

            <span className="w-10 h-[2px] bg-[#DC2525]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#511D43] leading-tight">
            Let's Start A<span className="text-[#DC2525]"> Conversation.</span>
          </h2>

          <p className="text-gray-500 leading-7 mt-4">
            Have a concern or need professional investigation support? Reach out
            to our team to discuss your requirements.
          </p>
        </motion.div>

        {/* Main Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* LEFT CONTACT INFORMATION */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 relative bg-[#511D43] rounded-2xl p-6 sm:p-8 text-white overflow-hidden"
          >
            {/* Decorative Circles */}
            <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full border border-white/10" />
            <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full border border-white/10" />

            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-bold">
                Contact Information
              </h3>

              <p className="text-white/65 leading-6 mt-3">
                Connect with Vision Detective Service. We are here to understand
                your concerns and discuss suitable investigation support.
              </p>

              {/* Contact Details */}
              <div className="space-y-6 mt-8">
                {contactDetails.map((item, index) => {
                  const Icon = item.icon;

                  const content = (
                    <div className="flex items-start gap-5 group">
                      <div className="w-12 h-12 shrink-0 rounded-xl bg-white/10 flex items-center justify-center text-[#9BC09C] group-hover:bg-[#9BC09C] group-hover:text-[#511D43] transition-all duration-300">
                        <Icon size={23} />
                      </div>

                      <div>
                        <h4 className="font-bold text-white">{item.title}</h4>

                        <p className="text-white/65 text-sm mt-2 break-all">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );

                  return item.link ? (
                    <a key={index} href={item.link}>
                      {content}
                    </a>
                  ) : (
                    <div key={index}>{content}</div>
                  );
                })}
              </div>

              {/* Privacy Note */}
              <div className="mt-10 pt-6 border-t border-white/15">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={24} className="text-[#9BC09C]" />

                  <span className="font-semibold text-sm">
                    Privacy-Conscious Enquiries
                  </span>
                </div>

                <p className="text-white/50 text-xs leading-6 mt-3">
                  Please share only the information necessary for an initial
                  enquiry. Sensitive documents should not be submitted through
                  this form.
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-[#511D43]">
              Send Us An Enquiry
            </h3>

            <p className="text-gray-500 text-sm mt-2 mb-6">
              Fill in the details below and our team can get back to you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name & Phone */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-[#511D43] mb-2">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full px-4 py-3.5 bg-[#F8F5F6] border border-gray-200 rounded-lg outline-none focus:border-[#901E3E] focus:ring-2 focus:ring-[#901E3E]/10 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#511D43] mb-2">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    pattern="[0-9+()\-\s]{7,20}"
                    required
                    className="w-full px-4 py-3.5 bg-[#F8F5F6] border border-gray-200 rounded-lg outline-none focus:border-[#901E3E] focus:ring-2 focus:ring-[#901E3E]/10 transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-[#511D43] mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3.5 bg-[#F8F5F6] border border-gray-200 rounded-lg outline-none focus:border-[#901E3E] focus:ring-2 focus:ring-[#901E3E]/10 transition-all"
                />
              </div>

              {/* Service Selection */}
              <div>
                <label className="block text-sm font-semibold text-[#511D43] mb-2">
                  Service Required *
                </label>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3.5 bg-[#F8F5F6] border border-gray-200 rounded-lg outline-none focus:border-[#901E3E] focus:ring-2 focus:ring-[#901E3E]/10 transition-all text-gray-600"
                >
                  <option value="">Select a service</option>
                  <option value="Matrimonial Investigation">
                    Matrimonial Investigation
                  </option>
                  <option value="Background Verification">
                    Background Verification
                  </option>
                  <option value="Corporate Investigation">
                    Corporate Investigation
                  </option>
                  <option value="Personal Investigation">
                    Personal Investigation
                  </option>
                  <option value="Cyber Crime Investigation">
                    Cyber Crime Investigation
                  </option>
                  <option value="Missing Person Investigation">
                    Missing Person Investigation
                  </option>
                  <option value="Loyalty Test Investigation">
                    Loyalty Test Investigation
                  </option>
                  <option value="Legal Investigation">
                    Legal Investigation
                  </option>
                  <option value="Other">Other Enquiry</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-[#511D43] mb-2">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                  placeholder="Briefly describe how we can assist you..."
                  className="w-full px-4 py-4 bg-[#F8F5F6] border border-gray-200 rounded-lg outline-none focus:border-[#901E3E] focus:ring-2 focus:ring-[#901E3E]/10 transition-all resize-none"
                />
              </div>

              {/* Status Messages */}
              {status === "success" && (
                <div className="flex items-center gap-2 bg-green-50 text-green-700 p-4 rounded-lg text-sm">
                  <CheckCircle2 size={20} />
                  Your enquiry has been submitted successfully.
                </div>
              )}

              {status === "error" && (
                <div className="bg-red-50 text-red-700 p-4 rounded-lg text-sm">
                  Unable to submit your enquiry. Please try again or contact us
                  directly.
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#DC2525] hover:bg-[#901E3E] disabled:opacity-60 text-white px-8 py-3.5 rounded-md font-bold transition-all duration-300 hover:-translate-y-1 shadow-lg"
              >
                {status === "loading" ? "Sending..." : "Submit Enquiry"}

                <Send size={18} />
              </button>

              <p className="text-gray-400 text-xs leading-5">
                By submitting this form, you agree to be contacted regarding
                your enquiry. Please avoid sharing confidential or sensitive
                personal information here.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HGetTouch;
