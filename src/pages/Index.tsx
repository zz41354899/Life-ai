import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Quote from "@/components/Quote";
import WhyChooseUs from "@/components/WhyChooseUs";
import Features from "@/components/Features";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Impact from "@/components/Impact";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Comparison from "@/components/Comparison";
import Team from "@/components/Team";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <div id="quote">
        <Quote />
      </div>
      <WhyChooseUs />
      <div id="features">
        <Features />
      </div>
      <div id="services">
        <Services />
      </div>
      <Process />
      <Impact />
      <Testimonials />
      <div id="pricing">
        <Pricing />
      </div>
      <Comparison />
      <div id="team">
        <Team />
      </div>
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;