import { motion } from "framer-motion";
import { splitTextVariants, splitTextContainerVariants } from "@/utils/animations";

interface SplitTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
  initial?: "hidden" | boolean;
  whileInView?: "visible" | boolean;
  viewport?: { once: boolean };
  transition?: { delay?: number };
}

export const SplitText = ({
  text,
  className = "",
  as = "div",
  initial = "hidden",
  whileInView = "visible",
  viewport = { once: true },
  transition = {},
}: SplitTextProps) => {
  const Component = motion[as as keyof typeof motion] as any;
  
  // 將文本分割成行
  const lines = text.split("\n");

  return (
    <Component
      className={className}
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      variants={splitTextContainerVariants}
    >
      {lines.map((line, lineIndex) => (
        <motion.div
          key={lineIndex}
          variants={splitTextVariants}
          transition={{
            duration: 0.3,
            ease: "easeOut",
            ...transition,
          }}
          style={{ display: "block" }}
        >
          {line}
        </motion.div>
      ))}
    </Component>
  );
};

export default SplitText;
