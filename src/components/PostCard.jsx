import React, { useState } from 'react';

import { AIService } from '../services/aiService';

const PostCard = ({ author, handle, content, simplifiedContent: initialSimplified, timestamp }) => {
    const [isSimplified, setIsSimplified] = useState(false);
    const [simplifiedText, setSimplifiedText] = useState(initialSimplified);
    const [isLoading, setIsLoading] = useState(false);
    const [likes, setLikes] = useState(0);
    const [hasLiked, setHasLiked] = useState(false);

    const handleToggleSimplify = async () => {
        if (isSimplified) {
            setIsSimplified(false);
            return;
        }

        if (simplifiedText) {
            setIsSimplified(true);
            return;
        }

        setIsLoading(true);
        try {
            const result = await AIService.simplify(content);
            setSimplifiedText(result);
            setIsSimplified(true);
        } catch (error) {
            console.error("Simplification failed", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleLike = () => {
        if (hasLiked) {
            setLikes(prev => prev - 1);
            setHasLiked(false);
        } else {
            setLikes(prev => prev + 1);
            setHasLiked(true);
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: `linear-gradient(45deg, #333, #666)` // Placeholder avatar
                    }} />
                    <div>
                        <h3 style={{ fontSize: '1rem', fontWeight: '700' }}>{author}</h3>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{handle} • {timestamp}</span>
                    </div>
                </div>
                <button
                    onClick={handleToggleSimplify}
                    disabled={isLoading}
                    style={{
                        fontSize: '0.8rem',
                        padding: '0.4em 0.8em',
                        background: isSimplified ? 'var(--primary-glow)' : 'transparent',
                        borderColor: isSimplified ? 'var(--primary-glow)' : 'var(--glass-border)',
                        cursor: isLoading ? 'wait' : 'pointer',
                        opacity: isLoading ? 0.7 : 1
                    }}
                >
                    {isLoading ? '✨ Simplifying...' : isSimplified ? 'Show Original' : '✨ Simplify'}
                </button>
            </div>

            <div style={{ lineHeight: '1.6', fontSize: '1.05rem', color: 'var(--text-light)' }}>
                {isSimplified ? simplifiedText : content}
            </div>

            <div style={{
                display: 'flex',
                gap: '1.5rem',
                marginTop: '1.5rem',
                borderTop: '1px solid var(--glass-border)',
                paddingTop: '1rem',
                color: 'var(--text-muted)',
                fontSize: '0.9rem'
            }}>
                <span
                    onClick={handleLike}
                    style={{
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: hasLiked ? 'var(--accent-pink)' : 'inherit',
                        transition: 'color 0.2s'
                    }}
                >
                    {hasLiked ? '❤️' : '🤍'} {likes > 0 ? likes : 'Like'}
                </span>
                <span style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>💬 Comment</span>
                <span style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>share Share</span>
            </div>
        </div>
    );
};

export default PostCard;
