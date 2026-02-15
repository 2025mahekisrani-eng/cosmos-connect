import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import PostCard from './components/PostCard';
import Chatbot from './components/Chatbot';
import CreatePost from './components/CreatePost';
import SettingsModal from './components/SettingsModal';
import { MOCK_POSTS } from './data/posts';
import Home from './pages/Home';
import Resources from './pages/Resources';
import CelestialDetail from './pages/CelestialDetail';
import ClimateImpact from './pages/ClimateImpact';
import './App.css';

function App() {
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleAddPost = (content) => {
    const newPost = {
      id: Date.now(),
      author: "You",
      handle: "@explorer",
      timestamp: "Just now",
      content: content,
      simplifiedContent: null
    };
    setPosts([newPost, ...posts]);
  };

  const Feed = () => (
    <>
      <div style={{
        marginBottom: '2rem',
        textAlign: 'center',
        padding: '2rem',
        background: 'radial-gradient(circle, rgba(112,0,223,0.2) 0%, transparent 70%)',
        borderRadius: '20px'
      }}>
        <h2 className="glow-text" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome to the Cosmos</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
          Connect • Learn • Explore
        </p>
      </div>

      <CreatePost onPost={handleAddPost} />

      <div className="feed-container">
        {posts.map(post => (
          <PostCard key={post.id} {...post} />
        ))}
      </div>
    </>
  );

  return (
    <Router>
      <div style={{ minHeight: '100vh', paddingBottom: '2rem' }}>
        <Navbar onOpenSettings={() => setIsSettingsOpen(true)} />

        <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />

        <main style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/feed" element={<Feed />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/celestial" element={<CelestialDetail />} />
            <Route path="/climate" element={<ClimateImpact />} />
          </Routes>
        </main>

        <Chatbot />
      </div>
    </Router>
  )
}

export default App;
