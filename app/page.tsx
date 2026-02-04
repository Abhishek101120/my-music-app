import Image from "next/image";
import HeroSection from "./Component/HeroSection";
import FeaturedCourses from "./Component/FeaturedCourses";
import { StickyScrollRevealDemo } from "./Component/StickyScrollReveal";
import MovingTestimonialsCards from "./Component/MovingTestimonialsCards";
import UpcomingWebinars from "./Component/UpcomingWebinars";
import Interactive from "./Component/Interactive";
import Footer from "./Component/Footer";

export default function Home() {
  return (
    <>
    <main >
      <HeroSection/>
      <FeaturedCourses/>
      <StickyScrollRevealDemo/>
      <MovingTestimonialsCards/>
      <UpcomingWebinars/>
      <Interactive/>
      <Footer/>
    </main>
    </>
  );
}
