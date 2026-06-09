import { useState, useEffect } from 'react';
import './index.css';
import { EditorApi } from './api/editorApi';

function App() {
  const [queue, setQueue] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('Review Queue');

  useEffect(() => {
    if (activeTab === 'Review Queue') {
      fetchQueue();
    }
  }, [activeTab]);

  const fetchQueue = async () => {
    setLoading(true);
    try {
      const data = await EditorApi.getQueue();
      setQueue(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async (id: string) => {
    setPublishing(id);
    try {
      await EditorApi.publishPodcast(id, { status: 'published' });
      setQueue(q => q.filter(p => p.id !== id));
      alert('Podcast successfully published to the Public ecosystem!');
    } catch (e) {
      console.error(e);
    } finally {
      setPublishing(null);
    }
  };

  const handleGenerateHighlight = async (id: string) => {
    try {
      const res = await EditorApi.generateHighlights(id);
      if (res.success) {
        alert("Generated AI Highlight:\n\n" + res.highlight.transcriptClip);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleEditDetails = (title: string) => {
    const newTitle = window.prompt(`Edit title for: ${title}`, title);
    if (newTitle) {
       alert(`Saved new title: ${newTitle}`);
    }
  };

  return (
    <div className="editor-layout">
      <aside className="editor-sidebar">
        <div className="brand">Editor Workspace</div>
        <nav className="editor-nav">
          <ul>
            <li className={activeTab === 'Review Queue' ? 'active' : ''} onClick={() => setActiveTab('Review Queue')}>Review Queue <span className="badge">{queue.length}</span></li>
            <li className={activeTab === 'Drafts' ? 'active' : ''} onClick={() => setActiveTab('Drafts')}>Drafts</li>
            <li className={activeTab === 'Published Content' ? 'active' : ''} onClick={() => setActiveTab('Published Content')}>Published Content</li>
            <li className={activeTab === 'Collections' ? 'active' : ''} onClick={() => setActiveTab('Collections')}>Collections</li>
            <li className={activeTab === 'AI Highlights Manager' ? 'active' : ''} onClick={() => setActiveTab('AI Highlights Manager')}>AI Highlights Manager</li>
          </ul>
        </nav>
      </aside>
      
      <main className="editor-main">
        <header className="editor-header">
          <h1>{activeTab}</h1>
          <p className="subtitle">
            {activeTab === 'Review Queue' ? 'Podcasts waiting for editorial approval from Admin ingest.' : `View and manage your ${activeTab.toLowerCase()}.`}
          </p>
        </header>

        {activeTab === 'Review Queue' ? (
          <section className="review-grid">
            {loading ? (
              <p>Loading queue...</p>
            ) : queue.length === 0 ? (
              <p>Queue is empty. Check Admin system for new imports.</p>
            ) : queue.map(podcast => (
              <div className="card review-card" key={podcast.id}>
                <div className="card-header">
                  <h3>{podcast.title}</h3>
                  <span className="status-badge">Pending</span>
                </div>
                <p className="card-meta">{podcast.author || 'Unknown'}</p>
                <img src={podcast.coverUrl} alt={podcast.title} style={{width: '100px', height: '100px', borderRadius: '8px', marginBottom: '12px', objectFit: 'cover'}} />
                <p className="card-summary">{podcast.summary || podcast.description || 'No summary available.'}</p>
                <div className="card-actions" style={{ flexDirection: 'column', gap: '8px' }}>
                  <button className="btn-secondary" onClick={() => handleGenerateHighlight(podcast.id)}>
                    Generate AI Highlight ✨
                  </button>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn-secondary" onClick={() => handleEditDetails(podcast.title)}>Edit Details</button>
                    <button 
                      className="btn-primary" 
                      onClick={() => handlePublish(podcast.id)}
                      disabled={publishing === podcast.id}
                    >
                      {publishing === podcast.id ? 'Publishing...' : 'Approve & Publish'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </section>
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '60px', opacity: 0.7 }}>
            <h2>{activeTab} is empty.</h2>
            <p>Content will appear here once processed.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
