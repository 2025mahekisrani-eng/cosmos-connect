import React, { useState } from 'react';

const CreatePost = ({ onPost }) => {
    const [content, setContent] = useState("");
    const [isExpanding, setIsExpanding] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!content.trim()) return;

        onPost(content);
        setContent("");
        setIsExpanding(false);
    };

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            <h3 style={{ marginTop: 0, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                ✨ Share your knowledge
            </h3>
            <form onSubmit={handleSubmit}>
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    onFocus={() => setIsExpanding(true)}
                    placeholder="What's on your mind? (Complex topics will be auto-simplified!)"
                    style={{
                        width: '100%',
                        minHeight: isExpanding ? '120px' : '60px',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '12px',
                        padding: '1rem',
                        color: 'white',
                        outline: 'none',
                        resize: 'vertical',
                        fontFamily: 'inherit',
                        transition: 'all 0.3s ease',
                        boxSizing: 'border-box'
                    }}
                />

                {isExpanding && (
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem', gap: '1rem' }}>
                        <button
                            type="button"
                            onClick={() => setIsExpanding(false)}
                            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)' }}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={!content.trim()}
                            style={{
                                background: content.trim() ? 'var(--primary-glow)' : 'gray',
                                borderColor: 'transparent',
                                cursor: content.trim() ? 'pointer' : 'not-allowed'
                            }}
                        >
                            Post
                        </button>
                    </div>
                )}
            </form>
        </div>
    );
};

export default CreatePost;
