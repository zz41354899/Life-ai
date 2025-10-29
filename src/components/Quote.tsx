import { motion } from "framer-motion";
import SplitText from "@/components/SplitText";
import { fadeInVariants } from "@/utils/animations";

const Quote = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.blockquote
          className="text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInVariants}
        >
          <SplitText
            text="The future belongs to those who can separate signal from noise,nturning data into intelligence and intelligence into impact."
            as="p"
            className="text-2xl md:text-4xl font-light italic text-foreground/80 leading-relaxed"
            whileInView="visible"
            viewport={{ once: true }}
          />
          <motion.footer
            className="mt-8 text-muted-foreground font-medium"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            — Life Ai Philosophy
          </motion.footer>
        </motion.blockquote>
      </div>
    </section>
  );
};

export default Quote;