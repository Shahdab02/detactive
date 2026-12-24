import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import HeroImage from "../../assets/images/home/Hero.jpeg";
import backgroundImage from "../../assets/images/servicess/background-verfi.jpg";
import corporateImage from "../../assets/images/servicess/corparate.jpg";
import cyberImage from "../../assets/images/servicess/cyber.jpg";
import legalImage from "../../assets/images/servicess/legal.jpg";
import loyaltyImage from "../../assets/images/servicess/loyalty.jpg";
import matrimonialImage from "../../assets/images/servicess/matermonial1.jpg";
import missingImage from "../../assets/images/servicess/missing.jpg";
import personalImage from "../../assets/images/servicess/personal.jpg";

const galleryItems = [
  {
    title: "Matrimonial Investigation",
    image: matrimonialImage,
    path: "/services/matrimonial-investigation",
  },
  {
    title: "Background Verification",
    image: backgroundImage,
    path: "/services/background-verification",
  },
  {
    title: "Corporate Investigation",
    image: corporateImage,
    path: "/services/corporate-investigation",
  },
  {
    title: "Personal Investigation",
    image: personalImage,
    path: "/services/personal-investigation",
  },
  {
    title: "Cyber Crime Investigation",
    image: cyberImage,
    path: "/services/cyber-crime-investigation",
  },
  {
    title: "Missing Person Investigation",
    image: missingImage,
    path: "/services/missing-person-investigation",
  },
  {
    title: "Loyalty Test Investigation",
    image: loyaltyImage,
    path: "/services/loyalty-test-investigation",
  },
  {
    title: "Legal Investigation",
    image: legalImage,
    path: "/services/legal-investigation",
  },
];

const Gallery = () => {
  return (
    <main className="overflow-hidden bg-white">
      <section
        className="relative flex min-h-[300px] items-center bg-cover bg-center py-20 md:min-h-[370px]"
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
              Our Work
            </span>
            <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
              Gallery
            </h1>
            <div className="mt-5 flex items-center gap-3 text-sm text-white/75">
              <Link to="/" className="transition hover:text-[#9BC09C]">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-white">Gallery</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#F8F5F6] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-10 max-w-3xl text-center"
          >
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#901E3E]">
              Vision Detective Service
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#511D43] sm:text-4xl">
              A Look at Our Investigation Services
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Explore the areas where our team provides discreet, professional
              investigation assistance.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item, index) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
              >
                <Link
                  to={item.path}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-xl bg-[#211d22] shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2525]"
                  aria-label={`View ${item.title} service`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#211020]/90 via-[#511D43]/10 to-transparent transition-colors group-hover:from-[#211020]/95" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      {item.title}
                    </h3>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DC2525] text-white transition group-hover:bg-white group-hover:text-[#511D43]">
                      <ArrowUpRight size={19} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Gallery;
