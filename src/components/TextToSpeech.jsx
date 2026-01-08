import React, { useState, useEffect } from 'react';
import { Volume2, Square } from 'lucide-react';

const TextToSpeech = ({ text, children, className, style, buttonStyle }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [utterance, setUtterance] = useState(null);

    useEffect(() => {
        const u = new SpeechSynthesisUtterance(text);
        u.onend = () => setIsPlaying(false);
        setUtterance(u);

        // Cleanup function to stop speaking if component unmounts
        return () => {
            window.speechSynthesis.cancel();
        };
    }, [text]);

    const handlePlay = (e) => {
        e.stopPropagation();
        if (isPlaying) {
            window.speechSynthesis.cancel();
            setIsPlaying(false);
        } else {
            window.speechSynthesis.cancel(); // Cancel any other speech
            if (utterance) {
                window.speechSynthesis.speak(utterance);
                setIsPlaying(true);
            }
        }
    };

    return (
        <div
            className={`tts-wrapper ${className || ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{ position: 'relative', ...style }}
        >
            {children}
            {(isHovered || isPlaying) && (
                <button
                    onClick={handlePlay}
                    title={isPlaying ? "Stop" : "Read aloud"}
                    style={{
                        position: 'absolute',
                        top: '-10px',
                        right: '-10px',
                        background: 'var(--accent)',
                        border: '2px solid var(--bg-primary)',
                        borderRadius: '50%',
                        width: '32px',
                        height: '32px',
                        padding: 0,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        zIndex: 20,
                        boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
                        transition: 'all 0.2s ease',
                        ...buttonStyle
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                    {isPlaying ? <Square size={12} fill="currentColor" /> : <Volume2 size={16} />}
                </button>
            )
            }
        </div >
    );
};

export default TextToSpeech;
