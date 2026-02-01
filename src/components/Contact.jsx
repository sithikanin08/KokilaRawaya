import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';

import yenulImg from '../assets/Yenul.png';
import chamindiImg from '../assets/chamindi.jpg';

const contacts = [
    {
        name: 'Yenul Perera',
        role: 'LCVP iGT B2B & VD',
        email: 'yenulperera@aiesec.net',
        phone: '+94 77 479 1096',
        image: yenulImg,
    },
    {
        name: 'Chamindi Kaveesha',
        role: 'LCVP oGTe',
        email: 'chamindikaveesha0709@aiesec.net',
        phone: '+94 77 725 7027',
        image: chamindiImg,
    }
];

const Contact = () => {
    return (
        <section className="py-20 bg-gray-50 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-brand-red font-bold text-sm tracking-widest uppercase mb-3">Get in Touch</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-brand-black">Contact Us</h3>
                    <p className="text-gray-600 mt-4">Have questions? Reach out to event managers.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {contacts.map((contact, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg hover:border-brand-primary/20 transition-all text-center group"
                        >
                            <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-2 border-brand-primary/10 group-hover:border-brand-primary/30 transition-colors">
                                <img
                                    src={contact.image}
                                    alt={contact.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <h4 className="text-xl font-bold text-brand-black mb-1">{contact.name}</h4>
                            <p className="text-brand-primary font-medium text-sm mb-6">{contact.role}</p>

                            <div className="space-y-3">
                                <a
                                    href={`mailto:${contact.email}`}
                                    className="flex items-center justify-center gap-2 text-gray-600 hover:text-brand-primary transition-colors"
                                >
                                    <Mail className="w-4 h-4" />
                                    {contact.email}
                                </a>
                                <a
                                    href={`tel:${contact.phone.replace(/\s/g, '')}`}
                                    className="flex items-center justify-center gap-2 text-gray-600 hover:text-brand-primary transition-colors"
                                >
                                    <Phone className="w-4 h-4" />
                                    {contact.phone}
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Contact;
