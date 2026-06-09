<template>
  <div class="public-layout" :data-theme="currentTheme">
    <aside class="public-sidebar">
      <div class="brand" @click="activeTab = 'Home'" style="cursor: pointer;" aria-label="Go to Home" role="button" tabindex="0">
        <div class="logo-icon">
          <div class="logo-bar"></div>
          <div class="logo-bar"></div>
          <div class="logo-bar"></div>
          <div class="logo-bar"></div>
          <div class="logo-bar"></div>
        </div>
        <div class="brand-text">
          <h2>PodSphere</h2>
          <p>Your world. Your stories.</p>
        </div>
      </div>

      <nav class="public-nav" aria-label="Sidebar Navigation">
        <ul>
          <li>
            <button :class="{ active: activeTab === 'Home' }" @click="activeTab = 'Home'" aria-label="Home">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
              Home
            </button>
          </li>
          <li>
            <button :class="{ active: activeTab === 'Explore' }" @click="activeTab = 'Explore'" aria-label="Explore">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 10.9c-.61 0-1.1.49-1.1 1.1s.49 1.1 1.1 1.1c.61 0 1.1-.49 1.1-1.1s-.49-1.1-1.1-1.1zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm2.19 12.19L6 18l3.81-8.19L18 6l-3.81 8.19z"/></svg>
              Explore
            </button>
          </li>
          <li>
            <button :class="{ active: activeTab === 'Search' }" @click="activeTab = 'Search'" aria-label="Search">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
              Search
            </button>
          </li>
          <li>
            <button :class="{ active: activeTab === 'Library' }" @click="activeTab = 'Library'" aria-label="Library">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/></svg>
              Library
            </button>
          </li>
          <li>
            <button :class="{ active: activeTab === 'Favorites' }" @click="activeTab = 'Favorites'" aria-label="Favorites">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              Favorites
            </button>
          </li>
          <li>
            <button :class="{ active: activeTab === 'Following' }" @click="activeTab = 'Following'" aria-label="Following">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
              Following
            </button>
          </li>
          <li>
            <button :class="{ active: activeTab === 'Downloads' }" @click="activeTab = 'Downloads'" aria-label="Downloads">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
              Downloads
            </button>
          </li>
        </ul>
      </nav>

      <div class="sidebar-playlists" style="margin-top: 24px;">
        <h3 class="section-subtitle" style="display: flex; justify-content: space-between; align-items: center; padding: 0 16px; margin-bottom: 12px; font-size: 0.8rem; color: var(--text-color); opacity: 0.6; letter-spacing: 1px;">YOUR PLAYLISTS <button class="btn-icon-small" @click="showPlaylistModal = true" style="background: transparent; border: none; color: currentColor; cursor: pointer; font-size: 1.2rem; opacity: 0.8;">+</button></h3>
        
        <div style="display: flex; flex-direction: column; gap: 4px; padding: 0 8px;">
          <a href="#" class="playlist-item" v-for="pl in playlists" :key="pl._id || pl.id" @click.prevent="activeTab = 'Library'" style="display: flex; align-items: center; padding: 8px 12px; border-radius: 8px; text-decoration: none; color: var(--text-color); transition: background 0.2s;" onmouseover="this.style.background='rgba(0,0,0,0.05)'" onmouseout="this.style.background='transparent'">
            <div class="playlist-thumb" style="width: 40px; height: 40px; border-radius: 8px; background: linear-gradient(135deg, var(--primary), var(--secondary)); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 1.2rem; margin-right: 12px; flex-shrink: 0; opacity: 0.9;">
              {{ pl.name.charAt(0).toUpperCase() }}
            </div>
            <div class="playlist-info" style="overflow: hidden; white-space: nowrap; text-overflow: ellipsis;">
              <h4 style="margin: 0; font-size: 0.95rem; font-weight: 600; text-overflow: ellipsis; overflow: hidden;">{{ pl.name }}</h4>
              <p style="margin: 0; font-size: 0.8rem; opacity: 0.6;">{{ pl.podcasts ? pl.podcasts.length : 0 }} episodes</p>
            </div>
          </a>
        </div>

        <div v-if="playlists.length === 0" style="padding: 1rem; opacity: 0.5; font-size: 0.9rem; text-align: center;">
          No playlists yet.<br/>Click + to create one.
        </div>
      </div>

      <div class="premium-card">
        <h4>👑 Go Premium</h4>
        <ul>
          <li>◎ Ad-free listening</li>
          <li>◎ Offline downloads</li>
          <li>◎ Early access to new shows</li>
        </ul>
        <button class="btn-upgrade">Upgrade Now</button>
      </div>
    </aside>

    <main class="public-main">
      <div v-if="activeTab === 'Home'">
        
        <header class="main-header">
          <div class="header-greeting">
            <h1>Good morning, Alex 👋</h1>
            <p>Discover, listen and get inspired.</p>
          </div>
          <div class="header-actions">
            <button class="btn-icon" @click="toggleTheme" aria-label="Toggle Theme">
              <svg aria-hidden="true" v-if="currentTheme === 'light'" viewBox="0 0 24 24" color="#eab308"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <svg aria-hidden="true" v-else viewBox="0 0 24 24" color="#a78bfa"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <button class="btn-icon" @click="showNotifications = true" aria-label="Notifications">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/></svg>
              <div class="badge" aria-hidden="true"></div>
            </button>
            <button class="btn-icon" @click="showAuthModal = true" aria-label="Sign In / Sign Up">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="var(--text-color)"/></svg>
            </button>
          </div>
        </header>

        <section class="hero-banner" aria-label="Featured content">
          <div class="hero-wave-wrapper" aria-hidden="true">
            <div class="smoke-overlay smoke-top"></div>
            <div class="smoke-overlay smoke-bottom"></div>
            <div class="hero-wave-container layer-1">
              <svg class="hero-sine-waves" viewBox="0 0 400 200" preserveAspectRatio="none">
                <path class="sine-wave sine-1" d="M0 100 Q 50 20, 100 100 T 200 100 T 300 100 T 400 100" fill="none" stroke="var(--primary)" stroke-width="8" />
                <path class="sine-wave sine-2" d="M0 100 Q 33.33 220, 66.66 100 T 133.33 100 T 200 100 T 266.66 100 T 333.33 100 T 400 100" fill="none" stroke="var(--secondary)" stroke-width="5" />
              </svg>
              <!-- Clone for infinite loop -->
              <svg class="hero-sine-waves" viewBox="0 0 400 200" preserveAspectRatio="none">
                <path class="sine-wave sine-1" d="M0 100 Q 50 20, 100 100 T 200 100 T 300 100 T 400 100" fill="none" stroke="var(--primary)" stroke-width="8" />
                <path class="sine-wave sine-2" d="M0 100 Q 33.33 220, 66.66 100 T 133.33 100 T 200 100 T 266.66 100 T 333.33 100 T 400 100" fill="none" stroke="var(--secondary)" stroke-width="5" />
              </svg>
            </div>

            <div class="hero-wave-container layer-2">
              <svg class="hero-sine-waves" viewBox="0 0 400 200" preserveAspectRatio="none">
                <path class="sine-wave sine-3" d="M0 100 Q 25 20, 50 100 T 100 100 T 150 100 T 200 100 T 250 100 T 300 100 T 350 100 T 400 100" fill="none" stroke="var(--primary)" stroke-width="3" />
                <path class="sine-wave sine-4" d="M0 100 Q 20 40, 40 100 T 80 100 T 120 100 T 160 100 T 200 100 T 240 100 T 280 100 T 320 100 T 360 100 T 400 100" fill="none" stroke="var(--text-color)" stroke-width="2" />
              </svg>
              <!-- Clone for infinite loop -->
              <svg class="hero-sine-waves" viewBox="0 0 400 200" preserveAspectRatio="none">
                <path class="sine-wave sine-3" d="M0 100 Q 25 20, 50 100 T 100 100 T 150 100 T 200 100 T 250 100 T 300 100 T 350 100 T 400 100" fill="none" stroke="var(--primary)" stroke-width="3" />
                <path class="sine-wave sine-4" d="M0 100 Q 20 40, 40 100 T 80 100 T 120 100 T 160 100 T 200 100 T 240 100 T 280 100 T 320 100 T 360 100 T 400 100" fill="none" stroke="var(--text-color)" stroke-width="2" />
              </svg>
            </div>

            <div class="hero-wave-container layer-3">
              <svg class="hero-sine-waves" viewBox="0 0 400 200" preserveAspectRatio="none">
                <path class="sine-wave sine-5" d="M0 100 Q 16.66 160, 33.33 100 T 66.66 100 T 100 100 T 133.33 100 T 166.66 100 T 200 100 T 233.33 100 T 266.66 100 T 300 100 T 333.33 100 T 366.66 100 T 400 100" fill="none" stroke="var(--secondary)" stroke-width="1.5" />
                <path class="sine-wave sine-6" d="M0 100 Q 12.5 -20, 25 100 T 50 100 T 75 100 T 100 100 T 125 100 T 150 100 T 175 100 T 200 100 T 225 100 T 250 100 T 275 100 T 300 100 T 325 100 T 350 100 T 375 100 T 400 100" fill="none" stroke="var(--text-color)" stroke-width="1" />
              </svg>
              <!-- Clone for infinite loop -->
              <svg class="hero-sine-waves" viewBox="0 0 400 200" preserveAspectRatio="none">
                <path class="sine-wave sine-5" d="M0 100 Q 16.66 160, 33.33 100 T 66.66 100 T 100 100 T 133.33 100 T 166.66 100 T 200 100 T 233.33 100 T 266.66 100 T 300 100 T 333.33 100 T 366.66 100 T 400 100" fill="none" stroke="var(--secondary)" stroke-width="1.5" />
                <path class="sine-wave sine-6" d="M0 100 Q 12.5 -20, 25 100 T 50 100 T 75 100 T 100 100 T 125 100 T 150 100 T 175 100 T 200 100 T 225 100 T 250 100 T 275 100 T 300 100 T 325 100 T 350 100 T 375 100 T 400 100" fill="none" stroke="var(--text-color)" stroke-width="1" />
              </svg>
            </div>
          </div>
          <div class="hero-content">
            <div class="tag-new" aria-label="Status: New">New Episode Drops</div>
            <h2>Great stories<br/>start with <span>great listeners.</span></h2>
            <p>Thousands of voices. Endless perspectives.<br/>What will you listen to today?</p>
            <div class="hero-actions" style="position: relative;">
              <button class="btn-primary pulse-button" @click="startListening" aria-label="Start Listening to Trending Podcasts">
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                Start Listening
              </button>
            </div>
          </div>
          <div class="hero-image-clipper">
            <div class="hero-image" aria-hidden="true">
            <img src="/hero-mic.png" alt="" />
            </div>
          </div>
        </section>

        <section class="categories-section">
          <div class="section-header">
            <h3>Browse Categories</h3>
          </div>
          <div class="category-row">
            <button class="category-pill" :class="{ active: selectedCategory === 'All' }" @click="selectedCategory = 'All'">
              <div class="cat-icon all"></div>
              <span>All</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'Business' }" @click="selectedCategory = 'Business'">
              <div class="cat-icon business"></div>
              <span>Business</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'Health' }" @click="selectedCategory = 'Health'">
              <div class="cat-icon health"></div>
              <span>Health</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'Technology' }" @click="selectedCategory = 'Technology'">
              <div class="cat-icon tech"></div>
              <span>Technology</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'True Crime' }" @click="selectedCategory = 'True Crime'">
              <div class="cat-icon crime"></div>
              <span>True Crime</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'Comedy' }" @click="selectedCategory = 'Comedy'">
              <div class="cat-icon comedy"></div>
              <span>Comedy</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'News' }" @click="selectedCategory = 'News'">
              <div class="cat-icon news"></div>
              <span>News</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'Lifestyle' }" @click="selectedCategory = 'Lifestyle'">
              <div class="cat-icon lifestyle"></div>
              <span>Lifestyle</span>
            </button>
            <button class="category-pill" :class="{ active: selectedCategory === 'Mystery/Horror' }" @click="selectedCategory = 'Mystery/Horror'">
              <div class="cat-icon horror"></div>
              <span>Mystery/Horror</span>
            </button>
          </div>
        </section>

        <section class="featured-section">
          <div class="featured-header">
            <h3>{{ selectedCategory === 'All' ? 'Trending This Week' : selectedCategory + ' Podcasts' }}</h3>
            <a href="#" @click.prevent="activeTab = 'Explore'">See all ></a>
          </div>
          <div v-if="loading">Loading podcasts...</div>
          <div v-else class="featured-grid">
            <article 
              class="podcast-card" 
              v-for="(podcast, idx) in filteredPodcasts" 
              :key="podcast.id"
              role="button"
              tabindex="0"
              @click="playPodcast(podcast)"
              @keydown.enter="playPodcast(podcast)"
              :aria-label="`Play ${podcast.title} by ${podcast.author}`"
            >
              <img :src="podcast.coverUrl" alt="" class="podcast-cover" aria-hidden="true" />
              <h4>{{ podcast.title }}</h4>
              <p>{{ podcast.author }}</p>
              <div class="podcast-meta">
                <span class="badge-cat" :class="idx % 2 === 0 ? 'society' : 'business'">{{ podcast.category || 'Society' }}</span>
                <div style="display: flex; gap: 8px;">
                  <button style="width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.5); color: white; border: none; cursor: pointer; transition: 0.2s;" @click="toggleFavorite(podcast, $event)" title="Toggle Favorite">
                    <svg viewBox="0 0 24 24" width="16" height="16" :fill="favorites.includes(podcast._id || podcast.id) ? 'var(--primary)' : 'none'" :stroke="favorites.includes(podcast._id || podcast.id) ? 'var(--primary)' : 'currentColor'" stroke-width="2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                  </button>
                  <button style="width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.5); color: white; border: none; cursor: pointer; transition: 0.2s;" @click="openPlaylistModal(podcast, $event)" title="Add to Playlist">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="19" r="2"/><circle cx="12" cy="12" r="2"/></svg>
                  </button>
                  <button style="width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.5); color: white; border: none; cursor: pointer; transition: 0.2s;" @click="downloadPodcast(podcast, $event)" title="Download Episode">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
                  </button>
                  <button class="btn-play" aria-hidden="true" tabindex="-1">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section class="featured-section" v-if="featuredPodcasts.length > 0" style="margin-bottom: 40px; margin-top: 40px;">
          <div class="featured-header">
            <h3 style="color: var(--primary);">⭐ Editor's Choice</h3>
          </div>
          <div class="featured-grid">
            <article 
              class="podcast-card" 
              v-for="(podcast, idx) in featuredPodcasts" 
              :key="podcast._id || podcast.id || idx"
              role="button"
              tabindex="0"
              @click="playPodcast(podcast)"
              @keydown.enter="playPodcast(podcast)"
              :aria-label="`Play ${podcast.title} by ${podcast.author}`"
              style="border: 2px solid var(--primary);"
            >
              <img :src="podcast.coverUrl" alt="" class="podcast-cover" aria-hidden="true" />
              <h4>{{ podcast.title }}</h4>
              <p>{{ podcast.author }}</p>
              <div class="podcast-meta">
                <span class="badge-cat society" style="background: var(--primary); color: var(--bg-color);">Featured</span>
                <div style="display: flex; gap: 8px;">
                  <button style="width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.5); color: white; border: none; cursor: pointer; transition: 0.2s;" @click="toggleFavorite(podcast, $event)" title="Toggle Favorite">
                    <svg viewBox="0 0 24 24" width="16" height="16" :fill="favorites.includes(podcast._id || podcast.id) ? 'var(--primary)' : 'none'" :stroke="favorites.includes(podcast._id || podcast.id) ? 'var(--primary)' : 'currentColor'" stroke-width="2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                  </button>
                  <button style="width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.5); color: white; border: none; cursor: pointer; transition: 0.2s;" @click="openPlaylistModal(podcast, $event)" title="Add to Playlist">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
                  </button>
                  <button style="width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.5); color: white; border: none; cursor: pointer; transition: 0.2s;" @click="downloadPodcast(podcast, $event)" title="Download Episode">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
                  </button>
                  <button class="btn-play" aria-hidden="true" tabindex="-1">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>
      </div>

      <div v-else-if="activeTab === 'Search'" style="padding: 40px;">
        <h2>Search</h2>
        <input 
          type="text" 
          v-model="searchQuery" 
          @input="performSearch"
          placeholder="Search podcasts, episodes, or creators..." 
          style="width: 100%; padding: 12px; font-size: 1.2rem; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-color); margin-bottom: 32px;" 
        />
        
        <div v-if="searchQuery.length < 2" style="margin-top: 40px; text-align: center; opacity: 0.5;">
          <p>Start typing to search across the entire PodSphere ecosystem.</p>
        </div>
        <div v-else-if="searchResults.length === 0" style="margin-top: 40px; text-align: center; opacity: 0.5;">
          <p>No results found for "{{ searchQuery }}".</p>
        </div>
        <div v-else class="featured-grid">
          <article 
            class="podcast-card" 
            v-for="podcast in searchResults" 
            :key="podcast._id || podcast.id"
            role="button"
            tabindex="0"
            @click="playPodcast(podcast)"
            @keydown.enter="playPodcast(podcast)"
            :aria-label="`Play ${podcast.title} by ${podcast.author}`"
          >
            <img :src="podcast.coverUrl || podcast.imageUrl" alt="" class="podcast-cover" aria-hidden="true" loading="lazy" />
            <h4>{{ podcast.title }}</h4>
            <p>{{ podcast.author }}</p>
            <div class="podcast-meta">
              <span class="badge-cat" :class="searchResults.indexOf(podcast) % 2 === 0 ? 'society' : 'business'">{{ podcast.category || 'Society' }}</span>
              <div style="display: flex; gap: 8px;">
                <button class="btn-play" aria-hidden="true" tabindex="-1">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div v-else-if="activeTab === 'Favorites'" style="padding: 40px;">
        <h2 style="font-size: 2.5rem; margin-bottom: 8px;">Your Favorites</h2>
        <p style="opacity: 0.7; margin-bottom: 32px;">All the episodes you've loved, saved in one place.</p>
        
        <div v-if="favorites.length === 0" style="margin-top: 60px; text-align: center; opacity: 0.5; padding: 60px; border: 2px dashed var(--border-color); border-radius: 16px;">
          <svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor" style="margin-bottom: 16px;"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          <p style="font-size: 1.2rem;">You haven't favorited any podcasts yet.</p>
          <button class="btn-secondary" style="margin-top: 16px;" @click="activeTab = 'Home'">Discover Episodes</button>
        </div>
        <div v-else class="featured-grid">
          <article 
            class="podcast-card" 
            v-for="podcast in [...featuredPodcasts, ...trendingPodcasts].filter(p => favorites.includes(p._id || p.id))" 
            :key="podcast._id || podcast.id"
            role="button"
            tabindex="0"
            @click="playPodcast(podcast)"
            @keydown.enter="playPodcast(podcast)"
            :aria-label="`Play ${podcast.title} by ${podcast.author}`"
          >
            <img :src="podcast.coverUrl" alt="" class="podcast-cover" aria-hidden="true" />
            <h4>{{ podcast.title }}</h4>
            <p>{{ podcast.author }}</p>
            <div class="podcast-meta">
              <div style="display: flex; gap: 8px;">
                <button style="width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.5); color: white; border: none; cursor: pointer; transition: 0.2s;" @click="toggleFavorite(podcast, $event)" title="Remove Favorite">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="var(--primary)" stroke="var(--primary)" stroke-width="2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </button>
                <button style="width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.5); color: white; border: none; cursor: pointer; transition: 0.2s;" @click="openPlaylistModal(podcast, $event)" title="Add to Playlist">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
                </button>
                <button style="width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.5); color: white; border: none; cursor: pointer; transition: 0.2s;" @click="downloadPodcast(podcast, $event)" title="Download Episode">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
                </button>
                <button class="btn-play" aria-hidden="true" tabindex="-1">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div v-else-if="activeTab === 'Library'" style="padding: 40px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px;">
          <div>
            <h2 style="font-size: 2.5rem; margin-bottom: 8px;">Your Playlists</h2>
            <p style="opacity: 0.7;">Curate your favorite episodes and share them with the world.</p>
          </div>
          <button class="btn-primary" @click="showPlaylistModal = true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="margin-right: 8px;"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
            Create Playlist
          </button>
        </div>
        
        <div v-if="playlists.length === 0" style="margin-top: 60px; text-align: center; opacity: 0.5; padding: 60px; border: 2px dashed var(--border-color); border-radius: 16px;">
          <svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor" style="margin-bottom: 16px;"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/></svg>
          <p style="font-size: 1.2rem;">You haven't created any playlists yet.</p>
          <button class="btn-secondary" style="margin-top: 16px;" @click="showPlaylistModal = true">Start Curating</button>
        </div>
        
        <div v-else style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 32px;">
          <div v-for="playlist in playlists" :key="playlist._id" style="background: var(--card-bg); border-radius: 16px; border: 1px solid var(--border-color); overflow: hidden; display: flex; flex-direction: column; transition: transform 0.3s ease, box-shadow 0.3s ease; box-shadow: 0 4px 6px rgba(0,0,0,0.1);" onmouseover="this.style.transform='translateY(-4px)'; this.style.boxShadow='0 12px 24px rgba(0,0,0,0.2)';" onmouseout="this.style.transform='none'; this.style.boxShadow='0 4px 6px rgba(0,0,0,0.1)';">
            <div style="height: 120px; background: linear-gradient(135deg, var(--primary), #a78bfa); display: flex; align-items: center; justify-content: center; position: relative;">
              <h3 style="color: white; font-size: 3rem; font-weight: bold; opacity: 0.3; position: absolute;">{{ playlist.name.charAt(0).toUpperCase() }}</h3>
            </div>
            
            <div style="padding: 24px; flex: 1; display: flex; flex-direction: column;">
              <div style="margin-bottom: 16px;">
                <input v-model="playlist.name" @blur="updatePlaylistData(playlist._id, playlist.name)" style="background: transparent; border: none; border-bottom: 2px solid transparent; color: var(--text-color); font-size: 1.5rem; font-weight: bold; width: 100%; outline: none; transition: 0.2s;" onfocus="this.style.borderBottomColor='var(--primary)'" onblur="this.style.borderBottomColor='transparent'" />
                <div style="display: flex; gap: 8px; align-items: center; margin-top: 8px;">
                  <span class="badge-cat" style="background: rgba(167, 139, 250, 0.2); color: #a78bfa; padding: 4px 8px; border-radius: 4px; font-size: 0.75rem;">{{ playlist.category }}</span>
                  <span style="opacity: 0.6; font-size: 0.85rem;">• {{ playlist.podcasts ? playlist.podcasts.length : 0 }} items</span>
                </div>
              </div>
              
              <div v-if="!playlist.podcasts || playlist.podcasts.length === 0" style="opacity: 0.5; font-size: 0.9rem; margin-top: 16px; margin-bottom: 24px; text-align: center; padding: 24px 0;">
                No episodes added yet.
              </div>
              <div v-else style="display: flex; flex-direction: column; gap: 8px; max-height: 200px; overflow-y: auto; padding-right: 8px; margin-bottom: 24px;">
                <div v-for="pod in playlist.podcasts" :key="pod._id" style="display: flex; align-items: center; justify-content: space-between; background: rgba(0,0,0,0.1); padding: 8px 12px; border-radius: 8px;">
                  <div style="display: flex; align-items: center; gap: 12px; overflow: hidden;">
                    <img :src="pod.coverUrl" style="width: 32px; height: 32px; border-radius: 4px; object-fit: cover; flex-shrink: 0;" />
                    <div style="overflow: hidden; white-space: nowrap; text-overflow: ellipsis;">
                      <h5 style="margin: 0; font-size: 0.9rem; overflow: hidden; text-overflow: ellipsis;">{{ pod.title }}</h5>
                      <p style="margin: 0; opacity: 0.7; font-size: 0.75rem; overflow: hidden; text-overflow: ellipsis;">{{ pod.author }}</p>
                    </div>
                  </div>
                  <button @click="removePlaylistPodcast(playlist._id, pod._id)" style="background: transparent; border: none; color: var(--text-color); opacity: 0.3; cursor: pointer; padding: 4px; border-radius: 50%;" onmouseover="this.style.opacity='1'; this.style.background='rgba(239, 68, 68, 0.2)'; this.style.color='#ef4444';" onmouseout="this.style.opacity='0.3'; this.style.background='transparent'; this.style.color='var(--text-color)';">✕</button>
                </div>
              </div>

              <div style="margin-top: auto; border-top: 1px solid var(--border-color); padding-top: 16px; display: flex; justify-content: flex-end;">
                <button @click="removePlaylist(playlist._id)" style="background: transparent; color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3); padding: 6px 12px; border-radius: 6px; cursor: pointer; transition: 0.2s; font-size: 0.9rem; font-weight: 500;" onmouseover="this.style.background='#ef4444'; this.style.color='white';" onmouseout="this.style.background='transparent'; this.style.color='#ef4444';">Delete Playlist</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'Explore'" style="padding: 40px;">
        <div style="margin-bottom: 40px;">
          <h2 style="font-size: 2.5rem; margin-bottom: 8px;">Explore Categories</h2>
          <p style="opacity: 0.7;">Discover amazing content tailored to your interests.</p>
        </div>

        <div v-if="Object.keys(podcastsByCategory).length === 0" style="margin-top: 60px; text-align: center; opacity: 0.5;">
          <p>No content available yet. Check back later!</p>
        </div>
        
        <div v-else style="display: flex; flex-direction: column; gap: 48px;">
          <section v-for="(podcasts, category) in podcastsByCategory" :key="category">
            <h3 style="font-size: 1.5rem; margin-bottom: 16px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px;">{{ category }} <span style="font-size: 0.9rem; opacity: 0.5; font-weight: normal; margin-left: 8px;">{{ podcasts.length }} episodes</span></h3>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 24px;">
              <article 
                class="podcast-card" 
                v-for="(podcast, idx) in podcasts" 
                :key="podcast._id || podcast.id"
                role="button"
                tabindex="0"
                @click="playPodcast(podcast)"
                @keydown.enter="playPodcast(podcast)"
                :aria-label="`Play ${podcast.title} by ${podcast.author}`"
              >
                <img :src="podcast.coverUrl" alt="" class="podcast-cover" aria-hidden="true" />
                <h4>{{ podcast.title }}</h4>
                <p>{{ podcast.author }}</p>
                <div class="podcast-meta">
                  <span class="badge-cat" :class="idx % 2 === 0 ? 'society' : 'business'" v-if="!podcast.category">{{ podcast.category || 'Society' }}</span>
                  <div style="display: flex; gap: 8px; margin-left: auto;">
                    <button style="width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.5); color: white; border: none; cursor: pointer; transition: 0.2s;" @click="toggleFavorite(podcast, $event)" title="Toggle Favorite">
                      <svg viewBox="0 0 24 24" width="16" height="16" :fill="favorites.includes(podcast._id || podcast.id) ? 'var(--primary)' : 'none'" :stroke="favorites.includes(podcast._id || podcast.id) ? 'var(--primary)' : 'currentColor'" stroke-width="2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    </button>
                    <button style="width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.5); color: white; border: none; cursor: pointer; transition: 0.2s;" @click="openPlaylistModal(podcast, $event)" title="Add to Playlist">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="19" r="2"/><circle cx="12" cy="12" r="2"/></svg>
                    </button>
                    <button style="width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.5); color: white; border: none; cursor: pointer; transition: 0.2s;" @click="downloadPodcast(podcast, $event)" title="Download Episode">
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
                    </button>
                    <button class="btn-play" aria-hidden="true" tabindex="-1">
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </section>
        </div>
      </div>

      <div v-else style="padding: 40px;">
        <h2>{{ activeTab }}</h2>
        <div style="margin-top: 40px; text-align: center; opacity: 0.5;">
          <p>Your saved content will appear here.</p>
        </div>
      </div>
    </main>

    <!-- Persistent Player -->
    <section class="floating-player" v-if="currentPlaying" aria-label="Audio Player">
      <div class="player-left">
        <img :src="currentPlaying.coverUrl" alt="" aria-hidden="true" :class="{ 'spin': isPlaying }" />
        <div class="player-info">
          <h4>{{ currentPlaying.title }}</h4>
          <p>{{ currentPlaying.author }} <svg aria-hidden="true" class="verified-icon" viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l1.5-1.5 2.6 2.6 6.4-6.4 1.5 1.5-7.9 7.9z"/></svg></p>
        </div>
      </div>
      <div class="player-center">
        <div class="player-controls">
          <button class="ctrl-btn" @click="skipBackward" aria-label="Skip backward 15 seconds" title="Skip Backward 15s">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/><text x="12" y="16" font-size="6" text-anchor="middle" font-weight="bold">15</text></svg>
          </button>
          <button class="ctrl-btn" aria-label="Previous track" title="Previous Track">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
          </button>
          <button class="ctrl-play" @click="togglePlay" :aria-label="isPlaying ? 'Pause' : 'Play'">
            <svg aria-hidden="true" v-if="isPlaying" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            <svg aria-hidden="true" v-else viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </button>
          <button class="ctrl-btn" aria-label="Next track" title="Next Track">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
          </button>
          <button class="ctrl-btn" @click="skipForward" aria-label="Skip forward 15 seconds" title="Skip Forward 15s">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5V1l5 5-5 5V7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6h2c0 4.42-3.58 8-8 8s-8-3.58-8-8 3.58-8 8-8z"/><text x="12" y="16" font-size="6" text-anchor="middle" font-weight="bold">15</text></svg>
          </button>
        </div>
        <div class="progress-container">
          <span aria-hidden="true">{{ currentTimeDisplay }}</span>
          <div class="progress-bar" role="slider" aria-label="Seek time" :aria-valuenow="progress" aria-valuemin="0" aria-valuemax="100" tabindex="0">
            <div class="progress-fill" :style="{ width: progress + '%' }"></div>
            <div class="progress-thumb" :style="{ left: progress + '%' }"></div>
          </div>
          <span aria-hidden="true">{{ durationDisplay }}</span>
        </div>
      </div>
      <div class="player-right">
        <!-- Audio/Video Toggle -->
        <button v-if="hasVideoTrack" class="ctrl-btn" @click="isVideoMode = !isVideoMode" aria-label="Toggle Video Mode" title="Toggle Video/Audio Mode" style="font-size: 12px; font-weight: 700; border: 1px solid var(--border-color); border-radius: 4px; padding: 4px 8px; margin-right: 8px; color: var(--text-color);">
          {{ isVideoMode ? 'Video' : 'Audio Only' }}
        </button>

        <button class="ctrl-btn" @click="cyclePlaybackSpeed" aria-label="Playback speed" title="Playback Speed" style="font-weight: 800; font-size: 14px; width: 44px; color: var(--text-color);">
          {{ playbackSpeed }}x
        </button>
        <button class="ctrl-btn" @click="toggleMute" :aria-label="isMuted ? 'Unmute' : 'Mute'" :title="isMuted ? 'Unmute (M)' : 'Mute (M)'">
          <svg aria-hidden="true" v-if="!isMuted" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
          <svg aria-hidden="true" v-else viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
        </button>
        <div class="volume-bar" role="slider" aria-label="Volume" :aria-valuenow="isMuted ? 0 : 70" aria-valuemin="0" aria-valuemax="100" tabindex="0">
          <div class="volume-fill" :style="{ width: isMuted ? '0%' : '70%' }"></div>
        </div>
        <button class="ctrl-btn" aria-label="Queue">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/></svg>
        </button>
        <button class="ctrl-btn" @click="toggleFullScreen" aria-label="Full screen" title="Full Screen (F)" v-if="isVideoMode">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>
        </button>
        <button class="ctrl-btn" @click="closePlayer" aria-label="Exit Player" style="margin-left: 8px; color: #ef4444;" title="Close Player">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="currentColor"/></svg>
        </button>
      </div>
    </section>
  
    <!-- Modals -->

    <div class="modal-overlay" v-if="showAuthModal" @click.self="showAuthModal = false">
      <div class="modal-content auth-modal">
        <h2>Welcome to PodSphere</h2>
        <p>Sign in to save favorites, create playlists, and upload your own podcasts.</p>
        <button class="btn-primary" style="width: 100%; margin-top: 24px; justify-content: center;">Continue with Google</button>
        <button class="btn-primary" style="width: 100%; margin-top: 12px; justify-content: center; background: var(--text-color); color: var(--bg-color);">Continue with Email</button>
      </div>
    </div>

    <div class="modal-overlay" v-if="showNotifications" @click.self="showNotifications = false" style="align-items: flex-start; justify-content: flex-end;">
      <div class="modal-content notif-modal">
        <div class="notif-header">
          <h3>Notifications</h3>
          <button @click="showNotifications = false" class="btn-icon" style="width:32px;height:32px;border:none;box-shadow:none;">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--text-color)" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="notif-list">
          <div class="notif-item">
            <div class="notif-icon">🔥</div>
            <div class="notif-text">
              <p><strong>New Episode</strong> from Lex Fridman</p>
              <span>2 hours ago</span>
            </div>
          </div>
          <div class="notif-item">
            <div class="notif-icon">👑</div>
            <div class="notif-text">
              <p>Your Premium trial expires in 3 days.</p>
              <span>1 day ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  <!-- Functional Media Player (Hidden for Audio, PiP for Video) -->
    <video 
      id="global-media-player" 
      :class="{ 'pip-video': isVideoMode }"
      v-show="isVideoMode"
      :controls="isFullScreen"
    ></video>
  </div>

  <div v-if="showPlaylistModal" class="modal-overlay" @click.self="showPlaylistModal = false">
    <div class="modal-content">
      <h2>Add to Playlist</h2>
      <p style="opacity: 0.7; margin-bottom: 24px;">Select a playlist or create a new one for this podcast.</p>
      
      <div v-if="playlists.length > 0" style="margin-bottom: 24px; display: flex; flex-direction: column; gap: 8px;">
        <button v-for="pl in playlists" :key="pl._id" @click="addToPlaylist(pl._id)" class="btn-secondary" style="width: 100%; text-align: left; padding: 12px; display: flex; justify-content: space-between;">
          <span>{{ pl.name }}</span>
          <span style="opacity: 0.5;">{{ pl.podcasts.length }} items</span>
        </button>
      </div>

      <div style="border-top: 1px solid var(--border-color); padding-top: 24px;">
        <h4 style="margin-bottom: 12px;">Create New Playlist</h4>
        <input v-model="newPlaylistName" placeholder="E.g., Tech Commute" style="width: 100%; padding: 12px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-color); color: var(--text-color); margin-bottom: 12px;" />
        <div style="display: flex; gap: 12px;">
          <button class="btn-secondary" style="flex: 1;" @click="showPlaylistModal = false">Cancel</button>
          <button class="btn-primary" style="flex: 1;" @click="createNewPlaylist">Create & Add</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch, onUnmounted } from 'vue';
