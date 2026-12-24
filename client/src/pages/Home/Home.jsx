import HAbout from "./HAbout";
import HCall from "./HCall";
import HFaq from "./HFaq";
import HGetTouch from "./HGetTouch";
import HHero from "./HHero";
import HProcess from "./HProcess";
import HServices from "./HServices";
import HTestimonial from "./HTestimonial";
import HWhyUs from "./HWhyUs";

const Home = () => {
  return (
    <div className="min-h-[60vh]">
      <HHero />
      <HAbout />
      <HServices />
      <HWhyUs />
      <HGetTouch />
      <HProcess />
      <HFaq />
      <HCall />
      <HTestimonial />
    </div>
  );
};

export default Home;