import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Heart,
  Building2,
  Monitor,
  UserSearch,
  Search,
  Scale,
  Eye,
} from "lucide-react";

// Service Images
import backgroundImg from "../../assets/images/servicess/background-verfi.jpg";
import corporateImg from "../../assets/images/servicess/corparate.jpg";
import cyberImg from "../../assets/images/servicess/cyber.jpg";
import legalImg from "../../assets/images/servicess/legal.jpg";
import loyaltyImg from "../../assets/images/servicess/loyalty.jpg";
import matrimonialImg from "../../assets/images/servicess/matermonial1.jpg";
import missingImg from "../../assets/images/servicess/missing.jpg";
import personalImg from "../../assets/images/servicess/personal.jpg";

const services = [
  {
    id: "01",
    title: "Matrimonial Investigation",
    description:
      "Make informed relationship decisions with discreet matrimonial enquiries and background investigations.",
    image: matrimonialImg,
    icon: Heart,
    link: "/services/matrimonial-investigation",
  },
  {
    id: "02",
    title: "Background Verification",
    description:
      "Verify personal, professional and other relevant details through responsible background checks.",
    image: backgroundImg,
    icon: ShieldCheck,
    link: "/services/background-verification",
  },
  {
    id: "03",
    title: "Corporate Investigation",
    description:
      "Support business decisions with corporate enquiries, employee verification and fact-finding.",
    image: corporateImg,
    icon: Building2,
    link: "/services/corporate-investigation",
  },
  {
    id: "04",
    title: "Personal Investigation",
    description:
      "Get professional assistance with sensitive personal matters through discreet enquiries.",
    image: personalImg,
    icon: UserSearch,
    link: "/services/personal-investigation",
  },
  {
    id: "05",
    title: "Cyber Crime Investigation",
    description:
      "Get assistance with digital evidence, online fraud concerns and cyber-related enquiries.",
    image: cyberImg,
    icon: Monitor,
    link: "/services/cyber-crime-investigation",
  },
  {
    id: "06",
    title: "Missing Person Investigation",
    description:
      "Professional investigative assistance in cases involving missing persons and tracing enquiries.",
    image: missingImg,
    icon: Search,
    link: "/services/missing-person-investigation",
  },
  {
    id: "07",
    title: "Loyalty Test Investigation",
    description:
      "Address relationship concerns through discreet and professionally handled enquiries.",
    image: loyaltyImg,
    icon: Eye,
    link: "/services/loyalty-test-investigation",
  },
  {
    id: "08",
    title: "Legal Investigation",
    description:
      "Investigative support and relevant fact-finding for legal and documentation-related matters.",
    image: legalImg,
    icon: Scale,
    link: "/services/legal-investigation",
  },
];

const HServices = ({ showExploreCta = true }) => {
  return (
    <section className="relative py-16 lg:py-20 bg-[#F8F5F6] overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#9BC09C]/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#901E3E]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-10 h-[2px] bg-[#DC2525]" />
            <span className="text-[#901E3E] uppercase tracking-[3px] text-xs font-bold">
              What We Do
            </span>
            <span className="w-10 h-[2px] bg-[#DC2525]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#511D43] leading-tight">
            Professional Investigation
            <span className="text-[#DC2525]"> Services</span>
          </h2>

          <p className="text-gray-500 leading-7 mt-4 text-base sm:text-lg">
            Every situation deserves attention and a thoughtful approach.
            Explore our range of investigation services designed to help
            individuals and businesses seek clarity and make informed decisions.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.6,
                  delay: (index % 4) * 0.1,
                }}
                className="group flex flex-col bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#511D43]/90 via-[#511D43]/10 to-transparent opacity-80 group-hover:opacity-100 transition-all duration-500" />

                  {/* Service Number */}
                  <span className="absolute top-4 left-4 text-white/90 text-sm font-bold tracking-widest">
                    {service.id}
                  </span>

                  {/* Icon */}
                  <div className="absolute bottom-4 left-5 w-12 h-12 flex items-center justify-center bg-[#DC2525] text-white rounded-lg shadow-lg group-hover:bg-[#9BC09C] group-hover:text-[#511D43] transition-all duration-300">
                    <Icon size={23} />
                  </div>

                  {/* Arrow */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-[#DC2525] transition-all duration-300">
                    <ArrowUpRight size={20} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-[#511D43] text-lg font-bold leading-snug group-hover:text-[#DC2525] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-6 mt-2">
                    {service.description}
                  </p>

                  <Link
                    to={service.link}
                    className="inline-flex items-center gap-2 mt-auto pt-5 text-[#901E3E] font-bold text-sm group/link"
                  >
                    Explore Service
                    <ArrowRight
                      size={17}
                      className="group-hover/link:translate-x-2 transition-transform"
                    />
                  </Link>

                  <div className="h-[2px] w-0 bg-[#DC2525] mt-4 group-hover:w-full transition-all duration-500" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {showExploreCta && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-10 text-center"
          >
            <p className="text-gray-500 mb-5">
              Looking for assistance with a specific investigation?
            </p>

            <Link
              to="/services"
              className="inline-flex items-center gap-3 bg-[#511D43] hover:bg-[#DC2525] text-white px-8 py-3.5 rounded-md font-bold transition-all duration-300 hover:-translate-y-1 shadow-lg"
            >
              Explore All Services
              <ArrowRight size={19} />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default HServices;
