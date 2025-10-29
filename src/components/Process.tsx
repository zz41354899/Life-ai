import phoneMockup from "@/assets/phone-mockup.png";
import { motion } from "framer-motion";
import SplitText from "@/components/SplitText";
import {
  fadeInVariants,
  slideInFromLeftVariants,
  slideInFromRightVariants,
  containerVariants,
  itemVariants,
} from "@/utils/animations";

const steps = [
  {
    number: "01",
    title: "Discovery & Analysis",
    description: "We dive deep into your business, understanding your challenges, goals, and data landscape to create a tailored AI strategy."
  },
  {
    number: "02",
    title: "Design & Development",
    description: "Our experts build custom AI solutions using cutting-edge technologies, ensuring scalability and performance."
  },
  {
    number: "03",
    title: "Deploy & Optimize",
    description: "We seamlessly integrate AI into your operations and continuously optimize for maximum impact and ROI."
  }
];

const Process = () => {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <SplitText
          text="Our Process"
          as="h2"
          className="text-3xl md:text-5xl font-bold text-center mb-4"
          whileInView="visible"
          viewport={{ once: true }}
        />
        <SplitText
          text="A proven methodology that delivers AI solutions on time, on budget, and with measurable results."
          as="p"
          className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        />
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex gap-6"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-card flex items-center justify-center neumorphic">
                    <span className="text-2xl font-bold">{step.number}</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div
            className="flex justify-center lg:justify-end"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInFromRightVariants}
          >
            <div className="neumorphic rounded-3xl p-8">
              <img 
                src={phoneMockup} 
                alt="AI Dashboard Preview"
                className="w-64 h-auto mx-auto animate-float"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Process;