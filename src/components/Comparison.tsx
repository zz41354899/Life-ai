import { Check, X } from "lucide-react";
import { motion } from "framer-motion";
import SplitText from "@/components/SplitText";
import {
  fadeInVariants,
  containerVariants,
  itemVariants,
} from "@/utils/animations";

const comparisons = [
  { feature: "Custom AI Development", orb: true, others: false },
  { feature: "Dedicated Support Team", orb: true, others: false },
  { feature: "Continuous Optimization", orb: true, others: true },
  { feature: "Data Security & Compliance", orb: true, others: true },
  { feature: "Predictive Analytics", orb: true, others: true },
  { feature: "Real-time Monitoring", orb: true, others: false },
  { feature: "Scalable Architecture", orb: true, others: true },
  { feature: "AI Model Training", orb: true, others: false }
];

const Comparison = () => {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <SplitText
          text="Why Life Ai Stands Out"
          as="h2"
          className="text-3xl md:text-5xl font-bold text-center mb-4"
          whileInView="visible"
          viewport={{ once: true }}
        />
        <SplitText
          text="See how our comprehensive AI solutions compare to traditional providers."
          as="p"
          className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        />
        
        {/* Table View - All Devices */}
        <motion.div
          className="neumorphic rounded-3xl p-4 md:p-8 overflow-x-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 md:py-4 px-2 md:px-4 font-bold text-xs md:text-sm">Feature</th>
                <th className="text-center py-3 md:py-4 px-2 md:px-4 font-bold text-xs md:text-sm">Life Ai</th>
                <th className="text-center py-3 md:py-4 px-2 md:px-4 font-bold text-xs md:text-sm text-muted-foreground">Others</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((item, index) => (
                <motion.tr
                  key={index}
                  variants={itemVariants}
                  className="border-b border-border/50 last:border-0 hover:bg-secondary/30 transition-colors"
                >
                  <td className="py-3 md:py-4 px-2 md:px-4 text-muted-foreground text-xs md:text-sm">{item.feature}</td>
                  <td className="text-center py-3 md:py-4 px-2 md:px-4">
                    {item.orb ? (
                      <Check className="w-4 h-4 md:w-5 md:h-5 text-foreground mx-auto" />
                    ) : (
                      <X className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground mx-auto" />
                    )}
                  </td>
                  <td className="text-center py-3 md:py-4 px-2 md:px-4">
                    {item.others ? (
                      <Check className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground mx-auto" />
                    ) : (
                      <X className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground mx-auto" />
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
};

export default Comparison;