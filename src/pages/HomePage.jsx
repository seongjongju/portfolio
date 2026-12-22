import React from 'react';
import { motion } from "framer-motion";
import Hero from '../components/hero/layout/Hero';
import About from '../components/about/layout/About';
import Projects from 'src/components/projects/layout/Projects';
import Contact from 'src/components/contact/layout/Contact';
import Works from 'src/components/works/layout/Works';

const HomePage = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <h1 style={{display: "none"}}>성종주 프론트엔드 개발자 포트폴리오</h1>
            <Hero />
            <main>
                <About />
                <Projects />
                <Works />
                <Contact />
            </main>
        </motion.div>
    );
};

export default HomePage;