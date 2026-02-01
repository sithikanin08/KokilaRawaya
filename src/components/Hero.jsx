import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import logoGold from '../assets/goldlogo2.png';

const carouselImages = [
    '/kr1.jpeg',
    '/kr2.jpeg',
    '/kr3.jpeg',
    '/kr4.jpeg',
    '/kr5.jpeg',
    '/kr6.jpeg',
    '/kr7.jpeg',
    '/kr8.jpeg',
    '/kr9.jpeg',
    '/kr10.jpeg'
];

const Hero = () => {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % carouselImages.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    const scrollToRoles = () => {
        document.getElementById('roles').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative w-full h-screen min-h-[600px] flex flex-col md:flex-row bg-[#590d0d] overflow-hidden text-white">

            {/* Left Column: Text & Logo */}
            <div className="w-full md:w-1/2 h-full flex items-center justify-center relative z-20 px-6 md:px-16 pt-20 md:pt-0">
                {/* Background Texture for Left Side */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#4a0404] to-[#6b1010] z-0"></div>

                <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left max-w-lg">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-block py-1.5 px-4 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-xs md:text-sm font-medium tracking-widest uppercase mb-8 text-white/80"
                    >
                        AIESEC in SLIIT Presents
                    </motion.span>

                    <motion.img
                        src={logoGold}
                        alt="Kokila Rawaya"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-64 md:w-80 lg:w-96 mb-8 drop-shadow-2xl object-contain"
                    />

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-base md:text-lg text-white/80 mb-10 leading-relaxed font-light"
                    >
                        A celebration of culture, leadership, and unity. Join us in bringing the Sinhala & Tamil New Year to life.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <button
                            onClick={scrollToRoles}
                            className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-[#4a0404] bg-white rounded-full overflow-hidden transition-all hover:bg-gray-100 hover:scale-105 focus:outline-none shadow-lg hover:shadow-xl"
                        >
                            <span className="relative flex items-center gap-2">
                                Apply for OC <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Right Column: Carousel */}
            <div className="w-full md:w-1/2 h-[50vh] md:h-full relative overflow-hidden bg-black/20">
                <AnimatePresence mode='wait'>
                    <motion.img
                        key={currentImage}
                        src={carouselImages[currentImage]}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0 w-full h-full object-cover"
                        alt="Cultural Celebration"
                    />
                </AnimatePresence>

                {/* Gradient Overlay for Text Readability on Mobile if needed, or visual continuity */}
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#4a0404]/50 pointer-events-none md:via-transparent"></div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-8 left-1/4 transform -translate-x-1/2 opacity-50 hidden md:block z-30"
            >
                <div className="w-5 h-9 border-2 border-white/30 rounded-full flex justify-center p-1">
                    <div className="w-1 h-1 bg-white rounded-full"></div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