import { PublicApi } from './api/publicApi';

const currentTheme = ref('light');
const toggleTheme = () => { currentTheme.value = currentTheme.value === 'light' ? 'dark' : 'light'; };
const selectedCategory = ref('All');
const filteredPodcasts = computed(() => {
  if (selectedCategory.value === 'All') return trendingPodcasts.value;
  const allPods = [...featuredPodcasts.value, ...trendingPodcasts.value];
  return allPods.filter(p => p.category === selectedCategory.value);
});

const podcastsByCategory = computed(() => {
  const allPods = [...featuredPodcasts.value, ...trendingPodcasts.value];
  const groups: Record<string, any[]> = {};
  allPods.forEach(p => {
    const cat = p.category || 'Other';
    if (!groups[cat]) groups[cat] = [];
    if (!groups[cat].find(existing => (existing._id || existing.id) === (p._id || p.id))) {
      groups[cat].push(p);
    }
  });
  return groups;
});
const activeTab = ref('Home');
const trendingPodcasts = ref<any[]>([]);
const featuredPodcasts = ref<any[]>([]);
const loading = ref(true);
const showAuthModal = ref(false);
const showNotifications = ref(false);
const searchQuery = ref('');
const searchResults = ref([]);
const selectedPodcast = ref(null);

const openPodcast = async (podcast) => {
  // If we had a real backend running reliably, we would fetch details:
  // const res = await fetch('/api/public/podcasts/' + podcast.id);
  // selectedPodcast.value = await res.json();
  
  // For now, inject dummy data structure to avoid crashes
  selectedPodcast.value = {
    ...podcast,
    episodes: [
      { originalEditorId: 'e1', title: 'Audio Episode: The Beginning', duration: '45:12', publishedDate: new Date(), audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
      { originalEditorId: 'e2', title: 'Video Episode: Big Buck Bunny', duration: '09:56', publishedDate: new Date(), audioUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' }
    ]
  };
  activeTab.value = 'PodcastDetail';
};

const playPodcast = (podcast: any) => {
  currentPlaying.value = podcast;
  
  // Inject a dummy video episode for testing if the backend podcast has no episodes yet
  if (!podcast.episodes || podcast.episodes.length === 0) {
    podcast.episodes = [{
      title: 'System Integration Test (Video)',
      duration: '09:56',
      audioUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
    }];
  }

  if (podcast.episodes && podcast.episodes.length > 0) {
    playEpisode(podcast.episodes[0]);
  }
};

const playEpisode = (ep) => {
  const player = document.getElementById('global-media-player') as HTMLVideoElement;
  if (player) {
    player.src = ep.audioUrl;
    player.playbackRate = playbackSpeed.value;
    player.play();
    isPlaying.value = true;
    hasVideoTrack.value = ep.audioUrl.endsWith('.mp4');
    isVideoMode.value = hasVideoTrack.value;
  }
  isMiniPlayerVisible.value = true;
};

const performSearch = async () => {
  if (searchQuery.value.length < 2) {
    searchResults.value = [];
    return;
  }
  
  // Combine all available podcasts to search through
  const allPods = [...featuredPodcasts.value, ...trendingPodcasts.value];
  
  // Deduplicate by ID
  const uniquePods = Array.from(new Set(allPods.map(p => p._id || p.id)))
    .map(id => allPods.find(p => (p._id || p.id) === id));
    
  const query = searchQuery.value.toLowerCase();
  
  searchResults.value = uniquePods.filter(p => 
    (p.title && p.title.toLowerCase().includes(query)) || 
    (p.author && p.author.toLowerCase().includes(query)) ||
    (p.category && p.category.toLowerCase().includes(query))
  );
};
const showHeroOptions = ref(false);
const isMiniPlayerVisible = ref(false);

// Player State
const currentPlaying = ref<any>(null);
const isPlaying = ref(false);
const isMuted = ref(false);
const progress = ref(0);
const currentTimeDisplay = ref('0:00');
const durationDisplay = ref('0:00');
const playbackSpeed = ref(1);
const isVideoMode = ref(false);
const hasVideoTrack = ref(false);
const isFullScreen = ref(false);

const favorites = ref<string[]>([]);
const playlists = ref<any[]>([]);
const showPlaylistModal = ref(false);
const activePodcastForPlaylist = ref<any>(null);
const newPlaylistName = ref('');

const toggleFavorite = async (podcast: any, event?: Event) => {
  if (event) event.stopPropagation();
  const id = podcast._id || podcast.id;
  try {
    const res = await PublicApi.toggleFavorite(id);
    if (res.success) {
      if (res.isFavorite) favorites.value.push(id);
      else favorites.value = favorites.value.filter(fid => fid !== id);
    }
  } catch(e) { console.error(e) }
};

const downloadPodcast = (podcast: any, event: Event) => {
  event.stopPropagation();
  if (podcast.audioUrl) {
    const link = document.createElement('a');
    link.href = podcast.audioUrl;
    link.download = `${podcast.title}.mp3`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Fallback UI toast if needed
    console.log(`Downloading ${podcast.title}...`);
  }
};

const openPlaylistModal = (podcast: any, event: Event) => {
  event.stopPropagation();
  activePodcastForPlaylist.value = podcast;
  showPlaylistModal.value = true;
};

const addToPlaylist = async (playlistId: string) => {
  if (!activePodcastForPlaylist.value) return;
  const id = activePodcastForPlaylist.value._id || activePodcastForPlaylist.value.id;
  try {
    await PublicApi.addToPlaylist(playlistId, id);
    const data = await PublicApi.getPlaylists();
    playlists.value = data;
    showPlaylistModal.value = false;
    activePodcastForPlaylist.value = null;
  } catch(e) { console.error(e) }
};

const createNewPlaylist = async () => {
  if (!newPlaylistName.value) return;
  if (!activePodcastForPlaylist.value) return;
  const id = activePodcastForPlaylist.value._id || activePodcastForPlaylist.value.id;
  try {
    await PublicApi.createPlaylist(newPlaylistName.value, 'General', id);
    newPlaylistName.value = '';
    const data = await PublicApi.getPlaylists();
    playlists.value = data;
    showPlaylistModal.value = false;
    activePodcastForPlaylist.value = null;
  } catch(e) { console.error(e) }
};

const removePlaylistPodcast = async (playlistId: string, podcastId: string) => {
  try {
    await PublicApi.removePodcastFromPlaylist(playlistId, podcastId);
    const data = await PublicApi.getPlaylists();
    playlists.value = data;
  } catch(e) { console.error(e) }
};

const updatePlaylistData = async (playlistId: string, newName: string) => {
  try {
    await PublicApi.updatePlaylist(playlistId, newName, 'General');
    const data = await PublicApi.getPlaylists();
    playlists.value = data;
  } catch(e) { console.error(e) }
};

const removePlaylist = async (playlistId: string) => {
  try {
    await PublicApi.deletePlaylist(playlistId);
    const data = await PublicApi.getPlaylists();
    playlists.value = data;
  } catch(e) { console.error(e) }
};

const cyclePlaybackSpeed = () => {
  const speeds = [1, 1.2, 1.5, 2];
  const idx = speeds.indexOf(playbackSpeed.value);
  playbackSpeed.value = speeds[(idx + 1) % speeds.length];
  const player = document.getElementById('global-media-player') as HTMLVideoElement;
  if (player) player.playbackRate = playbackSpeed.value;
};

const closePlayer = () => {
  const player = document.getElementById('global-media-player') as HTMLVideoElement;
  if (player) {
    player.pause();
    player.currentTime = 0;
  }
  isPlaying.value = false;
  isVideoMode.value = false;
  isMiniPlayerVisible.value = false;
  currentPlaying.value = null;
};

const formatTime = (secs: number) => {
  if (!secs || isNaN(secs)) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

const handleKeydown = (e: KeyboardEvent) => {
  // Ignore if user is typing in an input
  if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
  
  if (currentPlaying.value) {
    const player = document.getElementById('global-media-player') as HTMLVideoElement;
    if (!player) return;
    
    switch(e.code) {
      case 'Space':
        e.preventDefault();
        togglePlay();
        break;
      case 'KeyM':
        e.preventDefault();
        player.muted = !player.muted;
        break;
      case 'KeyF':
        e.preventDefault();
        if (isVideoMode.value) toggleFullScreen();
        break;
      case 'Escape':
        e.preventDefault();
        closePlayer();
        break;
    }
  }
};

onMounted(async () => {
  document.addEventListener('keydown', handleKeydown);
  document.body.setAttribute('data-theme', currentTheme.value);
  
  const player = document.getElementById('global-media-player') as HTMLVideoElement;
  if (player) {
    player.addEventListener('timeupdate', () => {
      if (player.duration) {
        progress.value = (player.currentTime / player.duration) * 100;
        currentTimeDisplay.value = formatTime(player.currentTime);
        durationDisplay.value = formatTime(player.duration);
      }
    });
    player.addEventListener('ended', () => { isPlaying.value = false; });
  }

  document.addEventListener('fullscreenchange', () => {
    isFullScreen.value = !!document.fullscreenElement;
  });

  try {
    const data = await PublicApi.getHomeFeed();
    if (data.trending) {
      trendingPodcasts.value = data.trending;
    }
    if (data.featured) {
      featuredPodcasts.value = data.featured;
    }
  } catch (error) {
    console.error("Failed to load home feed", error);
  } finally {
    loading.value = false;
  }
});

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown);
});

