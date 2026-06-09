import express from "express";
import cors from "cors";
import fs from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const dbPath = join(__dirname, "editor_db.json");

// Initialize JSON flat-file Database
function initDB() {
  if (!fs.existsSync(dbPath)) {
    const initialData = {
      episodes: [
        { id: "e1", podcast: "Syntax", title: "React Server Components", duration: "45:12", featured: false, status: "Published", summary: "A great episode on RSC.", category: "Technology", tags: ["React", "Web"], aiHighlights: [] },
        { id: "e2", podcast: "Planet Money", title: "The Inflation Reduction Act", duration: "22:04", featured: true, status: "Published", summary: "Economy explained.", category: "Business", tags: ["Economy"], aiHighlights: [] }
      ]
    };
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
    console.log("Created flat-file JSON database for Editor System.");
  }
}

function readDB() {
  const data = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(data);
}

function writeDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

initDB();

// GET all episodes
app.get("/api/editor/episodes", (req, res) => {
  const db = readDB();
  res.json(db.episodes);
});

// POST to Review Queue (from Admin System)
app.post("/api/editor/queue", (req, res) => {
  const db = readDB();
  const { podcastId, podcastTitle, coverImage, episodes } = req.body;
  
  if (episodes && Array.isArray(episodes)) {
    episodes.forEach((ep, i) => {
      db.episodes.push({
        id: `imported_${Date.now()}_${i}`,
        podcast: podcastTitle,
        coverUrl: coverImage,
        title: ep.title,
        duration: ep.duration,
        audioUrl: ep.audioUrl,
        featured: false,
        status: "Pending Review",
        summary: ep.description || "",
        category: "Uncategorized",
        tags: [],
        aiHighlights: []
      });
    });
  }
  
  writeDB(db);
  res.json({ success: true, imported: episodes?.length || 0 });
});

// POST toggle featured status
app.post("/api/editor/episodes/:id/feature", (req, res) => {
  const { id } = req.params;
  const db = readDB();
  const episodeIndex = db.episodes.findIndex(e => e.id === id);
  if (episodeIndex === -1) return res.status(404).json({ error: "Episode not found" });
  db.episodes[episodeIndex].featured = !db.episodes[episodeIndex].featured;
  writeDB(db);
  res.json({ success: true, episode: db.episodes[episodeIndex] });
});

// POST generate AI Highlights (Mock)
app.post("/api/editor/episodes/:id/ai", (req, res) => {
  const { id } = req.params;
  const db = readDB();
  const episodeIndex = db.episodes.findIndex(e => e.id === id);
  if (episodeIndex === -1) return res.status(404).json({ error: "Episode not found" });
  
  db.episodes[episodeIndex].aiHighlights = [
    { start: "12:15", end: "13:42", topic: "Future of Artificial Intelligence", confidence: "92%" },
    { start: "25:00", end: "27:15", topic: "Ethics in Machine Learning", confidence: "88%" }
  ];
  writeDB(db);
  res.json({ success: true, episode: db.episodes[episodeIndex] });
});

// POST publish to Public System
app.post("/api/editor/episodes/:id/publish", async (req, res) => {
  const { id } = req.params;
  const db = readDB();
  const episodeIndex = db.episodes.findIndex(e => e.id === id);
  if (episodeIndex === -1) return res.status(404).json({ error: "Episode not found" });
  
  const ep = db.episodes[episodeIndex];
  ep.status = "Published";
  writeDB(db);
  
  // Send POST to public system
  try {
    await fetch('http://localhost:5000/api/public/publish', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ep)
    });
  } catch(e) {
    console.error("Public system unreachable", e.message);
  }
  
  res.json({ success: true, episode: ep });
});

const PORT = 5002;
app.listen(PORT, () => console.log("Editor JSON Backend running on port " + PORT));
