import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Globe, Layers, Server } from 'lucide-react';
import TextToSpeech from './TextToSpeech';

const skills = [
    "C#", "PHP", "ReactJS", "Javascript/JQuery", "Visual Basic",
    ".NET Framework", "Bootstrap 5", "Node.js", "MySQL/MSSQL",
    "ECMAScript 6", "Typescript", "HTML5/CSS3"
];

const Skills = () => {
    return (
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="section"
        >
            <h2>Skills & Technologies</h2>
            <div className="card">
                <TextToSpeech
                    text={`Skills and Technologies include: ${skills.join(', ')}`}
                    style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
                >
                    {skills.map((skill, index) => (
                        <span key={index} className="tag">
                            {skill}
                        </span>
                    ))}
                </TextToSpeech>
            </div>
        </motion.section>
    );
};

export default Skills;
