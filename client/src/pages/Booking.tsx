import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import { createBooking } from "@/lib/api";
import { insertBookingSchema } from "@shared/schema";
import { useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CreditCard, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";

const formSchema = insertBookingSchema;

export default function Booking() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      clinicName: "",
      treatmentFocus: "",
      paymentMethod: "card",
    },
  });

  const bookingMutation = useMutation({
    mutationFn: createBooking,
    onSuccess: () => {
      toast({
        title: "Strategy Call Booked!",
        description: "We've sent a confirmation email with the Zoom link.",
      });
      setTimeout(() => setLocation("/"), 2000);
    },
    onError: (error: Error) => {
      toast({
        title: "Booking Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    bookingMutation.mutate(values);
  }

  return (
    <div className="min-h-screen bg-secondary/30 font-sans">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-32 pb-20">
        <Link href="/">
          <span className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors cursor-pointer">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </span>
        </Link>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left Column: Form */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">Secure Your Strategy Session</h1>
              <p className="text-muted-foreground">
                Complete the form below to book your exclusive growth consultation. 
                This $500 deposit is fully refundable if we decide we aren't a good fit.
              </p>
            </div>

            <Card className="border-none shadow-xl shadow-primary/5">
              <CardContent className="p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    
                    {/* Personal Details Section */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">1</span>
                        Clinic Details
                      </h3>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Dr. Jane Doe" {...field} className="bg-background" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="clinicName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Clinic Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Lumière Aesthetics" {...field} className="bg-background" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address</FormLabel>
                              <FormControl>
                                <Input placeholder="jane@example.com" {...field} className="bg-background" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input placeholder="+1 (555) 000-0000" {...field} className="bg-background" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="treatmentFocus"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Primary Treatment Focus</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-background">
                                  <SelectValue placeholder="Select a treatment type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="injectables">Injectables (Botox/Fillers)</SelectItem>
                                <SelectItem value="laser">Laser Treatments</SelectItem>
                                <SelectItem value="body">Body Contouring</SelectItem>
                                <SelectItem value="facial">Medical Facials</SelectItem>
                                <SelectItem value="surgery">Plastic Surgery</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="h-px bg-border" />

                    {/* Payment Section */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">2</span>
                        Payment Method
                      </h3>

                      <FormField
                        control={form.control}
                        name="paymentMethod"
                        render={({ field }) => (
                          <FormItem className="space-y-3">
                            <FormControl>
                              <RadioGroup
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                className="grid grid-cols-2 gap-4"
                              >
                                <FormItem>
                                  <FormControl>
                                    <RadioGroupItem value="card" className="peer sr-only" />
                                  </FormControl>
                                  <Label className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all">
                                    <CreditCard className="mb-3 h-6 w-6" />
                                    Credit Card
                                  </Label>
                                </FormItem>
                                <FormItem>
                                  <FormControl>
                                    <RadioGroupItem value="paypal" className="peer sr-only" />
                                  </FormControl>
                                  <Label className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all">
                                    <svg className="mb-3 h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M7.076 21.337l.756-4.728h-2.115a3.953 3.953 0 0 1-3.954-3.954c0-2.181 1.773-3.954 3.954-3.954h2.115l.756-4.728h-2.115a8.682 8.682 0 0 1-8.682-8.682C-2.209 1.48.271 0 3.292 0h12.183c2.42 0 4.418 1.933 4.418 4.352 0 1.905-1.233 3.524-2.923 4.116l1.206 1.482c.42.516.275 1.284-.306 1.623l-3.328 1.942a1.053 1.053 0 0 1-1.408-.344l-1.353-2.227c-.208-.342-.146-.788.146-1.064l2.126-2.003c.524-.494.174-1.377-.545-1.377H5.716a3.953 3.953 0 0 0-3.954 3.954c0 2.181 1.773 3.954 3.954 3.954h2.115l-.755 4.728zM14.482 6.643a2.632 2.632 0 0 1-2.632 2.632h-4.385l.42-2.632h3.965a2.632 2.632 0 0 1 2.632-2.632z"/></svg>
                                    PayPal
                                  </Label>
                                </FormItem>
                              </RadioGroup>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      {form.watch("paymentMethod") === "card" && (
                        <div className="grid gap-4 mt-4 p-4 bg-muted/30 rounded-lg border border-border/50">
                          <div className="grid gap-2">
                            <FormLabel>Card number</FormLabel>
                            <Input placeholder="0000 0000 0000 0000" className="bg-background" />
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="grid gap-2">
                              <FormLabel>Expires</FormLabel>
                              <Input placeholder="MM/YY" className="bg-background" />
                            </div>
                            <div className="grid gap-2">
                              <FormLabel>CVC</FormLabel>
                              <Input placeholder="123" className="bg-background" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <Button 
                      type="submit" 
                      size="xl" 
                      className="w-full text-lg h-14 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Processing..." : "Complete Booking - $500 Deposit"}
                    </Button>
                    
                    <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1">
                      <Lock className="w-3 h-3" />
                      Payments are secure and encrypted.
                    </p>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <Card className="bg-foreground text-background border-none overflow-hidden">
                <div className="h-2 bg-primary w-full" />
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Order Summary</CardTitle>
                  <CardDescription className="text-white/60">RadiantLeads Strategy Session</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex justify-between items-start text-sm">
                    <span className="text-white/80">Strategy Consultation</span>
                    <span className="font-medium">$500.00</span>
                  </div>
                  <div className="flex justify-between items-start text-sm">
                    <span className="text-white/80">Territory Exclusivity Check</span>
                    <span className="font-medium text-primary">FREE</span>
                  </div>
                  <div className="flex justify-between items-start text-sm">
                    <span className="text-white/80">Growth Roadmap PDF</span>
                    <span className="font-medium text-primary">FREE</span>
                  </div>
                  
                  <div className="border-t border-white/10 pt-4 flex justify-between items-center">
                    <span className="font-bold text-lg">Total Due</span>
                    <span className="font-bold text-2xl font-serif text-primary">$500.00</span>
                  </div>

                  <div className="bg-white/5 rounded-lg p-4 text-xs text-white/60 leading-relaxed">
                    <span className="font-bold text-white block mb-1">100% Refundable</span>
                    If we determine that your clinic isn't the right fit for our growth engine during the call, your deposit will be refunded immediately.
                  </div>
                </CardContent>
              </Card>

              <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-border/50 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                   <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div className="text-sm">
                  <div className="font-bold text-foreground">Satisfaction Guaranteed</div>
                  <div className="text-muted-foreground text-xs">Rated 4.9/5 by 50+ Clinics</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
