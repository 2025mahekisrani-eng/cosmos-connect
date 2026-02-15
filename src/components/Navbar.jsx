import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ onOpenSettings }) => {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1.5rem 2rem',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(11, 13, 23, 0.8)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--glass-border)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{
          width: '32px',
          height: '32px',
          background: 'linear-gradient(135deg, var(--primary-glow), var(--secondary-glow))',
          borderRadius: '50%',
          boxShadow: '0 0 15px var(--primary-glow)'
        }} />
        <h1 style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '1px' }}>
          COSMOS<span style={{ color: 'var(--secondary-glow)' }}>CONNECT</span>
        </h1>
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white' }}>Home</Link>
        <Link to="/feed" style={{ color: 'var(--text-muted)' }}>Feed</Link>
        <Link to="/resources" style={{ color: 'var(--text-muted)' }}>Resources</Link>
        <Link to="/celestial" style={{ color: 'var(--text-muted)' }}>Celestial</Link>
        <Link to="/climate" style={{ color: 'var(--text-muted)' }}>Climate</Link>
        <button
          onClick={onOpenSettings}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-muted)',
            padding: 0,
            font: 'inherit',
            cursor: 'pointer'
          }}
        >
          ⚙️ Settings
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
