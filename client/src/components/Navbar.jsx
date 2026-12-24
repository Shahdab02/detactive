import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ShieldCheck,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  PhoneCall,
  Search,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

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

const navLinks = [
  { title: "Home", path: "/" },
  { title: "About Us", path: "/about" },
  { title: "Gallery", path: "/gallery" },
  { title: "Contact Us", path: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { pathname } = useLocation();
  const servicesActive = pathname.startsWith("/services");

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  const activeClass = ({ isActive }) =>
    `relative py-2 text-[15px] font-semibold transition-colors duration-300
    after:absolute after:bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-burgundy after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100
    ${isActive ? "text-burgundy after:scale-x-100" : "text-gray-700 hover:text-burgundy"}`;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[82px] flex items-center justify-between">
          {/* LOGO */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex items-center gap-3 shrink-0 group"
          >
            <div className="relative">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-maroon rounded-xl flex items-center justify-center group-hover:bg-burgundy transition-colors duration-300">
                <ShieldCheck
                  size={34}
                  className="text-white"
                  strokeWidth={1.7}
                />
              </div>

              <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-crimson border-2 border-white" />
            </div>

            <div className="leading-tight">
              <h1 className="text-[22px] sm:text-[26px] font-extrabold tracking-wide text-maroon">
                VISION
              </h1>
              <p className="text-[9px] sm:text-[10px] tracking-[2.5px] font-bold text-gray-600">
                DETECTIVE SERVICE
              </p>
              <div className="w-full h-[2px] bg-sage mt-1" />
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navLinks.slice(0, 2).map((link) => (
              <NavLink key={link.path} to={link.path} className={activeClass}>
                {link.title}
              </NavLink>
            ))}

            {/* SERVICES DROPDOWN */}
            <div className="relative group">
              <button
                type="button"
                className={`relative flex items-center gap-1.5 py-7 text-[15px] font-semibold transition-colors
                  after:absolute after:bottom-6 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-burgundy after:transition-transform after:duration-300 group-hover:after:scale-x-100 focus-visible:after:scale-x-100
                  ${servicesActive ? "text-burgundy after:scale-x-100" : "text-gray-700 hover:text-burgundy"}`}
              >
                Our Services
                <ChevronDown
                  size={16}
                  className="transition-transform duration-300 group-hover:rotate-180"
                />
              </button>

              {/* Dropdown */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-[310px] pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <div className="bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden">
                  <div className="bg-maroon px-5 py-4">
                    <p className="text-white font-bold text-sm">
                      Our Investigation Services
                    </p>
                    <p className="text-white/60 text-xs mt-1">
                      Professional & confidential support
                    </p>
                  </div>

                  <div className="p-2 max-h-[420px] overflow-y-auto">
                    {services.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="flex items-center justify-between gap-3 px-3 py-3 rounded-lg text-sm text-gray-700 hover:bg-light-bg hover:text-burgundy transition-all group/item"
                      >
                        <span>{service.title}</span>
                        <ArrowRight
                          size={15}
                          className="text-sage opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all"
                        />
                      </Link>
                    ))}
                  </div>

                  <Link
                    to="/services"
                    className="flex items-center justify-center gap-2 bg-light-bg text-burgundy font-bold text-sm py-4 hover:bg-sage/30 transition-colors"
                  >
                    Explore All Services
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>

            {navLinks.slice(2).map((link) => (
              <NavLink key={link.path} to={link.path} className={activeClass}>
                {link.title}
              </NavLink>
            ))}
          </nav>

          <ThemeToggle />

          {/* DESKTOP CTA */}
          <Link
            to="/contact"
            className="hidden lg:flex items-center gap-2 bg-burgundy hover:bg-crimson text-white px-5 xl:px-6 py-3.5 rounded-lg text-sm font-bold shadow-md shadow-burgundy/15 hover:shadow-lg transition-all duration-300"
          >
            <PhoneCall size={16} />
            TALK TO INVESTIGATOR
          </Link>

          {/* MOBILE BUTTON */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-lg bg-light-bg text-maroon hover:bg-sage/30 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl transition-all duration-300 overflow-hidden ${
          mobileOpen
            ? "max-h-[85vh] opacity-100 overflow-y-auto"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-5 py-5 space-y-2">
          {navLinks.slice(0, 2).map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg font-semibold ${
                  isActive
                    ? "bg-light-bg text-burgundy"
                    : "text-gray-700 hover:bg-light-bg"
                }`
              }
            >
              {link.title}
            </NavLink>
          ))}

          {/* MOBILE SERVICES */}
          <div>
            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg font-semibold text-gray-700 hover:bg-light-bg"
            >
              Our Services
              <ChevronDown
                size={18}
                className={`transition-transform ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                servicesOpen ? "max-h-[550px] mt-2" : "max-h-0"
              }`}
            >
              <div className="ml-4 border-l-2 border-sage pl-3 space-y-1">
                {services.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    onClick={closeMobileMenu}
                    className="block px-3 py-2.5 text-sm text-gray-600 hover:text-burgundy hover:bg-light-bg rounded-md"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {navLinks.slice(2).map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg font-semibold ${
                  isActive
                    ? "bg-light-bg text-burgundy"
                    : "text-gray-700 hover:bg-light-bg"
                }`
              }
            >
              {link.title}
            </NavLink>
          ))}

          <Link
            to="/contact"
            onClick={closeMobileMenu}
            className="flex items-center justify-center gap-2 bg-burgundy hover:bg-crimson text-white font-bold py-4 rounded-lg mt-4 transition-colors"
          >
            <PhoneCall size={18} />
            Talk To Investigator
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
