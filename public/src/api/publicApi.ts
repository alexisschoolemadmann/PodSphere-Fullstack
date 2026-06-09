// Public User API Client Architecture

const API_BASE = 'http://localhost:5000/api/public';

export const PublicApi = {
  // Fetch featured, trending, and categories
  getHomeFeed: async () => {
    const res = await fetch(`${API_BASE}/home`);
    return res.json();
  },

  // Search published content
  search: async (query: string) => {
    const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`);
    return res.json();
  },

  // Get specific podcast details
  getPodcastDetails: async (id: string) => {
    const res = await fetch(`${API_BASE}/podcasts/${id}`);
    return res.json();
  },

  // Save/Follow a podcast
  savePodcast: async (id: string) => {
    const res = await fetch(`${API_BASE}/users/library/podcasts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ podcastId: id }),
    });
    return res.json();
  },

  // Update listening progress for the persistent player
  updateHistory: async (episodeId: string, progressSeconds: number) => {
    const res = await fetch(`${API_BASE}/users/history`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ episodeId, progressSeconds }),
    });
    return res.json();
  },

  // Favorites
  getFavorites: async () => {
    const res = await fetch(`${API_BASE}/favorites`);
    return res.json();
  },
  toggleFavorite: async (podcastId: string) => {
    const res = await fetch(`${API_BASE}/favorites/toggle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ podcastId }),
    });
    return res.json();
  },

  // Playlists
  getPlaylists: async () => {
    const res = await fetch(`${API_BASE}/playlists`);
    return res.json();
  },
  createPlaylist: async (name: string, category: string, podcastId?: string) => {
    const res = await fetch(`${API_BASE}/playlists`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, category, podcastId }),
    });
    return res.json();
  },
  addToPlaylist: async (playlistId: string, podcastId: string) => {
    const res = await fetch(`${API_BASE}/playlists`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ playlistId, podcastId }),
    });
    return res.json();
  },
  updatePlaylist: async (id: string, name: string, category: string) => {
    const res = await fetch(`${API_BASE}/playlists/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, category }),
    });
    return res.json();
  },
  removePodcastFromPlaylist: async (id: string, podcastId: string) => {
    const res = await fetch(`${API_BASE}/playlists/${id}/podcasts/${podcastId}`, { method: 'DELETE' });
    return res.json();
  },
  deletePlaylist: async (id: string) => {
    const res = await fetch(`${API_BASE}/playlists/${id}`, { method: 'DELETE' });
    return res.json();
  }
};
