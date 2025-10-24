import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Phone, MessageSquare, Mail, MapPin, Clock } from "lucide-react";
import { enquirySchema, type Enquiry } from "@shared/schema";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      checkIn: "",
      checkOut: "",
      guests: 1,
      message: "",
    },
  });

  const handleCall = () => {
    window.location.href = "tel:+919945779967";
  };

  const handleWhatsApp = () => {
    const message = "Hi! I'd like to inquire about room availability.";
    window.open(`https://wa.me/919945779967?text=${encodeURIComponent(message)}`, '_blank');
  };

  const onSubmit = async (data: Enquiry) => {
    setIsSubmitting(true);
    
    try {
      // Format message for WhatsApp
      const message = `
*New Booking Enquiry*

Name: ${data.name}
Phone: ${data.phone}
${data.email ? `Email: ${data.email}` : ''}

Check-in: ${data.checkIn}
Check-out: ${data.checkOut}
Guests: ${data.guests}

Message: ${data.message}
      `.trim();

      // Redirect to WhatsApp with pre-filled message
      window.open(
        `https://wa.me/919945779967?text=${encodeURIComponent(message)}`,
        '_blank'
      );

      toast({
        title: "Redirecting to WhatsApp",
        description: "Your enquiry details have been prepared. Complete sending via WhatsApp.",
      });

      form.reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try calling us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-4">
        <h1 className="text-2xl font-bold text-foreground mb-1" data-testid="text-contact-heading">Contact Us</h1>
        <p className="text-sm text-muted-foreground" data-testid="text-contact-subtitle">
          We're here to help with your booking
        </p>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Quick Contact Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            size="lg"
            variant="default"
            className="h-24 flex flex-col gap-2"
            onClick={handleCall}
            data-testid="button-call-hotel"
          >
            <Phone className="w-6 h-6" />
            <div className="text-center">
              <div className="font-semibold">Call Now</div>
              <div className="text-xs opacity-90">Instant Support</div>
            </div>
          </Button>

          <Button
            size="lg"
            className="h-24 flex flex-col gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white"
            onClick={handleWhatsApp}
            data-testid="button-whatsapp-hotel"
          >
            <MessageSquare className="w-6 h-6" />
            <div className="text-center">
              <div className="font-semibold">WhatsApp</div>
              <div className="text-xs opacity-90">Quick Reply</div>
            </div>
          </Button>
        </div>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Hotel Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">Phone</p>
                <p className="text-sm text-muted-foreground">+91 9945779967</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">Email</p>
                <p className="text-sm text-muted-foreground">info@bhuvaneshwarihotel.com</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">Address</p>
                <p className="text-sm text-muted-foreground">
                  98, CBI Road, Lakshmi Block, 10th Cross, Mangalagiri RT Nagar Post, Bengaluru
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">Reception Hours</p>
                <p className="text-sm text-muted-foreground">24/7 Available</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enquiry Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Send Enquiry</CardTitle>
            <p className="text-sm text-muted-foreground">
              Fill out the form and we'll contact you via WhatsApp
            </p>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="John Doe"
                          data-testid="input-name"
                          {...field}
                        />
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
                      <FormLabel>Phone Number *</FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          placeholder="+91 98765 43210"
                          data-testid="input-phone"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email (Optional)</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="john@example.com"
                          data-testid="input-email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="checkIn"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Check-in *</FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            data-testid="input-checkin"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="checkOut"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Check-out *</FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            data-testid="input-checkout"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="guests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Number of Guests *</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="1"
                          max="10"
                          data-testid="input-guests"
                          {...field}
                          onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : 1)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Any special requests or questions..."
                          className="min-h-24 resize-none"
                          data-testid="input-message"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting}
                  data-testid="button-submit-enquiry"
                >
                  {isSubmitting ? "Preparing..." : "Send via WhatsApp"}
                  <MessageSquare className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
