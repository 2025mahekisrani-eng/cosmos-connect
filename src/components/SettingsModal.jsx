import React, { useState, useEffect } from 'react';
import { AIService } from '../services/aiService';

const SettingsModal = ({ isOpen, onClose }) => {
    const [apiKey, setApiKey] = useState('');
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setApiKey(AIService.getKey() || '');
            setSaved(false);
        }
    }, [isOpen]);

    const handleSave = () => {
        if (apiKey.trim()) {
            AIService.setKey(apiKey);
        } else {
            AIService.removeKey();
        }
        setSaved(true);
        setTimeout(onClose, 1000);
    };

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 2000
        }} onClick={onClose}>
            <div
                className="glass-panel"
                style={{ width: '400px', padding: '2rem' }}
                onClick={e => e.stopPropagation()}
            >
                <h2 style={{ marginTop: 0 }}>⚙️ Settings</h2>

                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                    Google Gemini API Key
                </label>
                <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Enter your API Key..."
                    style={{
                        width: '100%',
                        padding: '0.8rem',
                        borderRadius: '8px',
                        border: '1px solid var(--glass-border)',
                        background: 'rgba(255,255,255,0.05)',
                        color: 'white',
                        marginBottom: '1rem',
                        boxSizing: 'border-box'
                    }}
                />

                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                    Your key is stored locally in your browser. remove it to switch back to simulation mode.
                </p>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                    <button onClick={onClose} style={{ background: 'transparent' }}>Cancel</button>
                    <button
                        onClick={handleSave}
                        style={{
                            background: saved ? '#00c853' : 'var(--primary-glow)',
                            borderColor: 'transparent'
                        }}
                    >
                        {saved ? 'Saved!' : 'Save Key'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SettingsModal;
