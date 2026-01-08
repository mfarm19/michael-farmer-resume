import React from 'react';
import { Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import TextToSpeech from './TextToSpeech';

const Header = () => {
    return (
        <motion.header
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section"
            style={{ textAlign: 'center', paddingTop: '4rem' }}
        >
            <TextToSpeech
                text="Michael Farmer. API Solutions Consultant and Full-Stack Developer"
                style={{ display: 'inline-block' }}
            >
                <h1>Michael Farmer</h1>
                <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', background: 'var(--accent-gradient)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>
                    API Solutions Consultant | Full-Stack Developer
                </h3>
            </TextToSpeech>

            <div className="contact-row" style={{ justifyContent: 'center' }}>
                <div className="contact-item">
                    <MapPin size={18} />
                    <span>Jacksonville, AL 36265</span>
                </div>
                <div className="contact-item">
                    <Phone size={18} />
                    <span>(470) 868-3989</span>
                </div>
                <div className="contact-item">
                    <Mail size={18} />
                    <a href="mailto:mfarm19@gmail.com">mfarm19@gmail.com</a>
                </div>

                <div className="contact-item">
                    <Calendar size={18} />
                    <a href="https://calendly.com/michael_farmer/" target="_blank" rel="noopener noreferrer">Schedule a meeting</a>
                </div>
                <div className="contact-item" style={{ cursor: 'pointer' }} onClick={() => window.print()}>
                    <button className="download-btn" style={{
                        background: 'none',
                        border: '1px solid var(--accent)',
                        color: 'var(--text-primary)',
                        padding: '0.5rem 1rem',
                        borderRadius: '2rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: '0.9rem',
                        transition: 'all 0.3s ease'
                    }}>
                        Download PDF
                    </button>
                </div>
            </div>
        </motion.header>
    );
};

export default Header;
