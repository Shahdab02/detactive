import React, { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

export const WHATSAPP_PHONE_NUMBER = "917982009882";

const WhatsAppButton = () => {
  const [showPopup, setShowPopup] = useState(true);

  const message = encodeURIComponent(
    "Hello! I need assistance regarding your investigation services. Please guide me.",
  );

  const whatsappURL = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${message}`;

  return (
    <div className="fixed bottom-6 left-5 z-[9999] flex flex-col items-start gap-3 sm:bottom-8 sm:left-8">
      {/* Attractive Chat Popup */}
      {showPopup && (
        <div className="relative w-[270px] overflow-hidden rounded-2xl bg-[#fff] shadow-2xl ring-1 ring-gray-200 animate-in slide-in-from-bottom-3 duration-500 dark:bg-[#211d22] dark:ring-[#514653]">
          <div className="flex items-center justify-between bg-[#511D43] px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                <MessageCircle size={19} className="text-[#9BC09C]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Need Any Help?</h3>
                <p className="text-[11px] text-[#9BC09C]">
                  We're here to assist you
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowPopup(false)}
              aria-label="Close WhatsApp popup"
              className="rounded-full p-1 text-white/80 hover:bg-white/10"
            >
              <X size={17} />
            </button>
          </div>

          <div className="p-4">
            <div className="rounded-xl rounded-tl-none bg-[#F3F5F3] p-3 dark:bg-[#302735]">
              <p className="text-sm leading-6 text-gray-700 dark:text-[#f8f5fa]">
                Hello! 👋 Looking for professional investigation support? Have a
                question? Chat with our team privately.
              </p>
              <p className="mt-2 text-right text-[10px] text-gray-400 dark:text-[#c3bbc8]">
                Available for enquiries
              </p>
            </div>

            <a
              href={whatsappURL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#1EBE5D]"
            >
              <Send size={16} />
              Chat With Us
            </a>

            <p className="mt-3 text-center text-[10px] text-gray-400 dark:text-[#c3bbc8]">
              Your enquiry deserves careful attention.
            </p>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Icon */}
      <a
        href={whatsappURL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition duration-300 hover:scale-110 sm:h-16 sm:w-16"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />

        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative z-10 h-9 w-9"
          aria-hidden="true"
        >
          <path d="M16.04 3C8.87 3 3.04 8.83 3.04 16c0 2.29.6 4.53 1.75 6.5L3 29l6.67-1.75A12.93 12.93 0 0 0 16.04 29C23.21 29 29.04 23.17 29.04 16S23.21 3 16.04 3Zm0 23.6c-2.05 0-4.06-.55-5.81-1.59l-.42-.25-3.96 1.04 1.06-3.86-.27-.43A10.57 10.57 0 1 1 16.04 26.6Zm5.8-7.93c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.58-.95-.84-1.59-1.88-1.78-2.2-.18-.32-.02-.49.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.27-.64-.53-.55-.73-.56h-.62c-.21 0-.56.08-.86.4-.29.32-1.12 1.1-1.12 2.69s1.15 3.12 1.31 3.33c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.52 1.83.67.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.54.27-.75.27-1.4.19-1.54-.08-.14-.29-.22-.62-.38Z" />
        </svg>
      </a>
    </div>
  );
};

export default WhatsAppButton;
