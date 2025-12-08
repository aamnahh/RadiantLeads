import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, Calendar, DollarSign, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function CaseStudy() {
  return (
    <section id="case-study" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Context */}
          <div className="order-2 lg:order-1">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wide mb-6">
                <CheckCircle2 className="w-3 h-3" />
                Proof of Concept
             </div>
             <h2 className="text-3xl md:text-5xl font-bold mb-6 font-serif">Example Case Study</h2>
             <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
               This is what normal results look like. We don't promise the moon; we promise consistent, profitable growth. Everyone starts with a foundational campaign like this.
             </p>
             
             <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Campaign</h4>
                    <p className="text-muted-foreground">Botox Lead Generation</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                   <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none">FB</Badge>
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Platform</h4>
                    <p className="text-muted-foreground">Facebook Ads</p>
                  </div>
                </div>

                 <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <DollarSign className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Budget & Timeline</h4>
                    <p className="text-muted-foreground">$300 over 30 Days</p>
                  </div>
                </div>
             </div>
          </div>

          {/* Right Side: Results Card */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="border-none shadow-2xl shadow-primary/10 bg-white overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-accent to-primary" />
                <CardHeader className="bg-secondary/30 pb-8 border-b border-border/50">
                   <div className="flex justify-between items-center">
                     <CardTitle className="font-serif text-2xl">Campaign Results</CardTitle>
                     <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Active</Badge>
                   </div>
                   <p className="text-sm text-muted-foreground">Nov 1 - Nov 30</p>
                </CardHeader>
                <CardContent className="p-8">
                   <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-1">
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                           <Users className="w-4 h-4" /> Leads Generated
                        </div>
                        <div className="text-3xl font-bold text-foreground">43</div>
                      </div>

                      <div className="space-y-1">
                         <div className="text-sm text-muted-foreground flex items-center gap-2">
                           <DollarSign className="w-4 h-4" /> Cost Per Lead
                        </div>
                        <div className="text-3xl font-bold text-foreground">$6.98</div>
                      </div>

                      <div className="space-y-1">
                         <div className="text-sm text-muted-foreground flex items-center gap-2">
                           <Calendar className="w-4 h-4" /> Appointments
                        </div>
                        <div className="text-3xl font-bold text-foreground">12</div>
                      </div>

                      <div className="space-y-1">
                         <div className="text-sm text-muted-foreground flex items-center gap-2">
                           <TrendingUp className="w-4 h-4" /> Revenue
                        </div>
                        <div className="text-3xl font-bold text-green-600">$2,800</div>
                      </div>
                   </div>

                   <div className="mt-8 pt-6 border-t border-border/50">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-medium text-muted-foreground">ROI</span>
                        <span className="font-bold text-foreground">9.3x Return on Ad Spend</span>
                      </div>
                      <div className="w-full bg-secondary h-2 rounded-full mt-2 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: "93%" }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="bg-primary h-full rounded-full" 
                        />
                      </div>
                   </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
