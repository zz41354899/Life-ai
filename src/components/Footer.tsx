import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import SplitText from "@/components/SplitText";
import {
  fadeInVariants,
  containerVariants,
  itemVariants,
} from "@/utils/animations";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleGoToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="py-16 px-4 border-t border-border/50 bg-secondary/20">
      <div className="container mx-auto max-w-6xl">
        {/* Top Section: Brand + Links */}
        <motion.div
          className="grid md:grid-cols-5 gap-12 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {/* Brand Section */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-1"
          >
            <SplitText
              text="Life AI"
              as="h3"
              className="text-2xl font-bold mb-2"
              whileInView="visible"
              viewport={{ once: true }}
            />
            <SplitText
              text="Separating signal from noise, turning data into intelligence."
              as="p"
              className="text-sm text-muted-foreground leading-relaxed"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
            />
          </motion.div>

          {/* Links Sections */}
          {[
            {
              title: "Product",
              links: ["Features", "Pricing", "Case Studies", "Documentation"]
            },
            {
              title: "Company",
              links: ["About Us", "Careers", "Blog", "Press"]
            },
            {
              title: "Resources",
              links: ["Help Center", "Community", "Guides", "API Reference"]
            },
            {
              title: "Legal",
              links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"]
            }
          ].map((section, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
            >
              <SplitText
                text={section.title}
                as="h4"
                className="font-semibold mb-4 text-sm"
                whileInView="visible"
                viewport={{ once: true }}
              />
              <ul className="space-y-2">
                {section.links.map((link, i) => (
                  <motion.li
                    key={i}
                    whileHover={{ x: 4 }}
                  >
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-border/50 mb-8" />

        {/* Bottom Section: Copyright + Go to Top */}
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInVariants}
          transition={{ delay: 0.2 }}
        >
          <p className="text-sm text-muted-foreground">
            © {currentYear} Life AI. All rights reserved.
          </p>
          
          <motion.button
            onClick={handleGoToTop}
            className="mt-6 md:mt-0 flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-sm font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;