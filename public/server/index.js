import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { PublishedPodcast, User, UserLibrary, Playlist } from './models/index.js';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
const MONGO_URI = 'mongodb://127.0.0.1:27017/podsphere_public';

let mongoConnected = false;
let fallbackPublishedData = [];
let fallbackPlaylists = [];
let fallbackFavorites = [];

mongoose.connect(MONGO_URI)
  .then(async () => {
    mongoConnected = true;
    console.log('Connected to MongoDB');
    await seedDatabase();
  })
  .catch(err => {
    console.error('Failed to connect to MongoDB. Using in-memory fallback store.', err.message);
  });

async function seedDatabase() {
  const count = await PublishedPodcast.countDocuments();
  if (count === 0) {
    console.log('Seeding initial podcast data...');
    const p1 = new PublishedPodcast({
      originalEditorId: 'ed1',
      title: 'Syntax - Tasty Web Development Treats',
      summary: 'A tasty podcast for web developers.',
      coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=200&auto=format&fit=crop',
      author: 'Wes Bos & Scott Tolinski',
      tags: ['Technology', 'Web', 'Programming'],
      isFeatured: true,
      episodes: [
        {
          originalEditorId: 'ep1',
          title: 'React Server Components Explained',
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
          duration: '45:00',
          publishedDate: new Date(),
          highlights: []
        }
      ]
    });
    const p2 = new PublishedPodcast({
      originalEditorId: 'ed2',
      title: 'Planet Money',
      summary: 'The economy explained.',
      coverUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=200&auto=format&fit=crop',
      author: 'NPR',
      tags: ['Business', 'Economy', 'News'],
      isFeatured: true,
      episodes: [
        {
          originalEditorId: 'ep2',
          title: 'The AI Economy',
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
          duration: '32:15',
          publishedDate: new Date(),
          highlights: []
        }
      ]
    });
    await p1.save();
    await p2.save();
    
    // Seed dummy user
    const u1 = new User({ email: 'test@example.com', passwordHash: 'hashed' });
    await u1.save();
    
    const lib1 = new UserLibrary({ userId: u1._id, savedPodcasts: [p1._id] });
    await lib1.save();
    console.log('Database seeded successfully.');
  }
}

// ------------------------------------------------------------------
// REST APIs
// ------------------------------------------------------------------

// Receive Published Content from Editor
app.post('/api/public/publish', async (req, res) => {
  const ep = req.body;
  console.log(`[Public System] Received published episode: ${ep.title}`);
  
  if (mongoConnected) {
    try {
      const podcast = new PublishedPodcast({
        originalEditorId: ep.id,
        title: ep.title,
        summary: ep.summary,
        coverUrl: ep.coverUrl,
        author: ep.podcast,
        tags: ep.tags,
        isFeatured: ep.featured,
        episodes: [{ title: ep.title, duration: ep.duration, audioUrl: ep.audioUrl }]
      });
      await podcast.save();
    } catch(err) {
      console.error("Mongo Save Error", err);
    }
  } else {
    // Save to in-memory fallback
    fallbackPublishedData.push(ep);
  }
  res.json({ success: true });
});

