import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import Services from '@/components/sections/Services';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Testimonials from '@/components/sections/Testimonials';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Process from '@/components/sections/Process';
import TechStack from '@/components/sections/TechStack';
import FAQ from '@/components/sections/FAQ';
import CTA from '@/components/sections/CTA';
import Hero1 from "@/components/sections/Hero1";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        {/* <Hero1 /> */}
        <Hero />
        {/* <Stats /> */}
        <Services />
        <About />
        <Projects />
        <Testimonials />
        <WhyChooseUs />
        <Process />
        <TechStack />
        <FAQ />
        {/* <CTA /> */}
      </main>
      <Footer />
    </>
  );
}
