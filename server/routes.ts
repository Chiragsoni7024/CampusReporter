import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertIssueReportSchema } from "@shared/schema";
import multer from "multer";

// Configure multer for file uploads (in-memory storage for demo)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Issue Report Routes
  
  // Get all issue reports
  app.get("/api/reports", async (req, res) => {
    try {
      const reports = await storage.getAllIssueReports();
      res.json(reports);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch reports" });
    }
  });

  // Get a single issue report
  app.get("/api/reports/:id", async (req, res) => {
    try {
      const report = await storage.getIssueReport(req.params.id);
      if (!report) {
        return res.status(404).json({ error: "Report not found" });
      }
      res.json(report);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch report" });
    }
  });

  // Create a new issue report
  app.post("/api/reports", async (req, res) => {
    try {
      const validatedData = insertIssueReportSchema.parse(req.body);
      const report = await storage.createIssueReport(validatedData);
      res.status(201).json(report);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid report data" });
    }
  });

  // Update an issue report (e.g., change status)
  app.patch("/api/reports/:id", async (req, res) => {
    try {
      const report = await storage.updateIssueReport(req.params.id, req.body);
      if (!report) {
        return res.status(404).json({ error: "Report not found" });
      }
      res.json(report);
    } catch (error) {
      res.status(500).json({ error: "Failed to update report" });
    }
  });

  // Delete an issue report
  app.delete("/api/reports/:id", async (req, res) => {
    try {
      const success = await storage.deleteIssueReport(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Report not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete report" });
    }
  });

  // Get reports by category
  app.get("/api/reports/category/:category", async (req, res) => {
    try {
      const reports = await storage.getIssueReportsByCategory(req.params.category);
      res.json(reports);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch reports by category" });
    }
  });

  // Get reports by status
  app.get("/api/reports/status/:status", async (req, res) => {
    try {
      const reports = await storage.getIssueReportsByStatus(req.params.status);
      res.json(reports);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch reports by status" });
    }
  });

  // File upload endpoint (for images and videos)
  app.post("/api/upload", upload.array("files", 10), async (req, res) => {
    try {
      if (!req.files || !Array.isArray(req.files)) {
        return res.status(400).json({ error: "No files uploaded" });
      }

      // Convert files to base64 for demo purposes (in production, use cloud storage)
      const fileUrls = req.files.map((file) => {
        const base64 = file.buffer.toString("base64");
        return `data:${file.mimetype};base64,${base64}`;
      });

      res.json({ urls: fileUrls });
    } catch (error) {
      res.status(500).json({ error: "Failed to upload files" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
