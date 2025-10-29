import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Shield, 
  Clock, 
  Wifi, 
  Coffee,
  Car,
  Utensils,
  MapPin,
  Phone,
  Mail,
  FileText
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import aboutImage from "@assets/generated_images/Hotel_lobby_about_page_3ef8dfec.png";

const features = [
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "24/7 security and CCTV surveillance",
  },
  {
    icon: Clock,
    title: "24/7 Reception",
    description: "Round-the-clock front desk service",
  },
  {
    icon: Wifi,
    title: "Free WiFi",
    description: "High-speed internet in all rooms",
  },
  {
    icon: Coffee,
    title: "Complimentary Breakfast",
    description: "Start your day with a delicious meal",
  },
  {
    icon: Car,
    title: "Free Parking",
    description: "Ample parking space for guests",
  },
  {
    icon: Utensils,
    title: "Restaurant",
    description: "Fine dining with local & international cuisine",
  },
];

const policies = [
  {
    title: "Check-in & Check-out",
    content: "Check-in: 2:00 PM | Check-out: 11:00 AM. Early check-in and late check-out available on request (subject to availability).",
  },
  {
    title: "Cancellation Policy",
    content: "Free cancellation up to 48 hours before check-in. Cancellations within 48 hours will incur a charge of one night's stay.",
  },
  {
    title: "Payment Methods",
    content: "We accept cash, credit/debit cards (Visa, Mastercard, Amex), and UPI payments. Full payment is required at check-in.",
  },
  {
    title: "Pet Policy",
    content: "Small pets are welcome in select rooms with prior notice. An additional cleaning fee of ₹500 per night applies.",
  },
  {
    title: "Children & Extra Beds",
    content: "Children under 5 stay free. Extra beds available at ₹800 per night. Maximum occupancy varies by room type.",
  },
  {
    title: "Smoking Policy",
    content: "All rooms are non-smoking. Designated smoking areas available. Smoking in rooms will incur a cleaning fee of ₹2000.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-4">
        <h1 className="text-2xl font-bold text-foreground mb-1" data-testid="text-about-heading">About Us</h1>
        <p className="text-sm text-muted-foreground" data-testid="text-about-subtitle">
          Your comfort is our priority
        </p>
      </div>

      <div className="space-y-6">
        {/* Hero Image */}
        <div className="relative h-64 overflow-hidden">
          <img
            src={aboutImage}
            alt="Hotel Lobby"
            className="w-full h-full object-cover"
            data-testid="img-about-hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>

        <div className="px-4 space-y-6">
          {/* About Section */}
          <div>
            <h2 className="text-xl font-bold text-foreground mb-3 font-serif" data-testid="text-about-welcome">
              Welcome to Bhuvaneshwari hotel
            </h2>
            <div className="space-y-3 text-foreground leading-relaxed">
              <p>
                Experience the perfect blend of modern luxury and warm hospitality at 
                Bhuvaneshwari hotel. Located in the heart of Paradise City, our boutique hotel 
                offers an unforgettable stay for both business and leisure travelers.
              </p>
              <p>
                With meticulously designed rooms, world-class amenities, and personalized 
                service, we ensure every guest feels at home. Our commitment to excellence 
                has made us a preferred choice for discerning travelers seeking comfort 
                and sophistication.
              </p>
              <p>
                Whether you're here for a weekend getaway, a family vacation, or a business 
                trip, our dedicated team is ready to make your stay memorable.
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div>
            <h2 className="text-xl font-bold text-foreground mb-4">Our Amenities</h2>
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title} className="overflow-hidden">
                    <CardContent className="p-4">
                      <div className="flex flex-col items-center text-center gap-2">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm text-foreground mb-1">
                            {feature.title}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Contact Info */}
          <Card>
            <CardContent className="p-4 space-y-3">
              <h3 className="font-semibold text-foreground mb-3">Contact Information</h3>
              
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
                  <p className="text-sm text-muted-foreground">bhuvaneshwarihotel2026@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Reception</p>
                  <p className="text-sm text-muted-foreground">24 hours, 7 days a week</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Policies Accordion */}
          <div>
            <h2 className="text-xl font-bold text-foreground mb-4">Hotel Policies</h2>
            <Accordion type="single" collapsible className="w-full">
              {policies.map((policy, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left" data-testid={`policy-${index}`}>
                    {policy.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {policy.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Why Choose Us */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-foreground mb-3 text-center">
                Why Choose Bhuvaneshwari hotel?
              </h3>
              <ul className="space-y-2 text-sm text-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>Prime location with easy access to major attractions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>Impeccably clean and well-maintained facilities</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>Friendly and professional staff available 24/7</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>Competitive pricing with no hidden charges</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>Flexible booking and cancellation policies</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Privacy Policy Link */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Privacy Policy</h3>
                    <p className="text-sm text-muted-foreground">
                      Learn about our data practices
                    </p>
                  </div>
                </div>
                <Link href="/privacy-policy">
                  <Button variant="outline" size="sm">
                    View Policy
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
