import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage, type RecommendationParams } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // 가까운 장소 조회 API
  app.get("/api/nearby-places", async (req, res) => {
    try {
      const lat = parseFloat(req.query.lat as string) || 37.4052554;
      const lon = parseFloat(req.query.lon as string) || 127.0866794;
      const limit = parseInt(req.query.limit as string) || 3;
      
      const places = await storage.getNearbyPlaces(lat, lon, limit);
      res.json(places);
    } catch (error) {
      console.error('Error fetching nearby places:', error);
      res.status(500).json({ error: 'Failed to fetch nearby places' });
    }
  });

  // AI 기반 추천 장소 조회 API
  app.get("/api/spots", async (req, res) => {
    try {
      const category = req.query.category as string;
      const userLat = parseFloat(req.query.userLat as string) || 33.4998066;
      const userLng = parseFloat(req.query.userLng as string) || 126.531359;
      const weatherType = (req.query.weatherType as string || 'Clear').toUpperCase();
      const staminaLevel = parseInt(req.query.staminaLevel as string) || 50;
      const emotionState = req.query.emotionState as string || 'CALM';
      const interestTags = req.query.interestTags ? (req.query.interestTags as string).split(',') : [];
      const limit = parseInt(req.query.limit as string) || 10;
      
      const spots = await storage.getRecommendedSpots({
        category,
        userLat,
        userLng,
        weatherType,
        staminaLevel,
        emotionState,
        interestTags,
        limit
      });
      
      res.json(spots);
    } catch (error) {
      console.error('Error fetching recommended spots:', error);
      res.status(500).json({ error: 'Failed to fetch recommended spots' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
