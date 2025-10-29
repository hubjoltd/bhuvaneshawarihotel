import type { Room, Availability, HotelInfo } from "@shared/schema";

// Image paths for frontend to resolve
const deluxeImage = "/attached_assets/generated_images/Deluxe_room_interior_f52b6a5d.png";
const standardImage = "/attached_assets/generated_images/Standard_room_interior_45771f5d.png";
const suiteImage = "/attached_assets/generated_images/Luxury_suite_interior_1d138539.png";
const familyImage = "/attached_assets/generated_images/Family_room_interior_de5c2ff5.png";

export interface IStorage {
  getRooms(): Promise<Room[]>;
  getRoomById(id: string): Promise<Room | undefined>;
  getRoomsByCategory(category: string): Promise<Room[]>;
  getAvailability(year: number, month: number): Promise<Availability[]>;
  getHotelInfo(): Promise<HotelInfo>;
}

export class MemStorage implements IStorage {
  private rooms: Room[];
  private hotelInfo: HotelInfo;

  constructor() {
    // Initialize sample rooms data
    this.rooms = [
      {
        id: "deluxe-1",
        name: "Deluxe King Room",
        category: "deluxe",
        description: "Experience luxury in our spacious Deluxe King Room featuring a plush king-size bed, modern amenities, and stunning city views. Perfect for couples seeking comfort and elegance.",
        price: 4500,
        images: [deluxeImage, deluxeImage, deluxeImage],
        amenities: ["WiFi", "TV", "Air Conditioning", "Coffee Maker", "Mini Bar", "Room Service"],
        maxGuests: 2,
      },
      {
        id: "deluxe-2",
        name: "Deluxe Twin Room",
        category: "deluxe",
        description: "Two comfortable twin beds in a beautifully appointed room with premium bedding, workspace, and all modern conveniences for a relaxing stay.",
        price: 4200,
        images: [deluxeImage, deluxeImage],
        amenities: ["WiFi", "TV", "Air Conditioning", "Coffee Maker", "Work Desk", "Safe"],
        maxGuests: 2,
      },
      {
        id: "standard-1",
        name: "Standard Double Room",
        category: "standard",
        description: "Cozy and affordable accommodation with a comfortable double bed, essential amenities, and a warm ambiance. Great value for budget-conscious travelers.",
        price: 2800,
        images: [standardImage, standardImage],
        amenities: ["WiFi", "TV", "Air Conditioning", "Coffee Maker"],
        maxGuests: 2,
      },
      {
        id: "standard-2",
        name: "Standard Queen Room",
        category: "standard",
        description: "Well-appointed room with a queen bed, modern decor, and all the comforts you need for a pleasant stay at an excellent price point.",
        price: 3200,
        images: [standardImage, standardImage, standardImage],
        amenities: ["WiFi", "TV", "Air Conditioning", "Coffee Maker", "Hair Dryer"],
        maxGuests: 2,
      },
      {
        id: "suite-1",
        name: "Executive Suite",
        category: "suite",
        description: "Indulge in our luxurious Executive Suite with separate living area, king bed, premium furnishings, and panoramic views. The ultimate in comfort and sophistication.",
        price: 7500,
        images: [suiteImage, suiteImage, suiteImage],
        amenities: ["WiFi", "TV", "Air Conditioning", "Coffee Maker", "Mini Bar", "Room Service", "Jacuzzi", "Work Desk"],
        maxGuests: 3,
      },
      {
        id: "suite-2",
        name: "Presidential Suite",
        category: "suite",
        description: "Our finest accommodation featuring spacious bedroom, living room, dining area, and premium amenities. Perfect for special occasions and discerning guests.",
        price: 12000,
        images: [suiteImage, suiteImage],
        amenities: ["WiFi", "TV", "Air Conditioning", "Coffee Maker", "Mini Bar", "Room Service", "Jacuzzi", "Work Desk", "Butler Service"],
        maxGuests: 4,
      },
      {
        id: "family-1",
        name: "Family Room Deluxe",
        category: "family",
        description: "Spacious family-friendly room with multiple beds, ample space for children, and thoughtful amenities to ensure a comfortable stay for the whole family.",
        price: 5500,
        images: [familyImage, familyImage, familyImage],
        amenities: ["WiFi", "TV", "Air Conditioning", "Coffee Maker", "Mini Fridge", "Safe"],
        maxGuests: 5,
      },
      {
        id: "family-2",
        name: "Family Suite",
        category: "family",
        description: "Perfect for larger families with separate sleeping areas, living space, and kid-friendly features. Enjoy a home-away-from-home experience.",
        price: 6800,
        images: [familyImage, familyImage],
        amenities: ["WiFi", "TV", "Air Conditioning", "Coffee Maker", "Mini Fridge", "Microwave", "Safe"],
        maxGuests: 6,
      },
    ];

    this.hotelInfo = {
      name: "Bhuvaneshwari hotel",
      description: "A boutique hotel offering modern luxury and exceptional service",
      phone: "+919945779967",
      whatsapp: "919945779967",
      email: "bhuvaneshwarihotel2026@gmail.com",
      address: "98, CBI Road, Lakshmi Block, 10th Cross, Mangalagiri RT Nagar Post, Bengaluru",
      checkInTime: "2:00 PM",
      checkOutTime: "11:00 AM",
      policies: [
        "Free cancellation up to 48 hours before check-in",
        "Valid ID required at check-in",
        "Smoking prohibited in rooms",
        "Pets allowed with prior notice",
      ],
    };
  }

  async getRooms(): Promise<Room[]> {
    return this.rooms;
  }

  async getRoomById(id: string): Promise<Room | undefined> {
    return this.rooms.find((room) => room.id === id);
  }

  async getRoomsByCategory(category: string): Promise<Room[]> {
    return this.rooms.filter((room) => room.category === category);
  }

  async getAvailability(year: number, month: number): Promise<Availability[]> {
    const availability: Availability[] = [];
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Generate availability for all rooms for the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateStr = date.toISOString().split('T')[0];
      
      for (const room of this.rooms) {
        // Simulate some random bookings (30% chance of being booked)
        const isAvailable = Math.random() > 0.3;
        
        availability.push({
          date: dateStr,
          roomId: room.id,
          available: isAvailable,
        });
      }
    }
    
    return availability;
  }

  async getHotelInfo(): Promise<HotelInfo> {
    return this.hotelInfo;
  }
}

export const storage = new MemStorage();
