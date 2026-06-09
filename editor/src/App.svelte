<script>
  import { onMount } from 'svelte';

  let theme = 'dark';
  let episodes = [];
  let selectedEpisode = null;
  let toastMessage = '';
  const API_BASE = 'http://localhost:5002/api/editor';

  function showToast(msg) {
    toastMessage = msg;
    setTimeout(() => toastMessage = '', 3000);
  }

  function toggleTheme() {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  }

  onMount(async () => {
    document.documentElement.setAttribute('data-theme', theme);
    await fetchEpisodes();
  });

  async function fetchEpisodes() {
    try {
      const res = await fetch(`${API_BASE}/episodes`);
      episodes = await res.json();
    } catch (err) {
      console.error("Failed to fetch episodes", err);
    }
  }

  async function toggleFeature(id) {
    try {
      const res = await fetch(`${API_BASE}/episodes/${id}/feature`, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        episodes = episodes.map(ep => ep.id === id ? data.episode : ep);
      }
    } catch (err) {
      console.error("Failed to toggle feature", err);
    }
  }

  async function generateAIHighlights(id) {
    try {
      const res = await fetch(`${API_BASE}/episodes/${id}/ai`, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        episodes = episodes.map(ep => ep.id === id ? data.episode : ep);
        if (selectedEpisode?.id === id) selectedEpisode = data.episode;
        showToast('AI Highlights generated!');
      }
    } catch (err) {
      console.error("Failed to generate AI", err);
    }
  }

  async function publishEpisode(id) {
    try {
      const res = await fetch(`${API_BASE}/episodes/${id}/publish`, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        episodes = episodes.map(ep => ep.id === id ? data.episode : ep);
        if (selectedEpisode?.id === id) selectedEpisode = null; // Close modal
        showToast('Episode published to public system!');
      }
    } catch (err) {
      console.error("Failed to publish", err);
    }
  }

  function openReviewModal(episode) {
    selectedEpisode = { ...episode };
  }
</script>

