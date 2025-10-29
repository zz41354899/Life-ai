import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import SplitText from "@/components/SplitText";
import {
  fadeInVariants,
  containerVariants,
  itemVariants,
} from "@/utils/animations";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechVision Corp",
    content: "Life Ai transformed our data operations completely. The AI models they built have increased our efficiency by 80% and saved us millions in operational costs.",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "CTO, DataFlow Systems",
    content: "Working with Life Ai was a game-changer. Their team's expertise and innovative approach to AI implementation exceeded all our expectations.",
    rating: 5
  },
  {
    name: "Emily Rodriguez",
    role: "VP Operations, FutureScale",
    content: "The predictive analytics solutions from Life Ai have given us unprecedented insights into our market. Absolutely remarkable results.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <SplitText
          text="What Our Clients Say"
          as="h2"
          className="text-3xl md:text-5xl font-bold text-center mb-4"
          whileInView="visible"
          viewport={{ once: true }}
        />
        <SplitText
          text="Don't just take our word for it—hear from the businesses we've helped transform with AI."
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
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
            >
              <Card 
                className="neumorphic hover:shadow-glow transition-smooth border-0 rounded-2xl h-full"
              >
                <CardContent className="pt-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.05 * i }}
                      >
                        <Star className="w-5 h-5 fill-foreground text-foreground" />
                      </motion.div>
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;