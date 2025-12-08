import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import heroImage from "@assets/generated_images/luxurious_bright_modern_medical_spa_interior_with_white_marble_and_gold_accents.png";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-background">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-accent/30 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Accepting New Partners for Q1 2025
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 text-foreground">
              Attract High-Value <br />
              <span className="text-primary italic">Patients</span> on Autopilot.
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Stop chasing leads. We use AI to fill your MedSpa calendar with pre-qualified, deposit-ready patients—guaranteed.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link href="/booking">
                <Button size="xl" className="rounded-full px-8 text-lg h-14 shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300">
                  Book Your Strategy Call
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <a href="#case-study">
                <Button variant="outline" size="xl" className="rounded-full px-8 text-lg h-14 border-primary/20 hover:bg-secondary/50">
                  View Case Studies
                </Button>
              </a>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium text-muted-foreground mb-2">Trusted by elite clinics in:</p>
              <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-foreground/80">
                {["Beverly Hills", "London", "Sydney", "Toronto", "Dubai"].map((city) => (
                  <div key={city} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    {city}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl ring-1 ring-border/50 aspect-[4/5] md:aspect-square lg:aspect-[4/5]">
              <img
                src={heroImage}
                alt="Luxury MedSpa Interior"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/95 backdrop-blur-md rounded-2xl shadow-lg border border-white/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-muted-foreground">Monthly Revenue Added</span>
                  <span className="text-green-600 text-xs font-bold bg-green-100 px-2 py-1 rounded-full">+127%</span>
                </div>
                <div className="text-3xl font-serif font-bold text-foreground">$42,500</div>
                <div className="w-full bg-secondary h-1.5 rounded-full mt-3 overflow-hidden">
                  <div className="bg-primary h-full w-[85%] rounded-full" />
                </div>
              </div>
            </div>
            
            {/* Decorative background circle */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-primary/10 rounded-full" />
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-primary/5 rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