// Get featured and trending podcasts (Home Page)
app.get('/api/public/home', async (req, res) => {
  try {
    let featured = [];
    let trending = [];

    if (mongoConnected) {
      featured = await PublishedPodcast.find({ isFeatured: true }).limit(5);
      trending = await PublishedPodcast.find({ isFeatured: false }).sort({ 'episodes.publishedDate': -1 }).limit(10);
    } else {
      featured = fallbackPublishedData.filter(p => p.featured);
      trending = fallbackPublishedData.filter(p => !p.featured);
    }

    res.json({ featured, trending });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// User Interactions
app.post('/api/public/users/follow', (req, res) => {
  res.json({ success: true, message: "Podcast followed" });
});

app.post('/api/public/users/rate', (req, res) => {
  res.json({ success: true, message: "Rating submitted" });
});

// Search podcasts
app.get('/api/public/search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json({ results: [] });
    
    const results = await PublishedPodcast.find({
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { author: { $regex: q, $options: 'i' } },
        { tags: { $regex: q, $options: 'i' } }
      ]
    });
    res.json({ results });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

// Get podcast details by ID
app.get('/api/public/podcasts/:id', async (req, res) => {
  try {
    const podcast = await PublishedPodcast.findById(req.params.id);
    if (!podcast) return res.status(404).json({ error: 'Not found' });
    res.json(podcast);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

// Get User Profile / Library
// (Hardcoded to fetch the first user for demonstration)
app.get('/api/public/users/profile', async (req, res) => {
  try {
    const user = await User.findOne();
    if (!user) return res.json({ savedPodcasts: [] });
    
    const library = await UserLibrary.findOne({ userId: user._id }).populate('savedPodcasts');
    res.json(library);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/public/users/history', async (req, res) => {
  res.json({ success: true });
});

// Guest User Middleware (Mock Auth)
const getGuestUser = async () => {
  let user = await User.findOne({ email: 'guest@podsphere.com' });
  if (!user) {
    user = new User({ email: 'guest@podsphere.com', passwordHash: 'guest' });
    await user.save();
  }
  let lib = await UserLibrary.findOne({ userId: user._id });
  if (!lib) {
    lib = new UserLibrary({ userId: user._id, favoritePodcasts: [] });
    await lib.save();
  }
  return { user, lib };
};

// --- Favorites API ---
app.get('/api/public/favorites', async (req, res) => {
  if (!mongoConnected) return res.json(fallbackFavorites);
  try {
    const { lib } = await getGuestUser();
    await lib.populate('favoritePodcasts');
    res.json(lib.favoritePodcasts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/public/favorites/toggle', async (req, res) => {
  if (!mongoConnected) {
    const { podcastId } = req.body;
    const index = fallbackFavorites.indexOf(podcastId);
    let isFavorite = false;
    if (index === -1) {
      fallbackFavorites.push(podcastId);
      isFavorite = true;
    } else {
      fallbackFavorites.splice(index, 1);
    }
    return res.json({ success: true, isFavorite });
  }
  try {
    const { podcastId } = req.body;
    const { lib } = await getGuestUser();
    
    const index = lib.favoritePodcasts.indexOf(podcastId);
    let isFavorite = false;
    if (index === -1) {
      lib.favoritePodcasts.push(podcastId);
      isFavorite = true;
    } else {
      lib.favoritePodcasts.splice(index, 1);
    }
    
    await lib.save();
    res.json({ success: true, isFavorite });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// --- Playlists API ---
app.get('/api/public/playlists', async (req, res) => {
  if (!mongoConnected) {
    const populated = fallbackPlaylists.map(pl => {
      const pods = pl.podcasts.map(id => fallbackPublishedData.find(ep => ep.id === id || ep._id === id) || id);
      return { ...pl, podcasts: pods };
    });
    return res.json(populated);
  }
  try {
    const { user } = await getGuestUser();
    const playlists = await Playlist.find({ userId: user._id }).populate('podcasts');
    res.json(playlists);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/public/playlists', async (req, res) => {
  if (!mongoConnected) {
    const { name, category, podcastId, playlistId } = req.body;
    let playlist;
    if (playlistId) {
      playlist = fallbackPlaylists.find(p => p._id === playlistId || p.id === playlistId);
      if (playlist && podcastId && !playlist.podcasts.includes(podcastId)) {
        playlist.podcasts.push(podcastId);
      }
    } else {
      playlist = { _id: 'temp_' + Date.now(), name, category: category || 'General', podcasts: podcastId ? [podcastId] : [] };
      fallbackPlaylists.push(playlist);
    }
    return res.json({ success: true, playlist });
  }
  try {
    const { name, category, podcastId, playlistId } = req.body;
    const { user } = await getGuestUser();
    
    let playlist;
    if (playlistId) {
      playlist = await Playlist.findById(playlistId);
      if (playlist && podcastId && !playlist.podcasts.includes(podcastId)) {
        playlist.podcasts.push(podcastId);
      }
    } else {
      playlist = new Playlist({ userId: user._id, name, category: category || 'General', podcasts: podcastId ? [podcastId] : [] });
    }
    
    await playlist.save();
    res.json({ success: true, playlist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/public/playlists/:id', async (req, res) => {
  if (!mongoConnected) {
    const { name, category } = req.body;
    const playlist = fallbackPlaylists.find(p => p._id === req.params.id || p.id === req.params.id);
    if (playlist) {
      if (name) playlist.name = name;
      if (category !== undefined) playlist.category = category;
    }
    return res.json({ success: true, playlist });
  }
  try {
    const { name, category } = req.body;
    const playlist = await Playlist.findById(req.params.id);
    if (playlist) {
      if (name) playlist.name = name;
      if (category !== undefined) playlist.category = category;
      await playlist.save();
    }
    res.json({ success: true, playlist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/public/playlists/:id/podcasts/:podcastId', async (req, res) => {
  if (!mongoConnected) {
    const playlist = fallbackPlaylists.find(p => p._id === req.params.id || p.id === req.params.id);
    if (playlist) {
      playlist.podcasts = playlist.podcasts.filter(id => id !== req.params.podcastId);
    }
    return res.json({ success: true, playlist });
  }
  try {
    const playlist = await Playlist.findById(req.params.id);
    if (playlist) {
      playlist.podcasts = playlist.podcasts.filter(id => id.toString() !== req.params.podcastId);
      await playlist.save();
    }
    res.json({ success: true, playlist });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/public/playlists/:id', async (req, res) => {
  if (!mongoConnected) {
    const len = fallbackPlaylists.length;
    fallbackPlaylists = fallbackPlaylists.filter(p => p._id !== req.params.id && p.id !== req.params.id);
    return res.json({ success: true });
  }
  try {
    await Playlist.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Analytics Feedback Loop (Phase 7)
setInterval(async () => {
  try {
    await fetch('http://localhost:5001/api/admin/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        totalPlays: Math.floor(Math.random() * 100),
        activeUsers: Math.floor(Math.random() * 50)
      })
    });
  } catch(e) {
    // Admin offline, ignore
  }
}, 30000);

app.listen(PORT, () => {
  console.log(`Public Backend running on port ${PORT}`);
});
