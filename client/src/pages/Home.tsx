import { Link } from "wouter";
import { ArrowRight, MapPin, Calendar, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@assets/generated_images/Modern_hotel_exterior_hero_c0329ded.png";
import deluxeImage from "@assets/generated_images/Deluxe_room_interior_f52b6a5d.png";
import standardImage from "@assets/generated_images/Standard_room_interior_45771f5d.png";
import suiteImage from "@assets/generated_images/Luxury_suite_interior_1d138539.png";
import familyImage from "@assets/generated_images/Family_room_interior_de5c2ff5.png";

const categories = [
  {
    id: "deluxe",
    name: "Deluxe Rooms",
    description: "Luxury and comfort combined",
    image: deluxeImage,
    rooms: "8 rooms",
  },
  {
    id: "standard",
    name: "Standard Rooms",
    description: "Cozy and affordable",
    image: standardImage,
    rooms: "12 rooms",
  },
  {
    id: "suite",
    name: "Luxury Suites",
    description: "Ultimate elegance",
    image: suiteImage,
    rooms: "4 rooms",
  },
  {
    id: "family",
    name: "Family Rooms",
    description: "Perfect for families",
    image: familyImage,
    rooms: "6 rooms",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <img
          src={heroImage}
          alt="Bhuvaneshwari hotel"
          className="w-full h-full object-cover"
          data-testid="img-hero"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-6 pb-12">
          <h1 className="text-4xl font-bold text-white mb-2 font-serif" data-testid="text-hero-title">
            Welcome to Bhuvaneshwari hotel
          </h1>
          <p className="text-lg text-white/90 mb-1 flex items-center gap-2" data-testid="text-hero-subtitle">
            <MapPin className="w-4 h-4" />
            <span>Your Perfect Escape Awaits</span>
          </p>
          <p className="text-white/80 mb-6" data-testid="text-hero-description">
            Modern comfort meets exceptional service
          </p>
          
          <Link href="/rooms">
            <Button
              size="lg"
              className="bg-primary/90 backdrop-blur-sm hover:bg-primary text-primary-foreground w-full sm:w-auto"
              data-testid="button-explore-rooms"
            >
              Explore Rooms
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Categories Section */}
      <div className="px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-2" data-testid="text-categories-heading">
            Room Categories
          </h2>
          <p className="text-muted-foreground" data-testid="text-categories-subtitle">
            Find your perfect accommodation
          </p>
        </div>

        <div className="space-y-4">
          {categories.map((category) => (
            <Link key={category.id} href={`/rooms?category=${category.id}`}>
              <Card
                className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-200 cursor-pointer"
                data-testid={`card-category-${category.id}`}
              >
                <CardContent className="p-0">
                  <div className="flex gap-4">
                    <div className="relative w-32 h-32 flex-shrink-0 overflow-hidden rounded-l-lg">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover"
                        data-testid={`img-category-${category.id}`}
                      />
                    </div>
                    
                    <div className="flex flex-col justify-center py-4 pr-4 flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-1" data-testid={`text-category-name-${category.id}`}>
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2" data-testid={`text-category-desc-${category.id}`}>
                        {category.description}
                      </p>
                      <p className="text-xs text-primary font-medium" data-testid={`text-category-count-${category.id}`}>
                        {category.rooms} available
                      </p>
                    </div>
                    
                    <div className="flex items-center pr-4">
                      <ArrowRight className="w-5 h-5 text-muted-foreground" data-testid={`icon-arrow-${category.id}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-2 gap-4">
          <Link href="/calendar">
            <Button
              variant="outline"
              size="lg"
              className="w-full h-auto py-4 flex flex-col gap-2"
              data-testid="button-check-availability"
            >
              <Calendar className="w-6 h-6" />
              <span className="text-sm">Check Availability</span>
            </Button>
          </Link>
          
          <Link href="/contact">
            <Button
              variant="outline"
              size="lg"
              className="w-full h-auto py-4 flex flex-col gap-2"
              data-testid="button-contact-us"
            >
              <MessageCircle className="w-6 h-6" />
              <span className="text-sm">Contact Us</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
