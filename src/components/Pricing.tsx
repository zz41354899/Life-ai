import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import SplitText from "@/components/SplitText";
import {
  fadeInVariants,
  containerVariants,
  itemVariants,
  scaleInVariants,
} from "@/utils/animations";

const plans = [
  {
    name: "Basic",
    price: "$2,999",
    period: "/month",
    description: "Perfect for startups and small businesses",
    features: [
      "AI consultation & strategy",
      "Basic model development",
      "Data analytics dashboard",
      "Email support",
      "Monthly performance reports"
    ]
  },
  {
    name: "Pro",
    price: "$7,999",
    period: "/month",
    description: "Ideal for growing companies",
    features: [
      "Everything in Basic",
      "Custom AI model development",
      "Advanced analytics & insights",
      "Priority support",
      "Weekly optimization reviews",
      "API integrations",
      "Team training sessions"
    ],
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large-scale operations",
    features: [
      "Everything in Pro",
      "Dedicated AI team",
      "Enterprise-grade security",
      "24/7 premium support",
      "Custom integrations",
      "On-premise deployment",
      "SLA guarantee",
      "Unlimited scaling"
    ]
  }
];

const Pricing = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <SplitText
          text="Pricing Plans"
          as="h2"
          className="text-3xl md:text-5xl font-bold text-center mb-4"
          whileInView="visible"
          viewport={{ once: true }}
        />
        <SplitText
          text="Choose the perfect plan for your AI transformation journey. All plans include our core AI capabilities."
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
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
            >
              <Card 
                className={`neumorphic hover:shadow-glow transition-smooth border-0 rounded-2xl relative h-full ${
                  plan.popular ? 'ring-2 ring-primary' : ''
                }`}
              >
                {plan.popular && (
                  <motion.div
                    className="absolute top-6 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    Most Popular
                  </motion.div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl mb-2">{plan.name}</CardTitle>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * i }}
                      >
                        <Check className="w-5 h-5 text-foreground flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full rounded-xl ${
                      plan.popular ? 'neumorphic' : ''
                    }`}
                    variant={plan.popular ? 'default' : 'outline'}
                  >
                    {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;