watch(currentTheme, (newTheme) => {
  document.body.setAttribute('data-theme', newTheme);
});

const startListening = () => {
  if (trendingPodcasts.value.length > 0) {
    playPodcast(trendingPodcasts.value[0]);
  }
};

const togglePlay = () => {
  const player = document.getElementById('global-media-player') as HTMLVideoElement;
  if (player) {
    if (isPlaying.value) player.pause();
    else player.play();
  }
  isPlaying.value = !isPlaying.value;
};

const skipForward = () => {
  const player = document.getElementById('global-media-player') as HTMLVideoElement;
  if (player) player.currentTime += 15;
};

const skipBackward = () => {
  const player = document.getElementById('global-media-player') as HTMLVideoElement;
  if (player) player.currentTime = Math.max(player.currentTime - 15, 0);
};

const toggleMute = () => {
  const player = document.getElementById('global-media-player') as HTMLVideoElement;
  isMuted.value = !isMuted.value;
  if (player) player.muted = isMuted.value;
};

const toggleFullScreen = () => {
  const player = document.getElementById('global-media-player') as HTMLVideoElement;
  if (player && isVideoMode.value) {
    if (player.requestFullscreen) {
      player.requestFullscreen();
    } else if ((player as any).webkitRequestFullscreen) {
      (player as any).webkitRequestFullscreen();
    }
  }
};
</script>

