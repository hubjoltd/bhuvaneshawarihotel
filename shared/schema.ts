import { z } from "zod";

// Room Categories
export const roomCategories = ["deluxe", "standard", "suite", "family"] as const;
export type RoomCategory = typeof roomCategories[number];

// Room Schema
export const roomSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.enum(roomCategories),
  description: z.string(),
  price: z.number(),
  images: z.array(z.string()),
  amenities: z.array(z.string()),
  maxGuests: z.number(),
});

export type Room = z.infer<typeof roomSchema>;

// Category Info Schema
export const categoryInfoSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  image: z.string(),
  roomCount: z.number(),
});

export type CategoryInfo = z.infer<typeof categoryInfoSchema>;

// Calendar Availability Schema
export const availabilitySchema = z.object({
  date: z.string(), // ISO date string
  roomId: z.string(),
  available: z.boolean(),
});

export type Availability = z.infer<typeof availabilitySchema>;

// Enquiry Form Schema
export const enquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address").optional(),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  checkIn: z.string(),
  checkOut: z.string(),
  guests: z.number().min(1).max(10),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type Enquiry = z.infer<typeof enquirySchema>;

// Hotel Info Schema
export const hotelInfoSchema = z.object({
  name: z.string(),
  description: z.string(),
  phone: z.string(),
  whatsapp: z.string(),
  email: z.string(),
  address: z.string(),
  checkInTime: z.string(),
  checkOutTime: z.string(),
  policies: z.array(z.string()),
});

export type HotelInfo = z.infer<typeof hotelInfoSchema>;
