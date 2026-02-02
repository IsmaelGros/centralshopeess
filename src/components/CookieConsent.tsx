import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from './Button';

const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            const timer = setTimeout(() => setIsVisible(true), 2000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookie-consent', 'accepted');
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem('cookie-consent', 'declined');
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 50, scale: 0.9 }}
                    className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:max-w-md z-[100]"
                >
                    <div className="bg-white/80 dark:bg-navy/90 backdrop-blur-xl border border-white/20 dark:border-white/10 p-6 md:p-8 rounded-[2rem] shadow-2xl relative overflow-hidden group">
                        {/* Decorative background circle */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-primary/10 transition-colors pointer-events-none"></div>

                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-primary/10 rounded-xl">
                                    <Cookie className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-xl font-serif font-bold text-navy-dark dark:text-white">Aviso de Privacidad</h3>
                            </div>

                            <p className="text-sm text-navy-dark/60 dark:text-white/60 leading-relaxed mb-6 font-light">
                                Utilizamos cookies propias y de terceros para mejorar tu experiencia, analizar el tráfico y personalizar el contenido. Puedes aceptar todas las cookies o configurar tus preferencias.
                                <Link to="/cookies" className="text-primary font-bold hover:underline ml-1">Más info</Link>
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <Button
                                    onClick={handleAccept}
                                    variant="primary"
                                    className="flex-1 h-11 rounded-xl text-sm font-bold"
                                >
                                    Aceptar todo
                                </Button>
                                <Button
                                    onClick={handleDecline}
                                    variant="outline"
                                    className="flex-1 h-11 rounded-xl text-sm font-bold text-navy-dark dark:text-white border-navy/10 dark:border-white/10"
                                >
                                    Solo necesarias
                                </Button>
                            </div>
                        </div>

                        <button
                            onClick={() => setIsVisible(false)}
                            className="absolute top-4 right-4 p-1 text-navy-dark/20 dark:text-white/20 hover:text-navy-dark dark:hover:text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CookieConsent;
