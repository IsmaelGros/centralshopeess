import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ShoppingBag, MapPin, Factory, ChevronRight } from 'lucide-react';
import { useDemoModal } from '../context/DemoModalContext';
import Button from './Button';

const DemoModal = () => {
    const { isOpen, view, setView, closeDemoModal } = useDemoModal();
    const [formData, setFormData] = useState({ name: '', email: '', company: '', phone: '', province: '' });
    const [loading, setLoading] = useState(false);

    const handleBack = () => {
        if (view === 'form-pdv' || view === 'form-provider') {
            setView('selection');
        } else if (view === 'success') {
            closeDemoModal();
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const ENDPOINT = view === 'form-provider'
            ? 'https://formspree.io/f/xqelgjpe'
            : 'https://formspree.io/f/mdadpjeo';

        try {
            const response = await fetch(ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setView('success');
            } else {
                alert('Hubo un error al enviar el formulario. Por favor, inténtelo de nuevo.');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Hubo un problema de conexión. Por favor, revise su internet.');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/80 backdrop-blur-md px-4 py-10 overflow-y-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[500px]"
                >
                    {/* decorative background element */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>

                    {/* Sidebar / Image (Desktop only) */}
                    <div className="hidden md:block w-1/3 bg-navy p-10 text-white relative overflow-hidden">
                        <div className="relative z-10 flex flex-col h-full">
                            <div className="flex items-center gap-2 mb-12">
                                <ShoppingBag className="w-8 h-8 text-primary" />
                                <span className="text-2xl font-bold font-serif">Shopeess</span>
                            </div>

                            <div className="mt-auto space-y-6">
                                <h3 className="text-3xl font-serif font-bold leading-tight">
                                    Impulsa tu <span className="text-primary italic">rentabilidad</span>
                                </h3>
                                <p className="text-white/60 font-light leading-relaxed">
                                    Únete a la central de compras digital líder del sector.
                                </p>
                            </div>
                        </div>
                        {/* decorative mesh overlay */}
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 mesh-gradient-navy"></div>
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 p-8 md:p-12 relative">
                        {/* Close button */}
                        <button
                            onClick={closeDemoModal}
                            className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors z-20"
                        >
                            <X className="w-6 h-6 text-navy-dark/40" />
                        </button>

                        <AnimatePresence mode="wait">
                            {view === 'selection' && (
                                <motion.div
                                    key="selection"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="h-full flex flex-col"
                                >
                                    <h2 className="text-3xl font-serif font-bold text-navy-dark mb-4">Solicita tu Demo</h2>
                                    <p className="text-gray-500 mb-10">Selecciona tu perfil para ofrecerte la mejor experiencia.</p>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div
                                            onClick={() => setView('form-pdv')}
                                            className="group glass-card border-navy/5 p-6 rounded-2xl cursor-pointer hover:border-primary/50 transition-all hover:shadow-xl flex flex-col items-center justify-center text-center min-h-[160px]"
                                        >
                                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                                <MapPin className="text-primary w-6 h-6" />
                                            </div>
                                            <h4 className="text-lg font-bold text-navy-dark mb-1 leading-tight">Estación de Servicio / PDV</h4>
                                            <p className="text-xs text-gray-500 font-light max-w-[180px]">Optimiza tus compras y control de gastos.</p>
                                        </div>

                                        <div
                                            onClick={() => setView('form-provider')}
                                            className="group glass-card border-navy/5 p-6 rounded-2xl cursor-pointer hover:border-primary/50 transition-all hover:shadow-xl flex flex-col items-center justify-center text-center min-h-[160px]"
                                        >
                                            <div className="w-12 h-12 bg-navy/5 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                                <Factory className="text-navy-dark w-6 h-6" />
                                            </div>
                                            <h4 className="text-lg font-bold text-navy-dark mb-1 leading-tight">Soy un Proveedor</h4>
                                            <p className="text-xs text-gray-500 font-light max-w-[180px]">Conecta con la demanda y mejora tus cobros.</p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {(view === 'form-pdv' || view === 'form-provider') && (
                                <motion.div
                                    key="form"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="h-full flex flex-col"
                                >
                                    <button
                                        onClick={handleBack}
                                        className="mb-6 flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all"
                                    >
                                        <ChevronRight className="w-4 h-4 rotate-180" /> Volver
                                    </button>

                                    <h2 className="text-3xl font-serif font-bold text-navy-dark mb-2">
                                        {view === 'form-pdv' ? 'Demo Estación' : 'Demo Proveedor'}
                                    </h2>
                                    <p className="text-gray-500 mb-8">Déjanos tus datos y te contactaremos en menos de 24h.</p>

                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div>
                                            <label className="block text-sm font-bold text-navy-dark/60 mb-2 uppercase tracking-wider">Nombre Completo</label>
                                            <input
                                                required
                                                type="text"
                                                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-navy-dark"
                                                placeholder="Ej. Juan Pérez"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-navy-dark/60 mb-2 uppercase tracking-wider">Email Corporativo</label>
                                            <input
                                                required
                                                type="email"
                                                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-navy-dark"
                                                placeholder="juan@empresa.com"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-navy-dark/60 mb-2 uppercase tracking-wider">Empresa</label>
                                            <input
                                                required
                                                type="text"
                                                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-navy-dark"
                                                placeholder="Nombre de su negocio"
                                                value={formData.company}
                                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                            />
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-sm font-bold text-navy-dark/60 mb-2 uppercase tracking-wider">Teléfono</label>
                                                <input
                                                    required
                                                    type="tel"
                                                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-navy-dark"
                                                    placeholder="Ej. 600 000 000"
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold text-navy-dark/60 mb-2 uppercase tracking-wider">Provincia</label>
                                                <input
                                                    required
                                                    type="text"
                                                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-navy-dark"
                                                    placeholder="Ej. Madrid"
                                                    value={formData.province}
                                                    onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                                                />
                                            </div>
                                        </div>

                                        <Button
                                            variant="primary"
                                            className="w-full h-12 rounded-xl text-lg font-bold mt-4"
                                            disabled={loading}
                                        >
                                            {loading ? 'Enviando...' : 'Enviar Solicitud'}
                                        </Button>
                                    </form>
                                </motion.div>
                            )}

                            {view === 'success' && (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="h-full flex flex-col items-center justify-center text-center p-4"
                                >
                                    <div className="relative mb-8">
                                        <div className="absolute inset-[-20px] bg-primary/10 rounded-full blur-xl animate-pulse"></div>
                                        <div className="relative bg-primary/20 p-6 rounded-full border border-primary/30">
                                            <CheckCircle2 className="w-16 h-16 text-primary" />
                                        </div>
                                    </div>

                                    <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4">Solicitud Enviada</span>
                                    <h2 className="text-4xl font-serif font-bold text-navy-dark mb-6 leading-tight">¡Gracias por su interés!</h2>
                                    <p className="text-gray-500 text-lg leading-relaxed max-w-sm mb-10 font-light">
                                        Hemos recibido su solicitud correctamente. Un asesor de <span className="text-navy-dark font-bold">Shopeess</span> se pondrá en contacto con usted en las próximas 24-48 horas.
                                    </p>

                                    <Button
                                        variant="accent"
                                        className="w-full max-w-xs h-11 rounded-xl"
                                        onClick={closeDemoModal}
                                    >
                                        Entendido
                                    </Button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default DemoModal;