<style>
/* Accessibility Focus States */
*:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}
button:focus-visible, .podcast-card:focus-visible, .progress-bar:focus-visible, .volume-bar:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 4px;
  border-radius: 4px;
}

/* Main */
.public-main { 
  flex: 1; 
  overflow-y: auto; 
  padding: 40px 64px 140px 64px; 
  background-color: var(--bg-color);
}

/* Header */
.main-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
}
.header-greeting h1 {
  font-size: 32px;
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 6px;
  color: var(--text-color);
}
.header-greeting p {
  font-size: 15px;
  color: var(--text-muted);
  font-weight: 500;
}
.header-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}
.btn-icon {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 50%;
  width: 44px;
  height: 44px;
  cursor: pointer;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.02);
}
.btn-icon svg { width: 20px; height: 20px; fill: none; stroke: var(--text-color); stroke-width: 2; }
.badge {
  position: absolute;
  top: 10px;
  right: 12px;
  width: 8px;
  height: 8px;
  background-color: var(--primary);
  border-radius: 50%;
  border: 2px solid var(--card-bg);
}
.profile-pill {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--card-bg);
  padding: 6px 20px 6px 6px;
  border-radius: 40px;
  border: 1px solid var(--border-color);
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0,0,0,0.02);
  transition: all 0.2s ease;
}
.profile-pill:hover {
  box-shadow: 0 6px 16px rgba(0,0,0,0.05);
}
.profile-pill img {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
}
.profile-pill span {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-color);
}

