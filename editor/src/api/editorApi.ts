// Editor API Client Architecture

const API_BASE = 'http://localhost:4000/api/editor';

export const EditorApi = {
  // Fetch pending raw podcasts from Admin System (via Editor Backend)
  getQueue: async () => {
    const res = await fetch(`${API_BASE}/queue`);
    return res.json();
  },

  // Publish a curated podcast to the Public System
  publishPodcast: async (id: string, payload: any) => {
    const res = await fetch(`${API_BASE}/podcasts/${id}/publish`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  // Trigger AI Highlight Generation
  generateHighlights: async (episodeId: string) => {
    const res = await fetch(`${API_BASE}/highlights/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ episodeId }),
    });
    return res.json();
  },

  // Export published content
  getPublished: async () => {
    const res = await fetch(`${API_BASE}/published`);
    return res.json();
  }
};
