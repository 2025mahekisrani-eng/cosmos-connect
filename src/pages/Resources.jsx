import React from 'react';

const RESOURCES = [
    {
        category: "Watch & Learn",
        items: [
            { title: "Understanding Black Holes (Kurzgesagt)", url: "https://www.youtube.com/user/Kurzgesagt" },
            { title: "NASA's Live Space Station Feed", url: "https://www.nasa.gov/multimedia/nasatv/" },
            { title: "Cosmos: A Spacetime Odyssey", url: "https://www.imdb.com/title/tt2395695/" }
        ]
    },
    {
        category: "Read Research",
        items: [
            { title: "ArXiv Astrophysics (Latest Papers)", url: "https://arxiv.org/list/astro-ph/new" },
            { title: "NASA Science News", url: "https://science.nasa.gov/" },
            { title: "Nature Astronomy Journal", url: "https://www.nature.com/natastron/" }
        ]
    }
];

const Resources = () => {
    return (
        <div className="page-container">
            <h1 className="glow-text" style={{ textAlign: 'center', marginBottom: '2rem' }}>Knowledge Base</h1>

            <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
                {RESOURCES.map((section, idx) => (
                    <div key={idx} className="glass-panel" style={{ padding: '2rem' }}>
                        <h2 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginTop: 0 }}>
                            {section.category}
                        </h2>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {section.items.map((item, i) => (
                                <li key={i} style={{ marginBottom: '1rem' }}>
                                    <a
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem' }}
                                    >
                                        🔗 {item.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Resources;