/* Hero */
.hero-banner {
  background: var(--hero-gradient);
  border-radius: 32px;
  padding: 56px 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 56px;
  position: relative;
  overflow: visible; /* FIXED overflow to allow dropdown */
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
  border: 1px solid rgba(255,255,255,0.6);
  box-shadow: 0 20px 40px rgba(139,92,246,0.05);
}

.hero-image-clipper {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  border-radius: 32px;
  overflow: hidden;
  z-index: 1;
  pointer-events: none;
}

[data-theme='dark'] .hero-wave-wrapper {
  opacity: 0.8 !important;
}

[data-theme='dark'] .hero-image::before {
  content: '';
  position: absolute;
  top: -10%; left: -10%; right: -10%; bottom: -10%;
  background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 60%);
  z-index: -1;
  pointer-events: none;
}
.hero-content {
  max-width: 540px;
  z-index: 2;
}
.tag-new {
  display: inline-block;
  background: var(--card-bg);
  color: var(--primary);
  font-size: 11px;
  font-weight: 800;
  padding: 8px 16px;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  margin-bottom: 28px;
  box-shadow: 0 4px 12px rgba(139,92,246,0.08);
}
.hero-content h2 {
  font-size: 56px;
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.05;
  color: var(--text-color);
  margin-bottom: 20px;
}
.hero-content h2 span {
  color: var(--primary);
}
.hero-content p {
  font-size: 16px;
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 40px;
}
.hero-actions {
  display: flex;
  gap: 16px;
  align-items: center;
}
.btn-primary {
  background-color: var(--primary);
  color: var(--bg-color);
  border: none;
  border-radius: 40px;
  padding: 16px 32px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 8px 24px rgba(139,92,246,0.3);
  transition: all 0.2s;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(139,92,246,0.4);
}
.btn-circle {
  width: 52px;
  height: 52px;
  background: var(--card-bg);
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
  transition: all 0.2s;
}
.btn-circle:hover {
  transform: scale(1.05);
}
.btn-circle svg { width: 22px; height: 22px; fill: var(--primary); }
.hero-wave {
  display: flex;
  align-items: center;
  gap: 3px;
  height: 20px;
}
.hero-wave-bar {
  width: 3px;
  border-radius: 3px;
  background: var(--primary);
  animation: heroSoundwave 0.6s ease-in-out infinite alternate;
}
.hero-wave-bar:nth-child(1) { animation-delay: 0.1s; height: 8px; }
.hero-wave-bar:nth-child(2) { animation-delay: 0.3s; height: 16px; }
.hero-wave-bar:nth-child(3) { animation-delay: 0.0s; height: 20px; }
.hero-wave-bar:nth-child(4) { animation-delay: 0.2s; height: 12px; }

