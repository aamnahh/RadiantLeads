import { motion } from "framer-motion";
import { MessageSquare, MousePointerClick, CalendarCheck, CheckCircle2 } from "lucide-react";
import silkTexture from "@assets/generated_images/abstract_soft_flowing_beige_and_gold_silk_texture.png";
import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    icon: MousePointerClick,
    step: "Step 1",
    title: "We run targeted Facebook/Instagram ads",
    description: "We create simple ad creatives that attract high-paying clients (Botox, facials, fillers, laser treatments)."
  },
  {
    icon: MessageSquare,
    step: "Step 2",
    title: "Leads go into your CRM",
    description: "All leads automatically enter your dashboard inside our AI-powered CRM."
  },
  {
    icon: CalendarCheck,
    step: "Step 3",
    title: "AI auto-books appointments for you",
    description: "Our AI sends messages to every lead and books them directly into your calendar.",
    example: "Hi Sarah! We’re offering Botox specials. Can I book you in for a consultation?"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply"
        style={{ backgroundImage: `url(${silkTexture})`, backgroundSize: 'cover' }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">What We Do for Your MedSpa</h2>
          <p className="text-muted-foreground text-lg">
            A simple, transparent 3-step system designed to fill your calendar without adding work to your plate.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="group bg-background p-8 rounded-3xl border border-transparent hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col h-full"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 shrink-0">
                <step.icon className="w-6 h-6" />
              </div>
              
              <div className="text-sm font-bold text-primary mb-2 uppercase tracking-widest">{step.step}</div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {step.description}
              </p>

              {step.example && (
                <div className="mt-auto bg-secondary/50 p-4 rounded-2xl border border-border/50">
                  <div className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Example Message</div>
                  <div className="bg-white p-3 rounded-tr-2xl rounded-bl-2xl rounded-br-2xl shadow-sm text-sm text-foreground/80 italic relative">
                    <div className="absolute top-0 left-[-6px] w-0 h-0 border-t-[6px] border-t-white border-l-[6px] border-l-transparent"></div>
                    "{step.example}"
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
             <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 text-primary font-medium border border-primary/20">
                <CheckCircle2 className="w-5 h-5" />
                You only show up for clients. We handle everything else.
             </div>
        </div>
      </div>
    </section>
  );
}
