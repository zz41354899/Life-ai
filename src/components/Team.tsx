import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Twitter, Github } from "lucide-react";
import { motion } from "framer-motion";
import SplitText from "@/components/SplitText";
import {
  fadeInVariants,
  containerVariants,
  itemVariants,
  hoverScaleVariants,
} from "@/utils/animations";

const team = [
  {
    name: "Dr. Alex Morgan",
    role: "Chief AI Officer",
    bio: "PhD in Machine Learning with 15+ years leading AI initiatives at Fortune 500 companies."
  },
  {
    name: "Jordan Kim",
    role: "Lead Data Scientist",
    bio: "Expert in neural networks and deep learning, previously at leading tech research labs."
  },
  {
    name: "Sam Rivera",
    role: "AI Solutions Architect",
    bio: "Specialized in enterprise AI integration with a track record of successful deployments."
  }
];

const Team = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <SplitText
          text="Meet Our Team"
          as="h2"
          className="text-3xl md:text-5xl font-bold text-center mb-4"
          whileInView="visible"
          viewport={{ once: true }}
        />
        <SplitText
          text="World-class AI experts dedicated to transforming your business with cutting-edge technology."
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
          {team.map((member, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
            >
              <Card 
                className="neumorphic hover:shadow-glow transition-smooth border-0 rounded-2xl text-center h-full"
              >
                <CardContent className="pt-8">
                  <motion.div
                    className="w-24 h-24 rounded-full bg-secondary mx-auto mb-6 neumorphic-inset"
                    variants={hoverScaleVariants}
                    initial="initial"
                    whileHover="hover"
                  />
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {member.bio}
                  </p>
                  <div className="flex justify-center gap-4">
                    <motion.button
                      className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center hover:shadow-soft transition-smooth"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Linkedin className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center hover:shadow-soft transition-smooth"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Twitter className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center hover:shadow-soft transition-smooth"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github className="w-5 h-5" />
                    </motion.button>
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

export default Team;