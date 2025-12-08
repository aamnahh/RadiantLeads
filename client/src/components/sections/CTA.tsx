import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="py-24 md:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary to-primary/80" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-serif">
          Ready to Scale Your Practice?
        </h2>
        <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
          We only work with one clinic per territory to ensure exclusivity. Check if your area is still available.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="xl" 
            variant="secondary"
            className="rounded-full px-10 h-16 text-lg font-semibold text-primary hover:bg-white hover:text-primary shadow-2xl"
          >
            Claim Your Territory Now
          </Button>
        </div>
        
        <p className="mt-8 text-sm text-primary-foreground/60">
          No lock-in contracts. 100% money-back guarantee if we don't hit KPIs.
        </p>
      </div>
    </section>
  );
}
