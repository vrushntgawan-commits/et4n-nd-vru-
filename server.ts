import "./bot/fix-env.js";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { initBot } from "./bot/client.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize Discord Bot
  if (process.env.DISCORD_TOKEN) {
    console.log("Starting Discord Bot...");
    try {
      await initBot();
      console.log("Discord Bot initialized successfully!");
    } catch (error) {
      console.error("Failed to initialize Discord Bot:", error);
    }
  } else {
    console.warn("DISCORD_TOKEN not found in environment variables. Bot will not start.");
  }

  // API Routes
  app.get("/api/status", (req, res) => {
    res.json({ 
      status: "online", 
      bot: process.env.DISCORD_TOKEN ? "enabled" : "disabled",
      time: new Date().toISOString()
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Check bot status at http://localhost:${PORT}/api/status`);
  });
}

startServer();
