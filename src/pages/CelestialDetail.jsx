import React from 'react';

const TOPICS = [
    {
        id: 'eclipse',
        title: "Solar Eclipses",
        when: "Occurs when the Moon passes between Earth and the Sun.",
        why: "The alignment creates a shadow on Earth, obscuring the Sun's light.",
        how: "Total eclipses happen because the Sun and Moon appear the same size in the sky."
    },
    {
        id: 'aurora',
        title: "Auroras (Northern Lights)",
        when: "Most common during solar maximums near the poles.",
        why: "Charged particles from the Sun interact with Earth's magnetic field.",
        how: "These particles excite atoms in the atmosphere, causing them to glow."
    },
    {
        id: 'meteor',
        title: "Meteor Showers",
        when: "Annually when Earth passes through comet debris trails.",
        why: "Small particles burn up in the atmosphere due to friction.",
        how: "They streak across the sky, often appearing to radiate from a single point."
    }
];

const CelestialDetail = () => {
    return (
        <div className="page-container">
            <h1 className="glow-text" style={{ textAlign: 'center', marginBottom: '2rem' }}>Cosmic Phenomena</h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {TOPICS.map(topic => (
                    <div key={topic.id} className="glass-panel" style={{ padding: '2rem' }}>
                        <h2 style={{ marginTop: 0, color: 'var(--secondary-glow)' }}>{topic.title}</h2>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginTop: '1.5rem' }}>
                            <div>
                                <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>WHEN?</h4>
                                <p>{topic.when}</p>
                            </div>
                            <div>
                                <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>WHY?</h4>
                                <p>{topic.why}</p>
                            </div>
                            <div>
                                <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>HOW?</h4>
                                <p>{topic.how}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CelestialDetail;
