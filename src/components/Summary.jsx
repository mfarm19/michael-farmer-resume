import React from 'react';
import { motion } from 'framer-motion';
import TextToSpeech from './TextToSpeech';

const Summary = () => {
    return (
        <motion.section
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="section"
        >
            <h2>Professional Summary</h2>
            <div className="card">
                <TextToSpeech text="Versatile technology professional with 5 years of experience spanning development, technical support, and consulting roles. Specializing in API integration and project management, with a strong background in .NET framework development, Git version control, and software lifecycle management. Proven track record in leading technical support teams, bridging the gap between product management and development, and driving customer engagement in the sales process. Aiming to leverage my diverse skill set in a senior developer or managerial role to deliver innovative solutions and drive business success.">
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                        Versatile technology professional with 5 years of experience spanning development, technical support, and consulting roles.
                        Specializing in API integration and project management, with a strong background in .NET framework development,
                        Git version control, and software lifecycle management. Proven track record in leading technical support teams,
                        bridging the gap between product management and development, and driving customer engagement in the sales process.
                        Aiming to leverage my diverse skill set in a senior developer or managerial role to deliver innovative solutions
                        and drive business success.
                    </p>
                </TextToSpeech>
            </div>
        </motion.section>
    );
};

export default Summary;
