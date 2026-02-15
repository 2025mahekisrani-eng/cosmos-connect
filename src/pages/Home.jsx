import React, { useState, useEffect } from 'react';
import { getMoonPhase, getSeason, getUpcomingEvents } from '../utils/astronomy';

const Home = () => {
    const [moon, setMoon] = useState(null);
    const [season, setSeason] = useState("");
    const [events, setEvents] = useState([]);

    useEffect(() => {
        const today = new Date();
        setMoon(getMoonPhase(today));
        setSeason(getSeason(today));
        setEvents(getUpcomingEvents());
    }, []);

    if (!moon) return <div className="page-container" style={{ textAlign: 'center', marginTop: '20%' }}>Loading Cosmos...</div>;

    return (
        <div className="page-container">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 className="glow-text" style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>Cosmic Dashboard</h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>
                    Real-time tracking of our celestial neighborhood.
                </p>
            </div>

            {/* Current Status Section */}
            <div className="glass-panel" style={{
                padding: '2rem',
                marginBottom: '2rem',
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '2rem',
                background: 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(112,0,223,0.1) 100%)'
            }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>{moon.icon}</div>
                    <h3 style={{ margin: 0, color: 'var(--secondary-glow)' }}>{moon.name}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Illumination: {moon.percent}%</p>
                </div>

                <div style={{ textAlign: 'center', borderLeft: '1px solid var(--glass-border)', paddingLeft: '2rem' }}>
                    <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>CURRENT SEASON</h4>
                    <h2 style={{ margin: 0 }}>{season}</h2>
                    <p style={{ color: 'var(--accent-pink)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                        {new Date().toDateString()}
                    </p>
                </div>
            </div>

            {/* Events Grid */}
            <h2 style={{ marginLeft: '0.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Upcoming Events</h2>
            <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                {events.map(event => (
                    <div key={event.id} className="glass-panel" style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                        <div style={{
                            position: 'absolute',
                            top: '-20px',
                            right: '-20px',
                            width: '100px',
                            height: '100px',
                            background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)',
                            opacity: 0.3
                        }} />
                        <span style={{
                            background: 'rgba(255,255,255,0.1)',
                            padding: '0.2rem 0.6rem',
                            borderRadius: '12px',
                            fontSize: '0.8rem',
                            color: 'var(--secondary-glow)'
                        }}>
                            {event.type}
                        </span>
                        <h3 style={{ margin: '0.8rem 0 0.5rem', fontSize: '1.4rem' }}>{event.name}</h3>
                        <p style={{ color: 'var(--accent-pink)', fontWeight: 'bold', margin: 0 }}>{event.date}</p>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.5', marginTop: '0.8rem' }}>
                            {event.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
