import React from 'react';
import { motion } from 'framer-motion';
import { Code, ExternalLink, Globe } from 'lucide-react';
import TextToSpeech from './TextToSpeech';

const projects = [
    {
        title: "Payoff Planner",
        description: "A comprehensive loan calculator application designed to help users visualize and plan their debt payoff strategies. Features dynamic calculation updates and an intuitive user interface.",
        link: "https://mfarm19.github.io/loan-calculator/",
        tags: ["React", "Calculator", "Finance"],
        isPrivate: false
    },
    {
        title: "Green by Phone Payment Processor",
        description: "Contributed to the development and maintenance of a robust payment processing platform. Implemented secure transaction handling and improved system reliability during my tenure at Green by Phone.",
        link: "https://www.green.money/",
        tags: ["Payment Processing", "C#", ".NET", "FinTech"],
        isPrivate: false
    },
    {
        title: "Private Enterprise Solutions",
        description: "Developed various proprietary applications and internal tools for previous employers. These projects involved complex API integrations, cloud infrastructure management, and secure data handling, demonstrating a wide breadth of backend and frontend expertise.",
        link: null,
        tags: ["Proprietary", "Enterprise", "Full Stack"],
        isPrivate: true
    }
];

const Projects = () => {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="section"
        >
            <h2>Projects</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="card"
                        style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}
                    >
                        <TextToSpeech
                            text={`${project.title}. ${project.description}`}
                            buttonStyle={{ right: '45px', top: -5 }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div style={{
                                        background: 'rgba(var(--accent-rgb), 0.1)',
                                        padding: '0.5rem',
                                        borderRadius: '0.5rem',
                                        color: 'var(--accent)'
                                    }}>
                                        {project.isPrivate ? <Code size={24} /> : <Globe size={24} />}
                                    </div>
                                    <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{project.title}</h3>
                                </div>
                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            color: 'var(--text-secondary)',
                                            transition: 'color 0.2s'
                                        }}
                                        className="hover-text-accent"
                                    >
                                        <ExternalLink size={20} />
                                    </a>
                                )}
                            </div>

                            <p style={{
                                color: 'var(--text-secondary)',
                                lineHeight: '1.6',
                                marginBottom: '1.5rem',
                                flex: 1
                            }}>
                                {project.description}
                            </p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {project.tags.map((tag, i) => (
                                    <span
                                        key={i}
                                        style={{
                                            fontSize: '0.85rem',
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '1rem',
                                            background: 'rgba(255,255,255,0.05)',
                                            color: 'var(--accent-secondary)',
                                            border: '1px solid rgba(255,255,255,0.1)'
                                        }}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </TextToSpeech>
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
};

export default Projects;