@keyframes heroSoundwave {
  0% { height: 6px; }
  100% { height: 20px; }
}

.hero-image {
  position: absolute;
  right: 20px;
  bottom: -40px;
  z-index: 2;
}

@keyframes heroFloat {
  0% { transform: translateY(0); filter: drop-shadow(0 20px 30px rgba(139,92,246,0.2)); }
  50% { transform: translateY(-15px); filter: drop-shadow(0 30px 40px rgba(139,92,246,0.4)); }
  100% { transform: translateY(0); filter: drop-shadow(0 20px 30px rgba(139,92,246,0.2)); }
}

.hero-image img {
  height: 440px;
  object-fit: contain;
  mix-blend-mode: multiply;
  animation: heroFloat 6s ease-in-out infinite;
}
.hero-wave-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 1;
  pointer-events: none;
  opacity: 0.4;
  border-radius: 32px;
  mask-image: radial-gradient(ellipse at center, black 20%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at center, black 20%, transparent 70%);
}
.hero-wave-container {
  display: flex;
  position: absolute;
  top: 0; left: 0;
  width: 200%;
  height: 100%;
  align-items: center;
}
.layer-1 { animation: waveScroll 25s linear infinite; }
.layer-2 { animation: waveScroll 15s linear infinite reverse; }
.layer-3 { animation: waveScroll 8s linear infinite; }
.hero-sine-waves {
  width: 50%;
  height: 70%;
  flex-shrink: 0;
  filter: drop-shadow(0 0 12px var(--primary)) drop-shadow(0 0 24px var(--secondary));
}
@keyframes waveScroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.sine-wave {
  stroke-linecap: round;
  transform-origin: 50% 50%;
  transform-box: fill-box;
}

