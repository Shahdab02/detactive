import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const testimonials = [
  {
    name: "Priya Khanna",
    service: "Surveillance Investigation",
    avatar: "👩🏻",
    review:
      "The investigators were experienced, punctual, and discreet. The final report was detailed and easy to understand. I would recommend their services to anyone looking for a reliable investigation agency.",
  },
  {
    name: "Sandeep Gupta",
    service: "Employee Verification",
    avatar: "👨🏻",
    review:
      "The employee verification process was smooth and efficient. The team completed the work within the expected timeline and provided accurate documentation.",
  },
  {
    name: "Rahul Mehra",
    service: "Background Verification",
    avatar: "👨🏻",
    review:
      "Vision Detective Service handled my background verification professionally and kept every detail confidential. The report was well-organized and delivered on time.",
  },
  {
    name: "Suman",
    service: "Matrimonial Enquiry",
    avatar: "👩🏻",
    review:
      "The team explained the process clearly and kept communication respectful and discreet throughout the enquiry.",
  },
  {
    name: "Rajes",
    service: "Corporate Investigation",
    avatar: "👨🏻",
    review:
      "The findings were organized in a clear report, and the team kept us updated at each agreed milestone.",
  },
  {
    name: "Somya",
    service: "Missing Person Enquiry",
    avatar: "👩🏻",
    review:
      "The investigators listened carefully, explained the next steps, and treated a sensitive situation with care.",
  },
];

const HTestimonial = () => {
  const carouselRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const moveCarousel = useCallback((direction) => {
    const carousel = carouselRef.current;
    const firstCard = carousel?.firstElementChild;
    if (!carousel || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(carousel).columnGap);
    const step = firstCard.getBoundingClientRect().width + (gap || 0);
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    const nextPosition = carousel.scrollLeft + direction * step;
    const left =
      direction > 0 && nextPosition > maxScroll + 1
        ? 0
        : direction < 0 && nextPosition < 0
          ? maxScroll
          : nextPosition;

    carousel.scrollTo({
      left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, []);

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const intervalId = window.setInterval(() => moveCarousel(1), 5000);
    return () => window.clearInterval(intervalId);
  }, [isPaused, moveCarousel]);

  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-20">
      <div className="absolute -right-32 top-10 h-72 w-72 rounded-full bg-[#9BC09C]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <span className="inline-block bg-[#DC2525] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
         Testimonials
          </span>

          <h2 className="mt-5 text-3xl font-bold text-[#511D43] sm:text-4xl">
            What Our Clients Say
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#DC2525]" />

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
            These examples are sample placeholders, not verified client
            reviews. Replace them with approved client feedback before
            publishing.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
        >
          <div
            ref={carouselRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="w-full shrink-0 snap-start overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              {/* Card Header */}
              <div className="relative flex items-center gap-4 border-b-2 border-[#DC2525] bg-[#243F88] px-5 py-4">
                {/* Avatar - Only 2 Avatar Designs */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[3px] border-[#FFC928] bg-[#FFF1C2] text-2xl shadow-md">
                  {item.avatar}
                </div>

                <div className="min-w-0">
                  <h3 className="text-base font-bold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#FFC928]">
                    {item.service}
                  </p>
                </div>

                <Quote size={21} className="ml-auto shrink-0 text-[#FFC928]" />
              </div>

              {/* Review */}
              <div className="flex min-h-[160px] flex-col p-5">
                <div className="mb-3 flex gap-1 text-[#F5A623]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={14} fill="currentColor" />
                  ))}
                </div>

                <p className="text-sm leading-7 text-gray-700">
                  "{item.review}"
                </p>

                <div className="mt-auto pt-5">
                  <div className="h-[2px] w-12 rounded-full bg-[#DC2525]" />
                </div>
              </div>
            </motion.div>
          ))}
          </div>

          <div className="mt-4 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => moveCarousel(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#511D43]/20 text-[#511D43] transition hover:bg-[#511D43] hover:text-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => moveCarousel(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#511D43]/20 text-[#511D43] transition hover:bg-[#511D43] hover:text-white"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <p className="mb-4 text-sm text-gray-500">
            Have a question about our investigation services?
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#511D43] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#901E3E]"
          >
            Contact Our Team
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HTestimonial;

