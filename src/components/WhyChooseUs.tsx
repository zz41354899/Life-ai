import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, TrendingUp, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import SplitText from "@/components/SplitText";
import {
  fadeInVariants,
  containerVariants,
  itemVariants,
} from "@/utils/animations";

const reasons = [
  {
    icon: Brain,
    title: "Expert AI Engineers",
    description: "Our team of seasoned AI specialists brings decades of combined experience in machine learning, data science, and artificial intelligence."
  },
  {
    icon: TrendingUp,
    title: "Proven Systems",
    description: "Battle-tested methodologies and frameworks that have delivered measurable results for businesses across industries."
  },
  {
    icon: Rocket,
    title: "Future-Driven Vision",
    description: "We don't just solve today's problems—we anticipate tomorrow's challenges and build solutions that scale with your ambitions."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <SplitText
          text="Why Choose Us"
          as="h2"
          className="text-3xl md:text-5xl font-bold text-center mb-4"
          whileInView="visible"
          viewport={{ once: true }}
        />
        <SplitText
          text="We combine expertise, proven methodologies, and forward-thinking innovation to deliver AI solutions that transform businesses."
          as="p"
          className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        />
        
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
            >
              <Card 
                className="neumorphic hover:shadow-glow transition-smooth border-0 rounded-2xl h-full"
              >
                <CardHeader>
                  <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-4 neumorphic-inset">
                    <reason.icon className="w-8 h-8 text-foreground" />
                  </div>
                  <CardTitle className="text-xl">{reason.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {reason.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;