import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import TextToSpeech from './TextToSpeech';

const experiences = [
    {
        role: "API Solutions Consultant",
        company: "Vintage Hill Consulting",
        location: "Raleigh, NC",
        period: "March 2023 – Present",
        details: [
            "Engaged with potential customers during the sales process for alignment with project objectives.",
            "Transitioned into a project management role post-sale with consistent communication throughout the SDLC.",
            "Authored and maintained code using the Dayforce API, other APIs, and C# libraries for various applications and cloud functions."
        ]
    },
    {
        role: "Product Insights Analyst (freelance)",
        company: "Amazon",
        location: "Seattle, WA",
        period: "Sept 2023 – Present",
        details: [
            "Conducted thorough evaluations of software and technology products, identifying key features and areas for improvement.",
            "Synthesized findings into comprehensive reports to guide manufacturers in enhancing product functionality and usability.",
            "Managed tight evaluation deadlines, demonstrating strong time management and adaptability."
        ]
    },
    {
        role: "Senior Product Support Lead",
        company: "Sylvan Road Capital LLC",
        location: "Atlanta, GA",
        period: "Sept 2022 – Dec 2022",
        details: [
            "Managed the Technical Support Team and support queue.",
            "Acted as an intermediary between product managers and developers for .NET framework application requirements.",
            "Collaborated with the Technical Project Manager on Kanban boards and User Stories.",
            "Handled content updates and minor development on internal and customer-facing WordPress pages using PHP, HTML/CSS, and JavaScript."
        ]
    },
    {
        role: "Full-Stack Software Developer",
        company: "Green by Phone",
        location: "Cumming, GA",
        period: "Oct 2021 – Sept 2022",
        details: [
            "Analyzed and configured a VisualBasic application for migration to a .NET framework application coded in C#.",
            "Implemented SQL database connectivity, RESTful API integration, and an HTML/Javascript frontend.",
            "Practiced Git version control with Visual Studio and Azure DevOps.",
            "Reviewed branch submissions, provided feedback, submitted bug reports, and tracked issues using JetBrains YouTrack."
        ]
    },
    {
        role: "Customer Care Technician",
        company: "Greenway Health",
        location: "Carrollton, GA",
        period: "Feb 2020 – Oct 2021",
        details: [
            "Provided Tier 1 and 2 technical support.",
            "Collaborated on root cause analysis of software defects.",
            "Created automation scripts for repetitive tasks."
        ]
    }
];

const Experience = () => {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="section"
        >
            <h2>Work Experience</h2>
            <div style={{ position: 'relative', paddingLeft: '2rem' }}>
                {/* Timeline Line */}
                <div style={{
                    position: 'absolute',
                    left: '0',
                    top: '0',
                    bottom: '0',
                    width: '2px',
                    background: 'var(--accent-gradient)',
                    opacity: 0.3
                }} />

                {experiences.map((exp, index) => (
                    <motion.div
                        key={index}
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        style={{ position: 'relative', marginBottom: '3rem' }}
                    >
                        {/* Timeline Dot/Icon */}
                        <div style={{
                            position: 'absolute',
                            left: '-2.9rem',
                            top: '0',
                            width: '2rem',
                            height: '2rem',
                            borderRadius: '50%',
                            background: 'var(--bg-primary)',
                            border: '2px solid var(--accent)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--accent)',
                            boxShadow: '0 0 10px var(--accent-glow)',
                            zIndex: 2
                        }}>
                            <Briefcase size={14} />
                        </div>

                        <div className="card" style={{ marginLeft: '1rem', padding: '1.5rem' }}>
                            <TextToSpeech text={`${exp.role} at ${exp.company}, ${exp.location}. ${exp.period}. ${exp.details.join('. ')}`}>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'flex-start',
                                    flexWrap: 'wrap',
                                    gap: '1rem',
                                    marginBottom: '1rem',
                                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                                    paddingBottom: '0.75rem'
                                }}>
                                    <div>
                                        <h3 style={{
                                            fontSize: '1.5rem',
                                            color: 'var(--text-primary)',
                                            marginBottom: '0.25rem'
                                        }}>
                                            {exp.role}
                                        </h3>
                                        <div style={{
                                            fontSize: '1.1rem',
                                            color: 'var(--accent-secondary)',
                                            fontWeight: '500'
                                        }}>
                                            {exp.company}
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{
                                            color: 'var(--text-primary)',
                                            fontWeight: '600',
                                            marginBottom: '0.25rem'
                                        }}>
                                            {exp.period}
                                        </div>
                                        <div style={{
                                            color: 'var(--text-secondary)',
                                            fontSize: '0.9rem',
                                            fontStyle: 'italic'
                                        }}>
                                            {exp.location}
                                        </div>
                                    </div>
                                </div>
                                <ul style={{
                                    paddingLeft: '1.2rem',
                                    color: 'var(--text-secondary)',
                                    listStyleType: 'none'
                                }}>
                                    {exp.details.map((detail, i) => (
                                        <li key={i} style={{
                                            marginBottom: '0.75rem',
                                            position: 'relative',
                                            paddingLeft: '0.5rem'
                                        }}>
                                            <span style={{
                                                position: 'absolute',
                                                left: '-1.2rem',
                                                top: '0.6em',
                                                width: '6px',
                                                height: '6px',
                                                borderRadius: '50%',
                                                background: 'var(--accent)',
                                                opacity: 0.7
                                            }} />
                                            {detail}
                                        </li>
                                    ))}
                                </ul>
                            </TextToSpeech>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
};

export default Experience;
