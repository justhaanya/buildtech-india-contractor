import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, MapPin, MessageCircle, Clock, Send, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, hoverLift } from "@/lib/motion-presets";

const contactSchema = z.object({
  fullname: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid phone number").max(15),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  service: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

const serviceOptions = [
  "New Construction",
  "Renovation & Repair",
  "Tiling & Flooring",
  "Painting & Finishing",
  "Waterproofing",
  "Plumbing & Sanitary",
  "Electrical & Wiring",
  "False Ceiling & Woodwork",
  "Other",
];

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

export default function Contact() {
  const { toast } = useToast();
  const header = useScrollReveal();
  const formSection = useScrollReveal();
  const infoSection = useScrollReveal();
  const mapSection = useScrollReveal();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullname: "",
      phone: "",
      email: "",
      service: "",
      message: "",
    },
  });

  async function onSubmit(data: ContactForm) {
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/mojbjqrd", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          fullname: data.fullname,
          phone: data.phone,
          email: data.email || "",
          service: data.service || "",
          message: data.message,
        }),
      });

      if (!response.ok) {
        throw new Error("Please try again or call us directly.");
      }

      toast({
        title: "Thank you!",
        description: "Your inquiry has been sent successfully. We'll contact you shortly.",
      });
      form.reset();
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: error instanceof Error ? error.message : "Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      <motion.section
        className="py-16 md:py-24 text-white relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, hsl(20, 14%, 14%) 0%, hsl(12, 60%, 28%) 100%)" }}
        data-testid="section-contact-header"
        data-full-width
        variants={fadeInUp}
        initial="hidden"
        animate={header.visible ? "visible" : "hidden"}
      >
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div ref={header.ref} className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <div className="inline-block bg-primary/20 text-white px-4 py-1 rounded-lg text-sm font-bold uppercase tracking-widest mb-4 border border-primary/30">Contact Us</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto mb-10">
            Ready to start your project? Call us, WhatsApp us, or fill in the form below. We'll respond quickly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="tel:9833717707"
              className="flex w-full sm:w-auto items-center justify-center gap-3 bg-white text-primary font-bold px-5 md:px-8 py-4 rounded-lg text-base md:text-lg hover:bg-white/90 transition-all shadow-lg"
              data-testid="button-call-primary"
              {...hoverLift}
            >
              <Phone className="h-5 w-5" />
              Call: 98337 17707
            </motion.a>
            <motion.a
              href="tel:8652311123"
              className="flex w-full sm:w-auto items-center justify-center gap-3 bg-white/10 text-white font-bold px-5 md:px-8 py-4 rounded-lg text-base md:text-lg hover:bg-white/20 transition-all border border-white/20"
              data-testid="button-call-secondary"
              {...hoverLift}
            >
              <Phone className="h-5 w-5" />
              86523 11123
            </motion.a>
            <motion.a
              href="https://wa.me/919833717707"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full sm:w-auto items-center justify-center gap-3 bg-green-500 text-white font-bold px-5 md:px-8 py-4 rounded-lg text-base md:text-lg hover:bg-green-600 transition-all shadow-lg"
              data-testid="button-whatsapp-contact"
              {...hoverLift}
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp Us
            </motion.a>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-16 md:py-24 bg-background"
        data-testid="section-contact-main"
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <motion.div
              ref={formSection.ref}
              className="lg:col-span-3"
              variants={fadeInUp}
              initial="hidden"
              animate={formSection.visible ? "visible" : "hidden"}
              custom={0.1}
            >
              <div className="card-soft p-6 md:p-10 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-primary/10 rounded-full p-2">
                    <Send className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">Send Us a Message</h2>
                </div>
                <p className="text-muted-foreground mb-8 ml-12">Fill in the form and we'll get back to you within 24 hours.</p>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" data-testid="form-contact">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="fullname"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold">Full Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Your full name" className="h-12" {...field} data-testid="input-name" />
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
                            <FormLabel className="font-semibold">Phone Number *</FormLabel>
                            <FormControl>
                              <Input placeholder="98XXXXXXXX" className="h-12" {...field} data-testid="input-phone" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold">Email (optional)</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your@email.com" className="h-12" {...field} data-testid="input-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="service"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold">Service (optional)</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12" data-testid="select-service">
                                  <SelectValue placeholder="Select a service" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {serviceOptions.map((opt) => (
                                  <SelectItem key={opt} value={opt} data-testid={`option-service-${opt.toLowerCase().replace(/[&\s]+/g, '-')}`}>
                                    {opt}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-semibold">Your Message *</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us about your project — size, location, what work you need done..."
                              rows={5}
                              {...field}
                              data-testid="textarea-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full font-bold text-lg py-6 rounded-lg group"
                      disabled={isSubmitting}
                      data-testid="button-submit-contact"
                    >
                      {isSubmitting ? "Sending..." : (
                        <>
                          Send Message
                          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </div>
            </motion.div>

            <motion.div
              ref={infoSection.ref}
              className="lg:col-span-2 space-y-4"
              variants={fadeInUp}
              initial="hidden"
              animate={infoSection.visible ? "visible" : "hidden"}
              custom={0.18}
            >
              <div className="flex items-start gap-4 card-soft p-5 hover:border-primary/30 hover:shadow-sm transition-all" data-testid="info-address">
                <div className="bg-primary/10 rounded-full p-3 shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-foreground mb-1">Our Office</div>
                  <div className="text-muted-foreground text-sm leading-relaxed">
                    Shop No.5, Panchganga Road,<br />
                    Thane (W), Maharashtra<br />
                    Mumbai - 400601
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 card-soft p-5 hover:border-primary/30 hover:shadow-sm transition-all" data-testid="info-phone">
                <div className="bg-primary/10 rounded-full p-3 shrink-0">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-foreground mb-1">Call Us</div>
                  <a href="tel:9833717707" className="block text-primary font-semibold hover:underline">+91 98337 17707</a>
                  <a href="tel:8652311123" className="block text-muted-foreground text-sm hover:text-primary transition-colors">+91 86523 11123</a>
                </div>
              </div>

              <div className="flex items-start gap-4 card-soft p-5 hover:border-green-300 hover:shadow-sm transition-all" data-testid="info-whatsapp">
                <div className="bg-green-50 rounded-full p-3 shrink-0">
                  <MessageCircle className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <div className="font-bold text-foreground mb-1">WhatsApp</div>
                  <a
                    href="https://wa.me/919833717707"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 font-semibold hover:underline text-sm"
                  >
                    Chat on WhatsApp: +91 98337 17707
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 card-soft p-5 hover:border-primary/30 hover:shadow-sm transition-all" data-testid="info-hours">
                <div className="bg-primary/10 rounded-full p-3 shrink-0">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-foreground mb-1">Working Hours</div>
                  <div className="text-muted-foreground text-sm">
                    <div>Mon – Sat: 8:00 AM – 8:00 PM</div>
                    <div>Sunday: 9:00 AM – 5:00 PM</div>
                  </div>
                </div>
              </div>

              <motion.div
                ref={mapSection.ref}
                className="rounded-lg overflow-hidden border border-border"
                variants={fadeInUp}
                initial="hidden"
                animate={mapSection.visible ? "visible" : "hidden"}
                custom={0.28}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.5!2d72.9637!3d19.2183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b90c5f000001%3A0x1234567890abcdef!2sPanchganga%20Road%2C%20Thane%20West%2C%20Thane%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="BUILDTECH INDIA CONTRACTOR location"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

