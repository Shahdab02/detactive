import React from "react";
import { Phone } from "lucide-react";

const CallButton = () => {
  const phoneNumber = "+917982009882";

  return (
    <a
      href={`tel:${phoneNumber}`}
      aria-label="Call Vision Detective Service"
      className="fixed bottom-6 right-6 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-[#DC2525] text-white shadow-xl transition-all duration-300 hover:scale-110 hover:bg-[#901E3E] sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#DC2525] opacity-30" />

      <Phone size={27} className="relative z-10 fill-current" />
    </a>
  );
};

export default CallButton;