<div class="public-layout">
  <!-- Sidebar -->
  <aside class="public-sidebar">
    <div class="brand" style="cursor: pointer;">
      <div class="logo-icon">
        <div class="logo-bar"></div>
        <div class="logo-bar"></div>
        <div class="logo-bar"></div>
        <div class="logo-bar"></div>
        <div class="logo-bar"></div>
      </div>
      <div class="brand-text">
        <h2>PodSphere</h2>
        <p>Editor System</p>
      </div>
    </div>
    
    <nav class="public-nav">
      <ul>
        <li>
          <button class="active">
            <svg viewBox="0 0 24 24"><path d="M4 11v2h16v-2H4zm0-6v2h16V5H4zm0 12h16v-2H4v2z"/></svg>
            Episodes Manager
          </button>
        </li>
      </ul>
    </nav>

    <div class="premium-card" style="margin-top: auto">
      <h4>Content Editor</h4>
      <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px">Manage podcast metadata, edit titles, and curate featured lists for the main platform.</p>
    </div>
  </aside>

  <!-- Main Content -->
  <main class="public-main" style="padding: 40px 64px; position: relative;">
    <header class="main-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px;">
      <h2>Editorial Review Queue</h2>
      <div style="display: flex; gap: 16px; align-items: center;">
        <button class="btn-primary" on:click={fetchEpisodes} style="padding: 8px 16px; font-size: 13px;">Refresh Queue</button>
        <button class="btn-icon" on:click={toggleTheme} aria-label="Toggle Theme">
          {#if theme === 'light'}
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" color="#eab308"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
          {:else}
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" color="#a78bfa"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
          {/if}
        </button>
        <div class="profile-pill">
          <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&auto=format&fit=crop" alt="Editor" style="width: 36px; height: 36px; border-radius: 50%" />
          <span style="font-weight: 600">Chief Editor</span>
        </div>
      </div>
    </header>

    <section>
      <div style="background: var(--card-bg); border-radius: 24px; border: 1px solid var(--border-color); overflow: hidden;">
        <table style="width: 100%; border-collapse: collapse; text-align: left;">
          <thead>
            <tr style="border-bottom: 1px solid var(--border-color); background: rgba(0,0,0,0.02);">
              <th style="padding: 16px; font-weight: 600; width: 60px; text-align: center;">Featured</th>
              <th style="padding: 16px; font-weight: 600;">Episode</th>
              <th style="padding: 16px; font-weight: 600;">Status</th>
              <th style="padding: 16px; font-weight: 600; text-align: right;">Action</th>
            </tr>
          </thead>
          <tbody>
            {#each episodes as episode}
              <tr style="border-bottom: 1px solid var(--border-color);">
                <td style="padding: 16px; text-align: center;">
                  <button 
                    on:click={() => toggleFeature(episode.id)}
                    style="background: transparent; border: none; cursor: pointer; padding: 4px; display: inline-flex; transition: transform 0.2s"
                    on:mouseover={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                    on:mouseout={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    {#if episode.featured}
                      <svg viewBox="0 0 24 24" width="24" height="24" fill="#eab308" stroke="#eab308" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    {:else}
                      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    {/if}
                  </button>
                </td>
                <td style="padding: 16px;">
                  <div style="font-weight: 600;">{episode.title}</div>
                  <div style="color: var(--text-muted); font-size: 13px;">{episode.podcast} • {episode.duration}</div>
                </td>
                <td style="padding: 16px;">
                  <span style="padding: 4px 8px; border-radius: 12px; font-size: 12px; font-weight: 600; 
                    background: {episode.status === 'Published' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)'};
                    color: {episode.status === 'Published' ? '#10b981' : '#f59e0b'};">
                    {episode.status || 'Pending Review'}
                  </span>
                </td>
                <td style="padding: 16px; text-align: right;">
                  {#if episode.status !== 'Published'}
                    <button class="btn-primary" style="padding: 8px 16px; border-radius: 8px; background: var(--primary); border: none; cursor: pointer; color: white; font-weight: 600" on:click={() => openReviewModal(episode)}>Review</button>
                  {:else}
                    <button style="padding: 8px 16px; border-radius: 8px; background: transparent; border: 1px solid var(--border-color); cursor: pointer; color: var(--text-muted); font-weight: 600" disabled>Published</button>
                  {/if}
                </td>
              </tr>
            {/each}
            {#if episodes.length === 0}
              <tr>
                <td colspan="4" style="padding: 48px; text-align: center; color: var(--text-muted);">
                  <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" fill="none" stroke-width="1.5" style="opacity: 0.5; margin-bottom: 16px;"><path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
                  <h3 style="margin-bottom: 8px; color: var(--text-color);">Queue is empty</h3>
                  <p>No new episodes pending review. Import RSS feeds from the Admin dashboard.</p>
                </td>
              </tr>
            {/if}
          </tbody>
        </table>
      </div>
    </section>

    {#if toastMessage}
      <div style="position: fixed; bottom: 32px; right: 32px; background: var(--primary); color: white; padding: 12px 24px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); font-weight: 600; z-index: 1000; animation: slideUp 0.3s ease;">
        {toastMessage}
      </div>
    {/if}

    <!-- Review Modal -->
    {#if selectedEpisode}
      <div style="position: fixed; inset: 0; background: rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center; z-index: 100;">
        <div style="background: var(--card-bg); width: 600px; max-height: 90vh; overflow-y: auto; border-radius: 24px; padding: 32px; border: 1px solid var(--border-color);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
            <h3 style="margin: 0;">Review Episode</h3>
            <button on:click={() => selectedEpisode = null} style="background: none; border: none; color: var(--text-muted); cursor: pointer; font-size: 24px;">&times;</button>
          </div>

          <h4 style="margin: 0 0 8px 0; color: var(--text-color);">{selectedEpisode.title}</h4>
          <p style="margin: 0 0 24px 0; color: var(--text-muted); font-size: 14px;">{selectedEpisode.podcast}</p>

          <div style="margin-bottom: 24px;">
            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-muted);">Summary</label>
            <textarea style="width: 100%; height: 100px; padding: 12px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-color);">{selectedEpisode.summary}</textarea>
          </div>

          <div style="margin-bottom: 24px;">
            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--text-muted);">AI Highlights</label>
            {#if !selectedEpisode.aiHighlights || selectedEpisode.aiHighlights.length === 0}
              <div style="padding: 16px; border: 1px dashed var(--border-color); border-radius: 8px; text-align: center;">
                <p style="color: var(--text-muted); margin: 0 0 16px 0; font-size: 14px;">No highlights generated yet.</p>
                <button class="btn-primary" style="padding: 8px 16px; background: var(--primary); border: none; color: white; border-radius: 8px; cursor: pointer; font-weight: 600" on:click={() => generateAIHighlights(selectedEpisode.id)}>✨ Generate AI Highlights</button>
              </div>
            {:else}
              <div style="display: flex; flex-direction: column; gap: 12px;">
                {#each selectedEpisode.aiHighlights as hl}
                  <div style="background: var(--bg-color); padding: 12px; border-radius: 8px; border: 1px solid var(--border-color);">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                      <span style="font-weight: 600;">{hl.topic}</span>
                      <span style="color: #10b981; font-size: 12px; font-weight: 600;">{hl.confidence} match</span>
                    </div>
                    <div style="font-size: 13px; color: var(--text-muted);">{hl.start} - {hl.end}</div>
                  </div>
                {/each}
              </div>
            {/if}
          </div>

          <div style="display: flex; gap: 16px; justify-content: flex-end; margin-top: 32px; padding-top: 24px; border-top: 1px solid var(--border-color);">
            <button style="padding: 12px 24px; border-radius: 8px; background: transparent; border: 1px solid var(--border-color); color: var(--text-color); cursor: pointer; font-weight: 600" on:click={() => selectedEpisode = null}>Save Draft</button>
            <button style="padding: 12px 24px; border-radius: 8px; background: #10b981; border: none; color: white; cursor: pointer; font-weight: 600" on:click={() => publishEpisode(selectedEpisode.id)}>Approve & Publish</button>
          </div>
        </div>
      </div>
    {/if}
  </main>
</div>

<style>
  @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
</style>
