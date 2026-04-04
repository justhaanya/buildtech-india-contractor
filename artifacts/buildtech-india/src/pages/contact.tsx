import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, MapPin, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useSubmitContact } from "@workspace/api-client-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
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

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service: "",
      message: "",
    },
  });

  const submitContact = useSubmitContact({
    mutation: {
      onSuccess: () => {
        toast({
          title: "Thank you!",
          description: "We'll contact you soon. Our team will reach out within 24 hours.",
        });
        form.reset();
      },
      onError: () => {
        toast({
          title: "Something went wrong",
          description: "Please try again or call us directly.",
          variant: "destructive",
        });
      },
    },
  });

  function onSubmit(data: ContactForm) {
    submitContact.mutate({
      data: {
        name: data.name,
        phone: data.phone,
        email: data.email || undefined,
        service: data.service || undefined,
        message: data.message,
      },
    });
  }

  return (
    <div>
      {/* Header */}
      <section
        className="py-16 md:py-24 text-white"
        style={{ background: "linear-gradient(135deg, hsl(20, 14%, 14%) 0%, hsl(12, 60%, 28%) 100%)" }}
        data-testid="section-contact-header"
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <div className="inline-block bg-primary/20 text-white px-4 py-1 rounded-sm text-sm font-bold uppercase tracking-widest mb-4 border border-primary/30">Contact Us</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Ready to start your project? Call us, WhatsApp us, or fill in the form below. We'll respond quickly.
          </p>
        </div>
      </section>

      {/* Quick Contact Buttons */}
      <section className="bg-primary py-6" data-testid="section-quick-contact">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="tel:9833717707"
              className="flex items-center gap-3 bg-white text-primary font-bold px-8 py-4 rounded-sm text-lg hover:bg-white/90 transition-colors shadow-md"
              data-testid="button-call-primary"
            >
              <Phone className="h-6 w-6" />
              Call: 98337 17707
            </a>
            <a
              href="tel:8652311123"
              className="flex items-center gap-3 bg-white/20 text-white font-bold px-8 py-4 rounded-sm text-lg hover:bg-white/30 transition-colors border border-white/30"
              data-testid="button-call-secondary"
            >
              <Phone className="h-5 w-5" />
              86523 11123
            </a>
            <a
              href="https://wa.me/919833717707"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-green-500 text-white font-bold px-8 py-4 rounded-sm text-lg hover:bg-green-600 transition-colors shadow-md"
              data-testid="button-whatsapp-contact"
            >
              <MessageCircle className="h-6 w-6" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="py-16 md:py-24 bg-background" data-testid="section-contact-main">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Send Us a Message</h2>
              <p className="text-muted-foreground mb-8">Fill in the form and we'll get back to you within 24 hours.</p>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" data-testid="form-contact">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-semibold">Full Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Your full name" {...field} data-testid="input-name" />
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
                            <Input placeholder="98XXXXXXXX" {...field} data-testid="input-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-semibold">Email Address (optional)</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="your@email.com" {...field} data-testid="input-email" />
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
                        <FormLabel className="font-semibold">Service Required (optional)</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-service">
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
                    className="w-full font-bold text-lg py-6 rounded-sm"
                    disabled={submitContact.isPending}
                    data-testid="button-submit-contact"
                  >
                    {submitContact.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Contact Information</h2>

                <div className="space-y-5">
                  <div className="flex items-start gap-4 bg-card border border-border rounded-sm p-5" data-testid="info-address">
                    <div className="bg-primary/10 rounded-sm p-3">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-bold text-foreground mb-1">Our Office</div>
                      <div className="text-muted-foreground leading-relaxed">
                        Shop No.5, Panchganga Road,<br />
                        Thane (W), Maharashtra<br />
                        Mumbai - 400601
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-card border border-border rounded-sm p-5" data-testid="info-phone">
                    <div className="bg-primary/10 rounded-sm p-3">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-bold text-foreground mb-1">Call Us</div>
                      <div className="space-y-1">
                        <a href="tel:9833717707" className="block text-primary font-semibold hover:underline text-lg">+91 98337 17707</a>
                        <a href="tel:8652311123" className="block text-muted-foreground hover:text-primary transition-colors">+91 86523 11123</a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-card border border-border rounded-sm p-5" data-testid="info-whatsapp">
                    <div className="bg-green-50 rounded-sm p-3">
                      <MessageCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <div className="font-bold text-foreground mb-1">WhatsApp</div>
                      <a
                        href="https://wa.me/919833717707"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 font-semibold hover:underline"
                      >
                        Chat on WhatsApp: +91 98337 17707
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-card border border-border rounded-sm p-5" data-testid="info-hours">
                    <div className="bg-primary/10 rounded-sm p-3">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-bold text-foreground mb-1">Working Hours</div>
                      <div className="text-muted-foreground">
                        <div>Monday – Saturday: 8:00 AM – 8:00 PM</div>
                        <div>Sunday: 9:00 AM – 5:00 PM</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-muted/60 border border-border rounded-sm h-52 flex items-center justify-center" data-testid="map-placeholder">
                <div className="text-center text-muted-foreground p-6">
                  <MapPin className="h-10 w-10 mx-auto mb-2 text-primary" />
                  <div className="font-bold text-foreground">Find Us in Thane</div>
                  <div className="text-sm mt-1">Shop No.5, Panchganga Road, Thane (W)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
