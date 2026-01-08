import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import TextToSpeech from './TextToSpeech';

const education = [
    {
        degree: "Master of Business Administration in IT",
        school: "Western Governors University (WGU)",
        date: "Sept 2023"
    },
    {
        degree: "Bachelor of Science, Computer Science",
        school: "Western Governors University (WGU)",
        date: "Dec 2020"
    },
    {
        degree: "Bachelor of Science, Biological Sciences (Marine Biology)",
        school: "Louisiana State University (LSU)",
        date: "Dec 2017"
    }
];

const Education = () => {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="section"
        >
            <h2>Education</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
                {education.map((edu, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ scale: 1.02 }}
                        className="card"
                    >
                        <TextToSpeech text={`${edu.degree} from ${edu.school}, ${edu.date}`}>
                            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem', gap: '0.5rem' }}>
                                <GraduationCap size={24} color="var(--accent)" />
                                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{edu.school}</h3>
                            </div>
                            <p style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>{edu.degree}</p>
                            <p style={{ color: 'var(--text-secondary)' }}>{edu.date}</p>
                        </TextToSpeech>
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
};

export default Education;
