import React, { useState, useRef, useEffect } from 'react';
import { AIService } from '../services/aiService';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Greetings, traveler! I am Cosmos AI. Ask me anything about this platform or the universe.", sender: 'bot' }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!inputValue.trim()) return;

        const userText = inputValue;
        const newMsg = { id: Date.now(), text: userText, sender: 'user' };
        setMessages(prev => [...prev, newMsg]);
        setInputValue("");
        setIsTyping(true);

        try {
            // Force a minimum delay so the user sees the "typing" state
            // and handle potential fallback message returns
            const [responseText] = await Promise.all([
                AIService.chat(userText),
                new Promise(resolve => setTimeout(resolve, 800))
            ]);

            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: responseText || "I am processing your request...",
                sender: 'bot'
            }]);
        } catch (error) {
            console.error("Chat Error:", error);
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: "I encountered an error connecting to the knowledge base. Please try again.",
                sender: 'bot'
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'var(--primary-glow)',
                    border: 'none',
                    boxShadow: '0 0 20px var(--primary-glow)',
                    zIndex: 1000,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: '1.5rem'
                }}
            >
                {isOpen ? '✕' : '💬'}
            </button>

            {isOpen && (
                <div className="glass-panel" style={{
                    position: 'fixed',
                    bottom: '7rem',
                    right: '2rem',
                    width: '350px',
                    height: '500px',
                    display: 'flex',
                    flexDirection: 'column',
                    zIndex: 1000,
                    overflow: 'hidden',
                    backgroundColor: '#0b0d17'
                }}>
                    <div style={{
                        padding: '1rem',
                        background: 'var(--primary-glow)',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        <span>🤖</span> Cosmos Assistant
                    </div>

                    <div style={{ flex: 1, padding: '1rem', overflowY: 'auto' }}>
                        {messages.map(msg => (
                            <div key={msg.id} style={{
                                display: 'flex',
                                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                marginBottom: '1rem'
                            }}>
                                <div style={{
                                    maxWidth: '80%',
                                    padding: '0.8rem',
                                    borderRadius: '12px',
                                    borderBottomRightRadius: msg.sender === 'user' ? '2px' : '12px',
                                    borderBottomLeftRadius: msg.sender === 'bot' ? '2px' : '12px',
                                    background: msg.sender === 'user' ? 'var(--secondary-glow)' : 'rgba(255,255,255,0.1)',
                                    color: msg.sender === 'user' ? '#000' : '#fff'
                                }}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '1rem' }}>
                                <div style={{
                                    padding: '0.8rem',
                                    borderRadius: '12px',
                                    background: 'rgba(255,255,255,0.1)',
                                    color: '#fff',
                                    fontStyle: 'italic',
                                    fontSize: '0.9rem'
                                }}>
                                    Thinking...
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div style={{ padding: '1rem', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '0.5rem' }}>
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ask a question..."
                            disabled={isTyping}
                            style={{
                                flex: 1,
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid var(--glass-border)',
                                borderRadius: '8px',
                                padding: '0.8rem',
                                color: 'white',
                                outline: 'none'
                            }}
                        />
                        <button onClick={handleSend} disabled={isTyping} style={{ padding: '0.5rem 1rem' }}>→</button>
                    </div>
                </div>
            )}
        </>
    );
};

export default Chatbot;
