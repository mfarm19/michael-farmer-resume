import React from 'react';
import Header from './components/Header';
import Summary from './components/Summary';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Certifications from './components/Certifications';
// App.css is likely not needed if index.css covers everything, but main.jsx imports index.css.
// We can import App.css if there are specific styles for App component, currently it has #root and .logo stuff.
import './App.css';

import { useEffect } from 'react';

function App() {
    useEffect(() => {
        const handleMouseMove = (e) => {
            const cards = document.querySelectorAll(".card");
            cards.forEach((card) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty("--mouse-x", `${x}px`);
                card.style.setProperty("--mouse-y", `${y}px`);
            });
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="container">
            <Header />
            <main>
                <Summary />
                <Experience />
                <Projects />
                <Skills />
                <Education />
                <Certifications />
            </main>
        </div>
    );
}

export default App;
