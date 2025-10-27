import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Wifi, 
  Tv, 
  Wind, 
  Coffee,
  Users,
  ChevronLeft,
  ChevronRight,
  Phone,
  MessageSquare,
  XCircle
} from "lucide-react";
import type { Room } from "@shared/schema";

const amenityIcons: Record<string, any> = {
  "WiFi": Wifi,
  "TV": Tv,
  "Air Conditioning": Wind,
  "Coffee Maker": Coffee,
};

export default function Rooms() {
  const { data: rooms, isLoading, error, refetch } = useQuery<Room[]>({
    queryKey: ["/api/rooms"],
  });

  const [currentImageIndex, setCurrentImageIndex] = useState<Record<string, number>>({});

  const nextImage = (roomId: string, totalImages: number) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [roomId]: ((prev[roomId] || 0) + 1) % totalImages,
    }));
  };

  const prevImage = (roomId: string, totalImages: number) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [roomId]: ((prev[roomId] || 0) - 1 + totalImages) % totalImages,
    }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pb-20 px-4 py-6">
        <Skeleton className="h-8 w-48 mb-6" />
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <Skeleton className="h-64 w-full" />
              <CardContent className="p-4 space-y-2">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pb-20">
        <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground" data-testid="text-rooms-heading">Our Rooms</h1>
        </div>
        <div className="flex flex-col items-center justify-center px-4 py-12">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-destructive/10 flex items-center justify-center">
              <XCircle className="w-8 h-8 text-destructive" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Unable to Load Rooms</h2>
            <p className="text-muted-foreground mb-6">
              We couldn't fetch the room information. Please check your internet connection and try again.
            </p>
            <Button onClick={() => refetch()} data-testid="button-retry-rooms">
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-4">
        <h1 className="text-2xl font-bold text-foreground" data-testid="text-rooms-heading">Our Rooms</h1>
        <p className="text-sm text-muted-foreground" data-testid="text-rooms-count">
          {rooms?.length || 0} rooms available
        </p>
      </div>

      {/* Rooms List */}
      <div className="px-4 py-6 space-y-6">
        {rooms?.map((room) => {
          const currentIndex = currentImageIndex[room.id] || 0;
          
          return (
            <Card
              key={room.id}
              className="overflow-hidden"
              data-testid={`card-room-${room.id}`}
            >
              {/* Image Carousel */}
              <div className="relative aspect-4/3 bg-muted">
                <img
                  src={room.images[currentIndex]}
                  alt={`${room.name} - Image ${currentIndex + 1}`}
                  className="w-full h-full object-cover"
                  data-testid={`img-room-${room.id}`}
                />
                
                {/* Carousel Controls */}
                {room.images.length > 1 && (
                  <>
                    <Button
                      size="icon"
                      variant="secondary"
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                      onClick={() => prevImage(room.id, room.images.length)}
                      data-testid={`button-prev-${room.id}`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    
                    <Button
                      size="icon"
                      variant="secondary"
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                      onClick={() => nextImage(room.id, room.images.length)}
                      data-testid={`button-next-${room.id}`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>

                    {/* Dots Indicator */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                      {room.images.map((_, idx) => (
                        <div
                          key={idx}
                          className={`w-1.5 h-1.5 rounded-full transition-all ${
                            idx === currentIndex
                              ? "bg-white w-4"
                              : "bg-white/60"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* Category Badge */}
                <Badge className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm">
                  {room.category}
                </Badge>
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-1" data-testid={`text-room-name-${room.id}`}>
                      {room.name}
                    </h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1" data-testid={`text-room-guests-${room.id}`}>
                      <Users className="w-4 h-4" />
                      Up to {room.maxGuests} guests
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary" data-testid={`text-room-price-${room.id}`}>
                      ₹{room.price}
                    </div>
                    <div className="text-xs text-muted-foreground">per night</div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-foreground leading-relaxed" data-testid={`text-room-desc-${room.id}`}>
                  {room.description}
                </p>

                {/* Amenities */}
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2">
                    Amenities
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {room.amenities.slice(0, 6).map((amenity) => {
                      const Icon = amenityIcons[amenity] || Wifi;
                      return (
                        <div
                          key={amenity}
                          className="flex items-center gap-2 text-sm text-foreground"
                        >
                          <Icon className="w-4 h-4 text-primary" />
                          <span>{amenity}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>

              <CardFooter className="gap-2 pt-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  asChild
                  data-testid={`button-call-${room.id}`}
                >
                  <a href="tel:+919945779967">
                    <Phone className="w-4 h-4 mr-2" />
                    Call
                  </a>
                </Button>
                <Button
                  className="flex-1"
                  asChild
                  data-testid={`button-whatsapp-${room.id}`}
                >
                  <a 
                    href={`https://wa.me/919945779967?text=${encodeURIComponent(`Hi! I'm interested in booking the ${room.name} (₹${room.price}/night). Could you provide more details?`)}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    WhatsApp
                  </a>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
