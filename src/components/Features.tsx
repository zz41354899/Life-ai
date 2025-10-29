import { Database, Cpu, Sparkles, Target } from "lucide-react";
import featureAi from "@/assets/feature-ai.png";
import featureData from "@/assets/feature-data.png";
import { motion } from "framer-motion";
import SplitText from "@/components/SplitText";
import {
  fadeInVariants,
  slideInFromLeftVariants,
  slideInFromRightVariants,
  containerVariants,
  itemVariants,
} from "@/utils/animations";

const features = [
  {
    icon: Database,
    title: "Data Intelligence",
    description: "Transform raw data into actionable insights with advanced analytics and machine learning algorithms that understand patterns invisible to the human eye.",
    image: featureData,
    reverse: false
  },
  {
    icon: Cpu,
    title: "Neural Processing",
    description: "Leverage cutting-edge neural networks and deep learning models that continuously improve and adapt to your business needs.",
    image: featureAi,
    reverse: true
  },
  {
    icon: Sparkles,
    title: "Predictive Analytics",
    description: "Anticipate market trends, customer behavior, and business outcomes with AI-powered forecasting that gives you a competitive edge.",
    image: featureData,
    reverse: false
  },
  {
    icon: Target,
    title: "Precision Automation",
    description: "Automate complex workflows with AI that learns from your processes, reducing errors and freeing your team for strategic work.",
    image: featureAi,
    reverse: true
  }
];

const Features = () => {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <SplitText
          text="AI Capabilities That Drive Results"
          as="h2"
          className="text-3xl md:text-5xl font-bold text-center mb-4"
          whileInView="visible"
          viewport={{ once: true }}
        />
        <SplitText
          text="Our comprehensive suite of AI tools and technologies designed to elevate your business performance."
          as="p"
          className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        />
        
        <motion.div
          className="space-y-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className={`flex flex-col ${feature.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}
            >
              <motion.div
                className="flex-1"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={feature.reverse ? slideInFromRightVariants : slideInFromLeftVariants}
              >
                <div className="neumorphic rounded-3xl p-8">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-64 object-cover rounded-2xl"
                  />
                </div>
              </motion.div>
              
              <motion.div
                className="flex-1"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={feature.reverse ? slideInFromLeftVariants : slideInFromRightVariants}
              >
                <div className="w-16 h-16 rounded-2xl bg-card flex items-center justify-center mb-6 neumorphic">
                  <feature.icon className="w-8 h-8 text-foreground" />
                </div>
                <SplitText
                  text={feature.title}
                  as="h3"
                  className="text-2xl md:text-3xl font-bold mb-4"
                  whileInView="visible"
                  viewport={{ once: true }}
                />
                <SplitText
                  text={feature.description}
                  as="p"
                  className="text-muted-foreground text-lg leading-relaxed"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;