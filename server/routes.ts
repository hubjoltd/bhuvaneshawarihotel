import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all rooms
  app.get("/api/rooms", async (_req, res) => {
    try {
      const rooms = await storage.getRooms();
      res.json(rooms);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch rooms" });
    }
  });

  // Get room by ID
  app.get("/api/rooms/:id", async (req, res) => {
    try {
      const room = await storage.getRoomById(req.params.id);
      if (!room) {
        return res.status(404).json({ error: "Room not found" });
      }
      res.json(room);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch room" });
    }
  });

  // Get rooms by category
  app.get("/api/rooms/category/:category", async (req, res) => {
    try {
      const rooms = await storage.getRoomsByCategory(req.params.category);
      res.json(rooms);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch rooms by category" });
    }
  });

  // Get availability for a specific month
  app.get("/api/availability", async (req, res) => {
    try {
      const year = parseInt(req.query.year as string) || new Date().getFullYear();
      const month = parseInt(req.query.month as string) || new Date().getMonth();
      
      const availability = await storage.getAvailability(year, month);
      res.json(availability);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch availability" });
    }
  });

  // Get hotel information
  app.get("/api/hotel-info", async (_req, res) => {
    try {
      const info = await storage.getHotelInfo();
      res.json(info);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch hotel information" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
