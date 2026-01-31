import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import logoGold from '../assets/goldlogo2.png';

const carouselImages = [
    '/carousel-1.png',
    '/carousel-2.png',
    '/carousel-3.png'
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
        <section className="relative w-full h-screen min-h-[600px] bg-brand-primary overflow-hidden text-white">
            {/* Background Gradient & Texture */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-brand-primary to-brand-primary"></div>

            {/* Decorative Traditional Motifs (CSS approximations) */}
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full border-[20px] border-white/10 blur-sm"></div>
                <div className="absolute top-1/4 right-0 w-64 h-64 rounded-full bg-brand-red blur-[100px] opacity-40"></div>
                <div className="absolute bottom-0 left-1/3 w-full h-1/2 bg-gradient-to-t from-black/40 to-transparent"></div>
                {/* Subtle pattern overlay */}
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
            </div>

            <div className="container mx-auto px-6 h-full relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 pt-20 md:pt-0">

                {/* Left Column: Text & Logo */}
                <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left z-20">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium tracking-wider mb-6"
                    >
                        AIESEC IN SLIIT PRESENTS
                    </motion.span>

                    <motion.img
                        src={logoGold}
                        alt="Kokila Rawaya"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-40 md:h-56 lg:h-64 mb-8 drop-shadow-2xl object-contain self-center md:self-start"
                    />

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed max-w-lg"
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
                            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-brand-dark bg-white rounded-full overflow-hidden transition-transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-red"
                        >
                            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity"></span>
                            <span className="relative flex items-center gap-2">
                                Apply for OC <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>
                    </motion.div>
                </div>

                {/* Right Column: Carousel */}
                <div className="w-full md:w-1/2 h-[400px] md:h-[500px] relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 backdrop-blur-sm">
                    <AnimatePresence mode='wait'>
                        <motion.img
                            key={currentImage}
                            src={carouselImages[currentImage]}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1 }}
                            className="absolute inset-0 w-full h-full object-cover"
                            alt="Cultural Celebration"
                        />
                    </AnimatePresence>

                    {/* Carousel Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black/40 to-transparent pointer-events-none"></div>
                </div>

            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-6 left-1/2 transform -translate-x-1/2 opacity-70 hidden md:block"
            >
                <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
