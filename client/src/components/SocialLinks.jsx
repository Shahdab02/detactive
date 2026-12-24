import { WHATSAPP_PHONE_NUMBER } from "./WhatsAppButton";

const socialLinks = [
  { name: "Instagram", href: "#", icon: "instagram" },
  { name: "Facebook", href: "#", icon: "facebook" },
  { name: "YouTube", href: "#", icon: "youtube" },
];

const SocialIcon = ({ icon }) => {
  if (icon === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-[17px] w-[17px]"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" />
      </svg>
    );
  }

  if (icon === "facebook") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-[17px] w-[17px]"
        aria-hidden="true"
      >
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.7-4.5 4.7V10H6.8v3h2.8v8h3.9Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-[17px] w-[17px]"
      aria-hidden="true"
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  );
};

const SocialLinks = ({ className = "" }) => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}`;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {socialLinks.map(({ name, href, icon }) => (
        <a
          key={name}
          href={href}
          aria-label={name}
          title={name}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-sage transition-colors hover:bg-burgundy hover:text-white"
        >
          <SocialIcon icon={icon} />
        </a>
      ))}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="WhatsApp"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-sage transition-colors hover:bg-burgundy hover:text-white"
      >
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="h-[17px] w-[17px]"
          aria-hidden="true"
        >
          <path d="M16.04 3C8.87 3 3.04 8.83 3.04 16c0 2.29.6 4.53 1.75 6.5L3 29l6.67-1.75A12.93 12.93 0 0 0 16.04 29C23.21 29 29.04 23.17 29.04 16S23.21 3 16.04 3Zm0 23.6c-2.05 0-4.06-.55-5.81-1.59l-.42-.25-3.96 1.04 1.06-3.86-.27-.43A10.57 10.57 0 1 1 16.04 26.6Zm5.8-7.93c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.58-.95-.84-1.59-1.88-1.78-2.2-.18-.32-.02-.49.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.27-.64-.53-.55-.73-.56h-.62c-.21 0-.56.08-.86.4-.29.32-1.12 1.1-1.12 2.69s1.15 3.12 1.31 3.33c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.52 1.83.67.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.54.27-.75.27-1.4.19-1.54-.08-.14-.29-.22-.62-.38Z" />
        </svg>
      </a>
    </div>
  );
};

export default SocialLinks;
