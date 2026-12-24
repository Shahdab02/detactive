import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Mail,
  MapPin,
  ArrowRight,
  PhoneCall,
  ChevronRight,
} from "lucide-react";
import SocialLinks from "./SocialLinks";

const services = [
  {
    title: "Matrimonial Investigation",
    path: "/services/matrimonial-investigation",
  },
  {
    title: "Background Verification",
    path: "/services/background-verification",
  },
  {
    title: "Corporate Investigation",
    path: "/services/corporate-investigation",
  },
  {
    title: "Personal Investigation",
    path: "/services/personal-investigation",
  },
  {
    title: "Cyber Crime Investigation",
    path: "/services/cyber-crime-investigation",
  },
  {
    title: "Missing Person Investigation",
    path: "/services/missing-person-investigation",
  },
  {
    title: "Loyalty Test Investigation",
    path: "/services/loyalty-test-investigation",
  },
  {
    title: "Legal Investigation",
    path: "/services/legal-investigation",
  },
];

const quickLinks = [
  { title: "Home", path: "/" },
  { title: "About Us", path: "/about" },
  { title: "Our Services", path: "/services" },
  { title: "Gallery", path: "/gallery" },
  { title: "Contact Us", path: "/contact" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#24151F] text-white">
      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* COMPANY */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-burgundy rounded-xl flex items-center justify-center">
                <ShieldCheck size={31} className="text-white" />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-wide">
                  VISION
                </h2>
                <p className="text-[9px] tracking-[2.5px] font-bold text-sage">
                  DETECTIVE SERVICE
                </p>
              </div>
            </Link>

            <p className="text-gray-400 text-sm leading-7">
              Vision Detective Service provides professional investigation
              support with a focus on discretion, responsible practices and
              client confidentiality.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="mailto:detectiveservice@gmail.com"
                aria-label="Email Vision Detective Service"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-sage hover:bg-burgundy hover:text-white transition-all"
              >
                <Mail size={18} />
              </a>
              <SocialLinks className="gap-2" />
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-10 h-[3px] bg-sage rounded-full" />
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-gray-400 hover:text-sage text-sm transition-colors group"
                  >
                    <ChevronRight
                      size={15}
                      className="text-sage group-hover:translate-x-1 transition-transform"
                    />
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative inline-block">
              Our Services
              <span className="absolute -bottom-2 left-0 w-10 h-[3px] bg-sage rounded-full" />
            </h3>

            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="flex items-start gap-2 text-gray-400 hover:text-sage text-sm transition-colors group"
                  >
                    <ChevronRight
                      size={15}
                      className="text-sage mt-0.5 shrink-0 group-hover:translate-x-1 transition-transform"
                    />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative inline-block">
              Contact Information
              <span className="absolute -bottom-2 left-0 w-10 h-[3px] bg-sage rounded-full" />
            </h3>

            <div className="space-y-5">
              <a
                href="mailto:detectiveservice@gmail.com"
                className="flex items-start gap-3 group"
              >
                <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg bg-burgundy/40 text-sage">
                  <Mail size={19} />
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">Email Address</p>
                  <p className="text-sm text-gray-300 group-hover:text-sage transition-colors break-all">
                    detectiveservice@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg bg-burgundy/40 text-sage">
                  <ShieldCheck size={19} />
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">Our Commitment</p>
                  <p className="text-sm text-gray-300">
                    Professional & Confidential Support
                  </p>
                </div>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sage font-semibold text-sm hover:text-white transition-colors mt-2"
              >
                Send An Enquiry
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-white/10 mt-14 pt-7">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <p className="text-gray-500 text-xs sm:text-sm text-center md:text-left">
              © {currentYear} Vision Detective Service. All Rights Reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-5">
              <Link
                to="/privacy-policy"
                className="text-gray-500 hover:text-sage text-xs sm:text-sm transition-colors"
              >
                Privacy Policy
              </Link>

              <Link
                to="/terms-conditions"
                className="text-gray-500 hover:text-sage text-xs sm:text-sm transition-colors"
              >
                Terms & Conditions
              </Link>
            </div>
          </div>

          <p className="text-center text-gray-600 text-xs mt-7">
            Professional investigation services conducted subject to applicable
            laws and regulations.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
