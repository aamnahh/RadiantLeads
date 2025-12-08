import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Dr. Sarah Chen",
    role: "Founder, Lumière Aesthetics",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop",
    quote: "We were skeptical about AI, but RadiantLeads filled our books in 3 weeks. The quality of patients is unmatched—these aren't tire kickers, they are ready to invest.",
    result: "34 New Patients in Month 1"
  },
  {
    name: "James Wilson",
    role: "Director, The Skin Clinic",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop",
    quote: "Finally, an agency that understands the luxury aesthetic market. Their branding is impeccable and the automated booking system saves my front desk hours every day.",
    result: "$52k Revenue Added"
  },
  {
    name: "Elena Rodriguez",
    role: "Owner, Bella MedSpa",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=2070&auto=format&fit=crop",
    quote: "The exclusivity clause is real. I love knowing that my competitors can't use the same system. RadiantLeads has become our unfair advantage.",
    result: "4.8x ROI"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Trusted by the World's Best</h2>
          <p className="text-muted-foreground text-lg">
            Join an elite network of MedSpa owners who have automated their growth.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-secondary/20 border-transparent hover:border-primary/20 transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                
                <Quote className="w-10 h-10 text-primary/20 mb-4" />
                
                <p className="text-lg italic mb-8 text-foreground/90">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border-2 border-primary/20">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Result</span>
                  <span className="text-sm font-bold text-primary">{testimonial.result}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Results Section Integration */}
        <div id="results" className="mt-32 p-8 md:p-12 rounded-[2rem] bg-foreground text-background overflow-hidden relative">
           <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
           
           <div className="grid md:grid-cols-3 gap-8 md:divide-x md:divide-white/10 relative z-10">
             <div className="text-center p-4">
               <div className="text-4xl md:text-6xl font-serif font-bold text-primary mb-2">$12M+</div>
               <div className="text-white/60 font-medium">Client Revenue Generated</div>
             </div>
             <div className="text-center p-4">
               <div className="text-4xl md:text-6xl font-serif font-bold text-primary mb-2">45k+</div>
               <div className="text-white/60 font-medium">Qualified Appointments</div>
             </div>
             <div className="text-center p-4">
               <div className="text-4xl md:text-6xl font-serif font-bold text-primary mb-2">94%</div>
               <div className="text-white/60 font-medium">Client Retention Rate</div>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
}
