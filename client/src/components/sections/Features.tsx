import { motion } from "framer-motion";
import { Sparkles, Target, Users, BarChart3 } from "lucide-react";
import silkTexture from "@assets/generated_images/abstract_soft_flowing_beige_and_gold_silk_texture.png";

const features = [
  {
    icon: Target,
    title: "Precision Targeting",
    description: "Our AI identifies high-net-worth individuals actively searching for aesthetic treatments in your specific catchment area."
  },
  {
    icon: Sparkles,
    title: "AI Booking Concierge",
    description: "Leads are contacted instantly by our AI agents. We qualify, nurture, and book appointments directly into your calendar 24/7."
  },
  {
    icon: Users,
    title: "Show-Up Guarantee",
    description: "We collect deposits upfront. Our automated reminder system reduces no-shows to near zero, protecting your valuable time."
  },
  {
    icon: BarChart3,
    title: "Revenue-First Reporting",
    description: "Forget vanity metrics like 'clicks'. We track revenue generated, cost per acquisition, and pure ROI in real-time."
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
          <h2 className="text-3xl md:text-5xl font-bold mb-6">The <span className="text-primary italic">Radiant</span> Methodology</h2>
          <p className="text-muted-foreground text-lg">
            Traditional agencies bring you leads. We bring you patients. Our proprietary 4-step system is designed exclusively for the aesthetic medicine industry.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="group bg-background p-8 rounded-3xl border border-transparent hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
