import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, LineChart, Shield, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import SplitText from "@/components/SplitText";
import {
  fadeInVariants,
  containerVariants,
  itemVariants,
  hoverScaleVariants,
} from "@/utils/animations";

const services = [
  {
    icon: Bot,
    title: "Custom AI Development",
    description: "Tailored AI solutions built specifically for your unique business challenges and opportunities."
  },
  {
    icon: LineChart,
    title: "Data Analytics & Insights",
    description: "Transform your data into strategic insights with advanced analytics and visualization tools."
  },
  {
    icon: Shield,
    title: "AI Security & Compliance",
    description: "Ensure your AI systems are secure, ethical, and compliant with industry regulations."
  },
  {
    icon: Workflow,
    title: "Process Automation",
    description: "Streamline operations with intelligent automation that learns and adapts to your workflows."
  }
];

const Services = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <SplitText
          text="Our AI Services"
          as="h2"
          className="text-3xl md:text-5xl font-bold text-center mb-4"
          whileInView="visible"
          viewport={{ once: true }}
        />
        <SplitText
          text="Comprehensive AI solutions designed to address every aspect of your digital transformation journey."
          as="p"
          className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        />
        
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover="hover"
              initial="initial"
            >
              <Card 
                className="neumorphic hover:shadow-glow transition-smooth border-0 rounded-2xl text-center h-full"
              >
                <CardHeader>
                  <motion.div
                    className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-4 neumorphic-inset"
                    variants={hoverScaleVariants}
                  >
                    <service.icon className="w-8 h-8 text-foreground" />
                  </motion.div>
                  <SplitText
                    text={service.title}
                    as="div"
                    className="text-lg font-semibold"
                    whileInView="visible"
                    viewport={{ once: true }}
                  />
                </CardHeader>
                <CardContent>
                  <SplitText
                    text={service.description}
                    as="p"
                    className="text-muted-foreground text-sm leading-relaxed"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 }}
                  />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div
          className="text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInVariants}
          transition={{ delay: 0.2 }}
        >
          <Button 
            size="lg" 
            variant="outline"
            className="neumorphic hover:shadow-glow transition-smooth rounded-2xl px-8"
          >
            Explore All Services
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;