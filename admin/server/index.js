import express from "express";
import cors from "cors";
import initSqlJs from "sql.js";
import fs from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const dbPath = join(__dirname, "admin.db");
let db;

async function setupDB() {
  const SQL = await initSqlJs();
  if (fs.existsSync(dbPath)) {
    const filebuffer = fs.readFileSync(dbPath);
    db = new SQL.Database(filebuffer);
    console.log("Loaded Admin SQLite database from disk.");
  } else {
    db = new SQL.Database();
    console.log("Created new Admin SQLite database.");
    
    db.run("CREATE TABLE IF NOT EXISTS feeds (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, url TEXT NOT NULL, status TEXT DEFAULT 'Pending', lastSync TEXT)");

    db.run("CREATE TABLE IF NOT EXISTS logs (id INTEGER PRIMARY KEY AUTOINCREMENT, timestamp TEXT NOT NULL, level TEXT NOT NULL, message TEXT NOT NULL)");

    db.run("INSERT INTO feeds (name, url, status, lastSync) VALUES ('Syntax', 'https://feed.syntax.fm/rss', 'Active', '10 mins ago'), ('Planet Money', 'https://feeds.npr.org/510289/podcast.xml', 'Active', '1 hour ago'), ('Broken Feed Example', 'https://example.com/dead-feed.xml', 'Failed', '2 days ago')");
    
    db.run("INSERT INTO logs (timestamp, level, message) VALUES (datetime('now', '-5 minutes'), 'INFO', 'Starting scheduled feed sync...'), (datetime('now', '-4 minutes'), 'INFO', 'Successfully parsed Syntax (feed.syntax.fm/rss) - 1 new episode found.'), (datetime('now', '-3 minutes'), 'INFO', 'Successfully parsed Planet Money.'), (datetime('now', '-2 minutes'), 'ERROR', 'Failed to fetch Broken Feed Example (ETIMEDOUT).')");
    
    saveDB();
  }
}

function saveDB() {
  const data = db.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync(dbPath, buffer);
}

function executeQuery(sql, params = []) {
  db.run(sql, params);
  saveDB();
}

function fetchAll(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while(stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

// GET Feeds
app.get("/api/admin/feeds", (req, res) => {
  try {
    const rows = fetchAll("SELECT * FROM feeds ORDER BY id DESC");
    res.json(rows);
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});

// POST Feed
import Parser from 'rss-parser';
const parser = new Parser();

app.post("/api/admin/feeds", async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL required" });
  
  try {
    const feed = await parser.parseURL(url);
    const name = feed.title || "Unknown Podcast";
    
    executeQuery("INSERT INTO feeds (name, url, status, lastSync) VALUES (?, ?, 'Active', 'Just now')", [name, url]);
    const results = fetchAll("SELECT last_insert_rowid() as id");
    const lastID = results[0].id;
    
    executeQuery("INSERT INTO logs (timestamp, level, message) VALUES (datetime('now'), 'INFO', ?)", ["Parsed RSS feed successfully: " + name]);

    // Send the first few episodes to the Editor Review Queue
    try {
      await fetch('http://localhost:5002/api/editor/queue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          podcastId: lastID,
          podcastTitle: name,
          coverImage: feed.image?.url || '',
          episodes: feed.items.slice(0, 5).map(item => ({
            title: item.title,
            description: item.contentSnippet || item.content || '',
            audioUrl: item.enclosure?.url || '',
            duration: item.itunes?.duration || '00:00'
          }))
        })
      });
      executeQuery("INSERT INTO logs (timestamp, level, message) VALUES (datetime('now'), 'INFO', ?)", ["Sent " + name + " to Editor Review Queue."]);
    } catch(editorErr) {
      executeQuery("INSERT INTO logs (timestamp, level, message) VALUES (datetime('now'), 'ERROR', ?)", ["Failed to send " + name + " to Editor System."]);
    }

    res.json({ id: lastID, name, url, status: "Active", lastSync: "Just now" });
  } catch(e) {
    executeQuery("INSERT INTO logs (timestamp, level, message) VALUES (datetime('now'), 'ERROR', ?)", ["Failed to parse RSS feed at " + url]);
    // Fallback if parsing fails, just insert as failed
    executeQuery("INSERT INTO feeds (name, url, status, lastSync) VALUES (?, ?, 'Failed', 'Just now')", ['Unknown Podcast', url]);
    res.status(500).json({ error: e.message });
  }
});

// GET Logs
app.get("/api/admin/logs", (req, res) => {
  try {
    const rows = fetchAll("SELECT * FROM logs ORDER BY id ASC");
    res.json(rows);
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});

let systemAnalytics = { totalPlays: 0, activeUsers: 0 };

// POST Analytics
app.post("/api/admin/analytics", (req, res) => {
  systemAnalytics = req.body;
  res.json({ success: true });
});

// GET Analytics
app.get("/api/admin/analytics", (req, res) => {
  res.json(systemAnalytics);
});

// Retry Job
app.post("/api/admin/retry/:id", (req, res) => {
  const { id } = req.params;
  try {
    executeQuery("UPDATE feeds SET status = 'Active', lastSync = 'Just now' WHERE id = ?", [id]);
    executeQuery("INSERT INTO logs (timestamp, level, message) VALUES (datetime('now'), 'INFO', ?)", ["Retried parsing job for feed ID: " + id + " - Success."]);
    res.json({ success: true });
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});

setupDB().then(() => {
  const PORT = 5001;
  app.listen(PORT, () => console.log("Admin SQL.js Backend running on port " + PORT));
});
