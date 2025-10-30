import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import videoBackground from "@/assets/mixkit-a-light-mist-continuously-flows-generating-a-soft-light-texture-50939-hd-ready.mp4";
import { motion } from "framer-motion";
import SplitText from "@/components/SplitText";
import {
  fadeInVariants,
  slideInFromTopVariants,
  scaleInVariants,
} from "@/utils/animations";

const Hero = () => {
  const handleScrollDown = () => {
    const element = document.getElementById("quote");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videoBackground} type="video/mp4" />
      </video>
      
      {/* Translucent Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/60 backdrop-blur-[2px]" />
      
      {/* Content */}
      <div className="container mx-auto max-w-5xl text-center relative z-10 px-4 py-20">
        <SplitText
          text="Life AI"
          as="h1"
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight"
          whileInView="visible"
          viewport={{ once: true }}
        />
        
        <SplitText
          text="We harness your data, understand your audience, and build AI that separates signal from the noise."
          as="p"
          className="text-base sm:text-lg md:text-xl lg:text-2xl font-light mb-12 max-w-4xl mx-auto leading-relaxed"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        />
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInVariants}
          transition={{ delay: 0.4 }}
        >
          <Button 
            size="lg" 
            onClick={handleScrollDown}
            className="neumorphic hover:shadow-glow transition-smooth text-lg px-10 py-7 rounded-2xl group bg-card hover:bg-card/90 text-foreground"
          >
            Get Started
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;