/* Smoke Overlay */
.smoke-overlay {
  position: absolute;
  left: 0;
  width: 200%;
  height: 40%;
  background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg"><filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="0.005" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noiseFilter)"/></svg>');
  opacity: 0.5;
  mix-blend-mode: normal;
  pointer-events: none;
  z-index: 2;
  filter: blur(8px) contrast(150%) invert(1);
}
[data-theme='dark'] .smoke-overlay {
  opacity: 0.3;
  mix-blend-mode: overlay;
  filter: blur(8px) contrast(150%);
}
.smoke-top {
  top: -10%;
  animation: waveScroll 35s linear infinite reverse;
  mask-image: linear-gradient(to bottom, black 0%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, black 0%, transparent 100%);
}
.smoke-bottom {
  bottom: -10%;
  animation: waveScroll 40s linear infinite;
  mask-image: linear-gradient(to top, black 0%, transparent 100%);
  -webkit-mask-image: linear-gradient(to top, black 0%, transparent 100%);
}
.sine-1 {
  opacity: 0.3; filter: blur(6px);
  animation: bounceScale 2.3s ease-in-out infinite alternate;
}
.sine-2 {
  opacity: 0.6; filter: blur(2px);
  animation: bounceScale 1.7s ease-in-out infinite alternate-reverse;
}
.sine-3 {
  opacity: 0.9;
  animation: bounceScale 1.1s ease-in-out infinite alternate;
}
.sine-4 {
  opacity: 0.8;
  animation: bounceScale 0.7s ease-in-out infinite alternate-reverse;
}
.sine-5 {
  opacity: 0.7;
  animation: bounceScale 0.9s ease-in-out infinite alternate;
}
.sine-6 {
  opacity: 0.9;
  animation: bounceScale 1.4s ease-in-out infinite alternate-reverse;
}
@keyframes bounceScale {
  0% { transform: scaleY(0.4); animation-timing-function: cubic-bezier(0.8, 0, 0.2, 1); }
  100% { transform: scaleY(1.4); animation-timing-function: cubic-bezier(0.8, 0, 0.2, 1); }
}

/* Categories */
.categories-section {
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
}
.section-header {
  margin-bottom: 28px;
}
.section-header h3 {
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.02em;
}
.category-row {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding-bottom: 12px;
  margin-bottom: 56px;
}
.category-row::-webkit-scrollbar { 
  height: 6px; 
}
.category-row::-webkit-scrollbar-track { 
  background: transparent; 
}
.category-row::-webkit-scrollbar-thumb { 
  background: var(--border-color); 
  border-radius: 4px;
}
.category-row::-webkit-scrollbar-thumb:hover { 
  background: var(--primary); 
}
.category-pill {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--card-bg);
  padding: 8px 24px 8px 8px;
  border-radius: 40px;
  cursor: pointer;
  white-space: nowrap;
  border: 1px solid var(--border-color);
  box-shadow: 0 4px 12px rgba(0,0,0,0.02);
  transition: all 0.2s ease;
}
.category-pill:hover { 
  transform: translateY(-2px); 
  box-shadow: 0 8px 24px rgba(0,0,0,0.04);
  border-color: var(--border-color-hover);
}
.cat-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}
.cat-icon::before { transition: all 0.2s; display: inline-block; }

.cat-icon.all { background: var(--primary-light); color: var(--primary); }
.cat-icon.all::before { content: '⌘'; }
.category-pill:hover .cat-icon.all::before { content: '✨'; animation: spinAnim 4s linear infinite; }

