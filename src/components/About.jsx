import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section className="py-20 md:py-32 bg-white relative overflow-hidden">
            {/* Decorative Texture */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-brand-red font-bold text-sm tracking-widest uppercase mb-3"
                    >
                        About the Event
                    </motion.h2>

                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-3xl md:text-4xl font-bold text-brand-black mb-6"
                    >
                        Where Tradition Meets Leadership
                    </motion.h3>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg text-gray-600 leading-relaxed"
                    >
                        <span className="font-semibold text-brand-dark">Kokila Rawaya</span> is a signature cultural initiative by AIESEC in SLIIT, designed to celebrate the spirit of the Sinhala & Tamil New Year. Beyond the festivities, it is a platform for young leaders to develop their potential, fostering teamwork, logistical mastery, and community impact. By joining the Organizing Committee, you aren't just planning an event, you're crafting an experience that honors our heritage while building your future.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "Cultural Heritage", desc: "Showcasing the vibrancy of Sinhala & Tamil traditions through immersive experiences." },
                        { title: "Leadership", desc: "A practical environment to hone your management, negotiation, and teamwork skills." },
                        { title: "Community Impact", desc: "Creating a shared space for connection and celebration within the AIESEC in SLIIT community." }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
                            className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg hover:border-brand-red/20 transition-all duration-300"
                        >
                            <div className="w-12 h-12 rounded-full bg-brand-red/10 flex items-center justify-center mb-6">
                                <div className="w-6 h-6 bg-brand-red rounded-full"></div>
                            </div>
                            <h4 className="text-xl font-bold text-brand-black mb-3">{item.title}</h4>
                            <p className="text-gray-600">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
