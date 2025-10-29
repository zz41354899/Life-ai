import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import SplitText from "@/components/SplitText";
import {
  fadeInVariants,
  containerVariants,
  itemVariants,
} from "@/utils/animations";

const faqs = [
  {
    question: "What industries do you serve?",
    answer: "We work with businesses across all industries including healthcare, finance, retail, manufacturing, and technology. Our AI solutions are customized to meet the unique challenges of each sector."
  },
  {
    question: "How long does implementation take?",
    answer: "Implementation timelines vary based on project complexity. Typical projects range from 4-12 weeks for initial deployment, with ongoing optimization and scaling as needed."
  },
  {
    question: "Do you provide ongoing support?",
    answer: "Yes, all our plans include ongoing support and maintenance. We provide regular updates, performance monitoring, and continuous optimization to ensure your AI systems deliver maximum value."
  },
  {
    question: "What makes your AI solutions different?",
    answer: "Our solutions are built on proven methodologies, customized for your specific needs, and backed by a team of expert AI engineers. We focus on measurable outcomes and long-term success."
  },
  {
    question: "How do you ensure data security?",
    answer: "We implement enterprise-grade security measures including encryption, access controls, and compliance with industry standards like GDPR and HIPAA. Your data security is our top priority."
  },
  {
    question: "Can you integrate with existing systems?",
    answer: "Absolutely. Our AI solutions are designed to seamlessly integrate with your existing infrastructure, whether it's cloud-based, on-premise, or hybrid systems."
  }
];

const FAQ = () => {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <SplitText
          text="Frequently Asked Questions"
          as="h2"
          className="text-3xl md:text-5xl font-bold text-center mb-4"
          whileInView="visible"
          viewport={{ once: true }}
        />
        <SplitText
          text="Find answers to common questions about our AI solutions and services."
          as="p"
          className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        />
        
        <motion.div
          className="neumorphic rounded-3xl p-6 md:p-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
              >
                <AccordionItem value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-semibold hover:no-underline text-sm md:text-base py-3 md:py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base pb-3 md:pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;