import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { roles } from '../data/roles';
import { X, CheckCircle, Target, BookOpen, User } from 'lucide-react';

const RoleList = () => {
    const [selectedRole, setSelectedRole] = useState(null);

    const openModal = (role) => setSelectedRole(role);
    const closeModal = () => setSelectedRole(null);

    return (
        <section id="roles" className="py-20 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-brand-red font-bold text-sm tracking-widest uppercase mb-3">Join the Team</h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-brand-black">Organizing Committee Roles</h3>
                    <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                        Find the role that fits your passion and skills. Click on a role to view detailed responsibilities and apply.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {roles.map((role) => (
                        <motion.div
                            key={role.id}
                            layoutId={`card-${role.id}`}
                            onClick={() => openModal(role)}
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-red/30 transition-all cursor-pointer group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 group-hover:bg-brand-red/10"></div>

                            <div className="relative z-10">
                                <div className="text-brand-red font-semibold mb-2">{role.openings} Opening{role.openings > 1 ? 's' : ''}</div>
                                <h4 className="text-2xl font-bold text-brand-black mb-4 group-hover:text-brand-red transition-colors">{role.title}</h4>
                                <p className="text-gray-600 line-clamp-3 mb-6">{role.description[0]}</p>

                                <button className="text-brand-dark font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                                    View Details <span className="text-xl">→</span>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Role Detail Modal */}
            <AnimatePresence>
                {selectedRole && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={closeModal}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        >
                            <motion.div
                                layoutId={`card-${selectedRole.id}`}
                                onClick={(e) => e.stopPropagation()}
                                className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl relative"
                            >
                                {/* Header */}
                                <div className="bg-brand-dark p-8 md:p-10 text-white relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
                                    <button
                                        onClick={closeModal}
                                        className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
                                    >
                                        <X className="w-5 h-5 text-white" />
                                    </button>

                                    <h3 className="text-3xl md:text-4xl font-bold mb-2 relative z-10">{selectedRole.title}</h3>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-sm font-medium relative z-10">
                                        <User className="w-4 h-4" /> {selectedRole.openings} Opening{selectedRole.openings > 1 ? 's' : ''}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-8 md:p-10 space-y-8">

                                    {/* Job Description */}
                                    <div>
                                        <h4 className="flex items-center gap-2 text-lg font-bold text-brand-dark mb-4 group">
                                            <BookOpen className="w-5 h-5" /> Job Description
                                        </h4>
                                        <ul className="space-y-3">
                                            {selectedRole.description.map((item, idx) => (
                                                <li key={idx} className="flex items-start gap-3 text-gray-700">
                                                    <span className="mt-1.5 w-1.5 h-1.5 bg-brand-red rounded-full flex-shrink-0"></span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        {/* Skills */}
                                        <div>
                                            <h4 className="flex items-center gap-2 text-lg font-bold text-brand-dark mb-4">
                                                <CheckCircle className="w-5 h-5" /> Skills & Knowledge
                                            </h4>
                                            <ul className="space-y-2">
                                                {selectedRole.skills.map((skill, idx) => (
                                                    <li key={idx} className="text-gray-600 bg-gray-50 px-3 py-2 rounded-lg text-sm border border-gray-100">
                                                        {skill}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* KPIs */}
                                        <div>
                                            <h4 className="flex items-center gap-2 text-lg font-bold text-brand-dark mb-4">
                                                <Target className="w-5 h-5" /> KPIs / MoS
                                            </h4>
                                            <ul className="space-y-2">
                                                {selectedRole.kpis.map((kpi, idx) => (
                                                    <li key={idx} className="text-gray-600 bg-gray-50 px-3 py-2 rounded-lg text-sm border border-gray-100">
                                                        {kpi}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Learning Outcomes */}
                                    <div className="bg-brand-red/5 p-6 rounded-xl border border-brand-red/10">
                                        <h4 className="text-lg font-bold text-brand-dark mb-3">Learning Outcomes</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedRole.outcomes.map((outcome, idx) => (
                                                <span key={idx} className="px-3 py-1 bg-white text-brand-dark text-sm rounded-full shadow-sm border border-brand-red/10">
                                                    {outcome}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Apply Button */}
                                    <div className="pt-4 border-t border-gray-100 flex justify-center md:justify-end">
                                        <a
                                            href="https://forms.gle/YLaMWLUqisDUEW3W8"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center px-8 py-4 bg-brand-red text-white font-bold rounded-xl hover:bg-brand-dark transition-all transform active:scale-95 shadow-lg shadow-brand-red/30 text-center"
                                        >
                                            Apply for {selectedRole.title.split(' ').slice(0, 2).join(' ')}
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </section>
    );
};

export default RoleList;