.cat-icon.business { background: #e0f0e8; }
.cat-icon.business::before { content: '💼'; }
.category-pill:hover .cat-icon.business::before { content: '💸'; animation: bounceAnim 2s infinite alternate; }

.cat-icon.health { background: #ffe0e8; }
.cat-icon.health::before { content: '❤️'; }
.category-pill:hover .cat-icon.health::before { content: '💓'; animation: heartbeatAnim 2s infinite; }

.cat-icon.tech { background: #e0e8ff; }
.cat-icon.tech::before { content: '💻'; }
.category-pill:hover .cat-icon.tech::before { content: '⚙️'; animation: spinAnim 4s linear infinite; }

.cat-icon.crime { background: #f0e0f0; }
.cat-icon.crime::before { content: '🔍'; }
.category-pill:hover .cat-icon.crime::before { content: '🕵️'; animation: pulseAnim 3s infinite; }

.cat-icon.comedy { background: #fff0e0; }
.cat-icon.comedy::before { content: '😄'; }
.category-pill:hover .cat-icon.comedy::before { content: '😂'; animation: shakeAnim 1.5s infinite; }

.cat-icon.news { background: #e0f0ff; }
.cat-icon.news::before { content: '📰'; }
.category-pill:hover .cat-icon.news::before { content: '📡'; animation: pulseAnim 2s infinite; }

.cat-icon.lifestyle { background: #f0f0e0; }
.cat-icon.lifestyle::before { content: '☕'; }
.category-pill:hover .cat-icon.lifestyle::before { content: '🛋️'; animation: shakeAnim 2.5s infinite; }

.cat-icon.horror { background: #e0d0e8; }
.cat-icon.horror::before { content: '👻'; }
.category-pill:hover .cat-icon.horror::before { content: '🦇'; animation: pulseAnim 2s infinite; }

@keyframes spinAnim { 100% { transform: rotate(360deg); } }
@keyframes bounceAnim { 0% { transform: translateY(0); } 100% { transform: translateY(-4px); } }
@keyframes heartbeatAnim { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.2); } }
@keyframes shakeAnim { 0%, 100% { transform: rotate(0); } 25% { transform: rotate(-10deg); } 75% { transform: rotate(10deg); } }
@keyframes pulseAnim { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(0.9); } }
.category-pill span {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-color);
}
.category-pill.active { background: var(--text-color); border-color: var(--text-color); color: var(--bg-color); }
.category-pill.active span { color: var(--bg-color); }
.category-pill.active .cat-icon { background: rgba(255,255,255,0.2); color: var(--bg-color); }

/* Featured Grid */
.featured-section {
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
}
.featured-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
}
.featured-header h3 { 
  font-size: 24px; 
  font-weight: 800;
  letter-spacing: -0.02em;
}
.featured-header a { 
  font-size: 14px; 
  color: var(--text-muted); 
  text-decoration: none; 
  font-weight: 600; 
  transition: color 0.2s;
}
.featured-header a:hover { color: var(--primary); }
.featured-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 28px;
}
.podcast-card {
  background: var(--card-bg);
  border-radius: 20px;
  padding: 16px;
  cursor: pointer;
  border: 1px solid var(--border-color);
  box-shadow: 0 4px 16px rgba(0,0,0,0.02);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  text-align: left;
}
.podcast-card:hover { 
  transform: translateY(-6px); 
  box-shadow: 0 12px 32px rgba(0,0,0,0.06); 
  border-color: var(--primary);
}
.podcast-cover {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 16px;
  object-fit: cover;
  margin-bottom: 20px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.05);
}
.podcast-card h4 { 
  font-size: 16px; 
  font-weight: 700;
  letter-spacing: -0.01em;
  margin-bottom: 6px; 
  color: var(--text-color);
}
.podcast-card p { 
  font-size: 13px; 
  margin-bottom: 16px; 
  color: var(--text-muted);
  font-weight: 500;
}
.podcast-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.badge-cat {
  font-size: 11px;
  padding: 6px 12px;
  border-radius: 16px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.badge-cat.society { background: #f4eefe; color: var(--primary); }
.badge-cat.business { background: #e0f0e8; color: #10b981; }
.btn-play {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--card-bg);
  border: 1px solid var(--border-color-hover);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  transition: all 0.2s;
}
.podcast-card:hover .btn-play {
  background: var(--primary);
  color: var(--bg-color);
  border-color: var(--primary);
  transform: scale(1.05);
}

/* Floating Player */
.floating-player {
  position: fixed;
  bottom: 0;
  left: 260px; /* Width of sidebar */
  right: 0;
  height: 100px;
  background: var(--player-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-top: 1px solid var(--border-color);
  box-shadow: 0 -4px 24px rgba(0,0,0,0.03);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  z-index: 100;
}
.player-left {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 30%;
}
.player-left img {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  animation: spinAnim 10s linear infinite;
  animation-play-state: paused;
}
.player-left img.spin {
  animation-play-state: running;
}
.player-left img {
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}
.player-info h4 { 
  font-size: 15px; 
  font-weight: 700;
  margin-bottom: 4px; 
  color: var(--text-color);
}
.player-info p { 
  font-size: 13px; 
  color: var(--text-muted);
  display: flex; 
  align-items: center; 
  gap: 6px; 
  font-weight: 500;
}
.verified-icon { width: 14px; height: 14px; fill: var(--primary); }

.player-center {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  max-width: 600px;
}
.player-controls {
  display: flex;
  align-items: center;
  gap: 28px;
}
.ctrl-btn { 
  background: none; 
  border: none; 
  cursor: pointer; 
  color: var(--text-muted); 
  display: flex; 
  transition: color 0.2s;
}
.ctrl-btn:hover { color: var(--text-color); }
.ctrl-btn svg { width: 22px; height: 22px; fill: currentColor; }
.ctrl-play {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--text-color);
  color: var(--bg-color);
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  transition: transform 0.2s;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
.ctrl-play:hover { transform: scale(1.05); }
.ctrl-play svg { width: 20px; height: 20px; fill: var(--bg-color); }
.progress-container {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 12px;
  color: var(--text-muted);
  font-weight: 600;
}
.progress-bar {
  flex: 1;
  height: 6px;
  background: var(--border-color-hover);
  border-radius: 3px;
  position: relative;
  cursor: pointer;
}
.progress-fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 35%;
  background: var(--primary);
  border-radius: 3px;
}
.progress-thumb {
  position: absolute;
  top: 50%;
  left: 35%;
  transform: translate(-50%, -50%);
  width: 12px;
  height: 12px;
  background: var(--primary);
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
  opacity: 0;
  transition: opacity 0.2s;
}
.progress-bar:hover .progress-thumb { opacity: 1; }

.player-right {
  width: 30%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
}
.volume-bar {
  width: 90px;
  height: 6px;
  background: var(--border-color-hover);
  border-radius: 3px;
  position: relative;
  cursor: pointer;
}
.volume-fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 70%;
  background: var(--text-color);
  border-radius: 3px;
}

/* Modals */
.modal-overlay {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.5);
  backdrop-filter: blur(4px);
  z-index: 1000;
  display: flex; align-items: center; justify-content: center;
}
.modal-content {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 24px;
  padding: 40px;
  width: 100%; max-width: 400px;
  box-shadow: 0 24px 48px rgba(0,0,0,0.1);
  animation: modalFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.modal-content h2, .modal-content h3 { color: var(--text-color); margin-bottom: 12px; }
.modal-content p { color: var(--text-muted); line-height: 1.5; font-size: 15px; }
@keyframes modalFadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

.notif-modal { padding: 24px; max-width: 360px; margin-top: 80px; margin-right: 64px; }
.notif-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.notif-header h3 { margin-bottom: 0; font-size: 18px; }
.notif-item { display: flex; gap: 16px; margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid var(--border-color); }
.notif-item:last-child { margin-bottom: 0; padding-bottom: 0; border-bottom: none; }
.notif-icon { font-size: 24px; }
.notif-text p { color: var(--text-color); margin-bottom: 4px; font-size: 14px; }
.notif-text span { color: var(--text-muted); font-size: 12px; }


/* Dropdown */
.hero-dropdown { position: absolute; top: 60px; left: 0; z-index: 100; }
.hero-dropdown-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 99; }
.hero-dropdown-menu {
  position: relative; z-index: 100;
  background: var(--card-bg); border: 1px solid var(--border-color);
  border-radius: 16px; padding: 8px; width: 220px;
  box-shadow: 0 12px 32px rgba(0,0,0,0.1);
  animation: dropdownAnim 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes dropdownAnim { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
.hero-dropdown-menu button {
  width: 100%; text-align: left; background: none; border: none;
  padding: 12px 16px; color: var(--text-color); font-size: 14px; font-weight: 500;
  border-radius: 8px; cursor: pointer; display: flex; align-items: center; gap: 12px;
  transition: background 0.2s;
}
.hero-dropdown-menu button:hover { background: var(--border-color); }

/* Mini Player */
.mini-player-overlay {
  position: fixed; bottom: 32px; left: 50%; transform: translateX(-50%); z-index: 900;
  animation: slideUpPlayer 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes slideUpPlayer { from { opacity: 0; transform: translate(-50%, 40px); } to { opacity: 1; transform: translate(-50%, 0); } }
.mini-player-card {
  background: var(--card-bg); border: 1px solid var(--border-color);
  border-radius: 100px; padding: 8px 16px 8px 8px;
  display: flex; align-items: center; gap: 16px;
  box-shadow: 0 24px 48px rgba(0,0,0,0.15); width: 480px;
}
.mini-player-card img { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; animation: spinAnim 10s linear infinite; }
.mp-info { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mp-info h4 { font-size: 14px; margin-bottom: 2px; color: var(--text-color); text-overflow: ellipsis; overflow: hidden; }
.mp-info p { font-size: 12px; color: var(--primary); font-weight: 600; }

/* Now Playing */
.player-view { padding: 0 64px 64px; }
.now-playing-container { max-width: 600px; margin: 40px auto; text-align: center; }
.np-art { width: 400px; height: 400px; border-radius: 32px; object-fit: cover; margin-bottom: 40px; box-shadow: 0 32px 64px rgba(139,92,246,0.15); }
.np-info h1 { font-size: 32px; margin-bottom: 12px; color: var(--text-color); }
.np-info p { font-size: 18px; color: var(--primary); font-weight: 600; margin-bottom: 40px; }
.np-progress { display: flex; align-items: center; gap: 16px; margin-bottom: 32px; }
.np-progress span { font-size: 12px; color: var(--text-muted); font-weight: 600; font-variant-numeric: tabular-nums; }
.np-bar { flex: 1; height: 6px; background: var(--border-color); border-radius: 3px; overflow: hidden; }
.np-fill { width: 30%; height: 100%; background: var(--primary); border-radius: 3px; }
.np-buttons { display: flex; align-items: center; justify-content: center; gap: 32px; }
.np-buttons .btn-icon { width: 48px; height: 48px; }
.np-buttons .btn-icon svg { width: 24px; height: 24px; }

/* PIP Video */
.pip-video {
  position: fixed;
  bottom: 120px;
  right: 24px;
  width: 320px;
  height: 180px;
  border-radius: 16px;
  box-shadow: 0 24px 48px rgba(0,0,0,0.5);
  z-index: 1000;
  background: #000;
  object-fit: cover;
  border: 1px solid var(--border-color);
  animation: slideUpPip 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes slideUpPip { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
</style>


