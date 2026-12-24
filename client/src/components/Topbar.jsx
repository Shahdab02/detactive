import { Mail, ShieldCheck, ArrowUpRight } from "lucide-react";
import SocialLinks from "./SocialLinks";

const TopbarContent = () => (
  <div className="topbar-marquee__content">
    <div className="flex items-center gap-2 text-xs sm:text-sm">
      <ShieldCheck size={15} className="text-sage shrink-0" />
      <span className="font-medium tracking-wide">
        PROFESSIONAL & CONFIDENTIAL INVESTIGATION SERVICES
      </span>
    </div>

    <div className="flex items-center gap-3">
      <a
        href="mailto:detectiveservice@gmail.com"
        className="flex items-center gap-2 whitespace-nowrap text-xs sm:text-sm text-white/90 hover:text-sage transition-colors"
      >
        <Mail size={15} className="text-sage shrink-0" />
        <span>detectiveservice@gmail.com</span>
        <ArrowUpRight size={13} className="shrink-0" />
      </a>
      <SocialLinks className="gap-1" />
    </div>
  </div>
);

const Topbar = () => {
  return (
    <div className="bg-maroon text-white">
      <div
        className="topbar-marquee"
        role="region"
        aria-label="Service information and contact links"
      >
        <div className="topbar-marquee__track">
          <div className="topbar-marquee__copy">
            <TopbarContent />
          </div>
          <div
            className="topbar-marquee__copy"
            aria-hidden="true"
            inert={true}
          >
            <TopbarContent />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
