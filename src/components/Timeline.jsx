import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle } from 'lucide-react';

const events = [
    { date: '1st Feb', title: 'Application Opening', status: 'completed' },
    { date: '5th Feb', title: 'OCP Deadline', status: 'active' },
    { date: '10th Feb', title: 'OCP Announcement', status: 'upcoming' },
    { date: '14th Feb', title: 'OCVP Deadline', status: 'upcoming' },
    { date: '18th Feb', title: 'OC Announcement', status: 'upcoming' },
];

const Timeline = () => {
    return (
        <section className="py-20 bg-white relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-1/2 left-0 w-full h-px bg-brand-red/10 -translate-y-1/2 hidden md:block"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-brand-red font-bold text-sm tracking-widest uppercase mb-3">Roadmap</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-brand-black">Recruitment Timeline</h3>
                </div>

                <div className="relative">
                    {/* Vertical Line for Mobile */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-brand-red/20 md:hidden"></div>

                    <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 md:gap-4">
                        {events.map((event, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="flex flex-col items-center text-center relative w-full md:w-1/5 group"
                            >
                                {/* Connector Line (Desktop) */}
                                {index < events.length - 1 && (
                                    <div className="hidden md:block absolute top-6 left-1/2 w-full h-0.5 bg-brand-red/10 -z-10 group-hover:bg-brand-red/30 transition-colors"></div>
                                )}

                                {/* Icon Circle */}
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-all duration-300 z-10 border-4 border-white ${event.status === 'completed' ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/30' :
                                        event.status === 'active' ? 'bg-white border-brand-primary text-brand-primary shadow-lg scale-110' :
                                            'bg-gray-100 text-gray-400'
                                    }`}>
                                    {event.status === 'completed' ? <CheckCircle className="w-6 h-6" /> : <Calendar className="w-5 h-5" />}
                                </div>

                                {/* Date Badge */}
                                <div className={`px-3 py-1 rounded-full text-xs font-bold mb-2 ${event.status === 'active' ? 'bg-brand-primary text-white' : 'bg-gray-100 text-gray-600'
                                    }`}>
                                    {event.date}
                                </div>

                                {/* Title */}
                                <h4 className={`text-lg font-bold ${event.status === 'upcoming' ? 'text-gray-500' : 'text-brand-black'
                                    }`}>
                                    {event.title}
                                </h4>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Timeline;
