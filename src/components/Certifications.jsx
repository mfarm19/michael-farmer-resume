import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import TextToSpeech from './TextToSpeech';

const certs = [
    { name: "Introduction to NoSQL Databases", issuer: "Coursera", date: "Jan 2023" },
    { name: "Modernizing Data Lakes and Data Warehouses with Google Cloud", issuer: "Coursera", date: "Dec 2022" },
    { name: "ITIL Foundation", issuer: "Coursera", date: "Nov 2022" },
    { name: "ITIL Foundation", issuer: "Axelos", date: "Dec 2019" },
    { name: "Project+", issuer: "CompTIA", date: "Jan 2019" },
    { name: "Site Development Associate", issuer: "CIW", date: "Dec 2018" }
];

const Certifications = () => {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="section"
        >
            <h2>Certifications</h2>
            <div className="card">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                    {certs.map((cert, index) => (
                        <TextToSpeech
                            key={index}
                            text={`${cert.name} from ${cert.issuer}, ${cert.date}`}
                            style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}
                        >
                            <Award size={18} color="var(--accent-secondary)" style={{ marginTop: '0.25rem', flexShrink: 0 }} />
                            <div>
                                <p style={{ fontWeight: 'bold' }}>{cert.name}</p>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{cert.issuer} | {cert.date}</p>
                            </div>
                        </TextToSpeech>
                    ))}
                </div>
            </div>
        </motion.section>
    );
};

export default Certifications;
