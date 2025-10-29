import impactVisual from "@/assets/impact-visual.png";
import { motion } from "framer-motion";
import SplitText from "@/components/SplitText";
import {
  fadeInVariants,
  slideInFromLeftVariants,
  slideInFromRightVariants,
  containerVariants,
  itemVariants,
} from "@/utils/animations";

const metrics = [
  { value: "+85%", label: "Efficiency Increase" },
  { value: "120+", label: "Happy Clients" },
  { value: "500+", label: "AI Models Deployed" },
  { value: "99.9%", label: "System Uptime" }
];

const Impact = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <SplitText
          text="Measurable Impact"
          as="h2"
          className="text-3xl md:text-5xl font-bold text-center mb-4"
          whileInView="visible"
          viewport={{ once: true }}
        />
        <SplitText
          text="Real numbers from real transformations. See how we've helped businesses achieve extraordinary results."
          as="p"
          className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        />
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="neumorphic rounded-3xl p-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInFromLeftVariants}
          >
            <img 
              src={impactVisual} 
              alt="Impact Visualization"
              className="w-full h-80 object-cover rounded-2xl"
            />
          </motion.div>
          
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="neumorphic rounded-2xl p-4 md:p-6 text-center hover:shadow-glow transition-smooth"
              >
                <div className="text-3xl md:text-4xl font-bold mb-2">
                  {metric.value}
                </div>
                <div className="text-sm md:text-base text-muted-foreground">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Impact;