import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { useGetHeroContent } from "../hooks/useQueries";

const DEFAULT_HERO = {
  churchName: "Assumption Church Kashipur",
  subtitle: "Welcome Home To",
  welcomeText:
    "A place of faith, community, and love — where everyone belongs.",
  primaryButton: "Join Us this Sunday",
  secondaryButton: "Watch Sermons",
};

export default function Hero() {
  const { data: hero } = useGetHeroContent();
  const h = hero ?? DEFAULT_HERO;

  return (
    <section
      id="worship"
      className="relative min-h-[85vh] flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url('/assets/generated/church-hero.dim_1600x900.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/80" />
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.3em] uppercase text-white/80 font-medium mb-4"
        >
          {h.subtitle}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase text-white tracking-wider leading-tight mb-6"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
        >
          {h.churchName}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/85 text-base md:text-lg mb-10"
        >
          {h.welcomeText}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            size="lg"
            className="bg-gold hover:bg-gold/90 text-white font-semibold tracking-wide px-8"
            data-ocid="hero.primary_button"
          >
            {h.primaryButton}
          </Button>
          <Button
            size="lg"
            className="bg-charcoal hover:bg-charcoal/90 text-white font-semibold tracking-wide px-8 border border-white/20"
            data-ocid="hero.secondary_button"
          >
            {h.secondaryButton}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
