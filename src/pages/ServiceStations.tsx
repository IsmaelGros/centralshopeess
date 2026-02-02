import React from 'react';
import { motion } from 'framer-motion';
import {
    Mail,
    MessageSquare,
    Clock,
    AlertTriangle,
    PhoneCall,
    Zap,
    CheckCircle2,
    ChevronRight,
    MapPin,
    ShoppingCart,
    Database,
    CheckSquare,
    TrendingUp
} from 'lucide-react';
import Button from '../components/Button';
import { useDemoModal } from '../context/DemoModalContext';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15
        }
    }
};

const ServiceStations = () => {
    const { openDemoModal } = useDemoModal();

    return (
        <div className="bg-bg overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative pt-44 pb-24 mesh-gradient-navy text-white overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                        className="max-w-4xl mx-auto text-center"
                    >
                        <motion.span variants={fadeInUp} className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-6 block">Soluciones para Estaciones de Servicio</motion.span>
                        <motion.h1 variants={fadeInUp} className="text-4xl md:text-7xl font-serif font-black leading-tight mb-8">
                            Comprar sigue siendo <br /><span className="text-primary italic">demasiado manual</span>
                        </motion.h1>
                        <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-white/80 font-light leading-relaxed mb-12">
                            Pedidos dispersos, catálogos desactualizados y fricción constante. Es hora de un flujo profesional.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Problems Section */}
            <section className="py-32 bg-white relative overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                            className="space-y-8"
                        >
                            <SectionTitle
                                subtitle="El Desafío Actual"
                                title="Fricciones que frenan tu negocio"
                                description="La realidad de las compras B2B en el sector energético está anclada en procesos del pasado."
                            />

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <ProblemItem icon={<Mail className="w-6 h-6" />} text="Pedidos dispersos por email y WhatsApp" />
                                <ProblemItem icon={<AlertTriangle className="w-6 h-6" />} text="Catálogos desactualizados" />
                                <ProblemItem icon={<Zap className="w-6 h-6" />} text="Precios que cambian y generan fricción" />
                                <ProblemItem icon={<PhoneCall className="w-6 h-6" />} text="Llamadas que se alargan y consumen tiempo" />
                                <ProblemItem icon={<CheckSquare className="w-6 h-6" />} text="Errores de stock, cantidades y condiciones" />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="bg-navy-dark p-12 rounded-[3.5rem] shadow-2xl relative z-10">
                                <p className="text-white text-3xl md:text-4xl font-serif italic font-black leading-tight">
                                    "Cada compra es una pequeña aventura… <br className="hidden md:block" />y muchas veces, un pequeño caos."
                                </p>
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Solution Overview */}
            <section className="peach-mesh py-32 px-6">
                <div className="container mx-auto max-w-5xl text-center">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                    >
                        <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-serif font-black text-navy-dark leading-tight mb-8">
                            La conexión en un único entorno
                        </motion.h2>
                        <motion.p variants={fadeInUp} className="text-xl md:text-3xl text-navy-dark/70 font-light leading-relaxed mb-12">
                            Shopeess es una plataforma asociativa B2B que ordena el proceso de compra, reduce fricciones operativas y aporta trazabilidad, control y datos.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Workflow Section */}
            <section className="py-32 bg-white px-6">
                <div className="container mx-auto max-w-7xl">
                    <div className="text-center mb-24">
                        <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Metodología</span>
                        <h2 className="text-4xl md:text-6xl font-serif font-black text-navy-dark mb-8">Un flujo de compra profesional</h2>
                        <p className="text-xl text-gray-500 font-light max-w-2xl mx-auto">No es solo un pedido digital. Es un flujo profesional de compra, ordenado de principio a fin.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                        <WorkflowStep
                            number="1"
                            title="Acceso y catálogo filtrado por zona"
                            desc="Entras en tu catálogo con proveedores que sirven en tu ubicación."
                            icon={<MapPin />}
                        />
                        <WorkflowStep
                            number="2"
                            title="Navegación y carrito multiproveedor"
                            desc="Catálogo unificado, precios claros y stock visible en tiempo real."
                            icon={<ShoppingCart />}
                        />
                        <WorkflowStep
                            number="3"
                            title="Integración inteligente de catálogos"
                            desc="Normalización de formatos y estandarización en modelo de datos."
                            icon={<Database />}
                        />
                        <WorkflowStep
                            number="4"
                            title="Confirmación y división automática"
                            desc="Separación por proveedor y confirmación antes de ejecutar."
                            icon={<CheckSquare />}
                        />
                        <WorkflowStep
                            number="5"
                            title="Pagos, entrega y acompañamiento"
                            desc="Histórico completo, trazabilidad y pedidos repetibles."
                            icon={<CheckCircle2 />}
                        />
                    </div>
                </div>
            </section>

            {/* Complexity & Automation */}
            <section className="py-32 bg-navy text-white relative overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                        >
                            <h2 className="text-4xl md:text-6xl font-serif font-black mb-8 leading-tight">Para ti es simple. Para nosotros, la complejidad está controlada.</h2>
                            <p className="text-xl text-white/70 leading-relaxed font-light mb-10">
                                Integramos catálogos de múltiples proveedores aunque vengan en distintos formatos. Un flujo automatizado transforma, limpia y categoriza la información para que puedas comprar con confianza, sin confusiones.
                            </p>
                            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
                                <h4 className="text-primary font-bold mb-4 uppercase tracking-widest text-sm">Automatización inteligente sin el hype</h4>
                                <p className="text-lg font-light text-white/90">Estandarizamos los datos para que tú solo veas lo que importa: productos, precios y disponibilidad.</p>
                            </div>
                        </motion.div>

                        <div className="grid grid-cols-1 gap-6">
                            {[
                                "Agiliza las operaciones diarias",
                                "Reduce errores humanos",
                                "Proceso organizado",
                                "Reducción de tiempo",
                                "Aumento de control"
                            ].map((benefit, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-6 p-6 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors"
                                >
                                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="text-primary w-6 h-6" />
                                    </div>
                                    <span className="text-xl font-medium">{benefit}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Closing Section */}
            <section className="py-24 bg-white px-6">
                <div className="container mx-auto max-w-4xl text-center">
                    <SectionTitle
                        subtitle="Conclusión"
                        title="Una forma moderna de gestionar compras"
                        description="Alineada con las necesidades reales de las estaciones de servicio."
                        centered
                    />
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6 mesh-gradient-navy text-white text-center rounded-t-[4rem]">
                <div className="container mx-auto">
                    <h2 className="text-4xl md:text-5xl font-serif font-black mb-10 italic">¿Listo para profesionalizar tus compras?</h2>
                    <Button onClick={openDemoModal} variant="primary" size="lg" className="px-12 py-4 text-xl">
                        Solicitar mi demo ahora
                    </Button>
                </div>
            </section>
        </div>
    );
};

const SectionTitle = ({ subtitle, title, description, centered = false }: { subtitle: string, title: string, description: string, centered?: boolean }) => (
    <div className={centered ? "text-center" : "text-left"}>
        <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">{subtitle}</span>
        <h2 className="text-4xl md:text-5xl font-serif font-black text-navy-dark mb-6 leading-tight">{title}</h2>
        <p className="text-lg md:text-xl text-gray-500 font-light leading-relaxed">{description}</p>
    </div>
);

const ProblemItem = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
    <div className="flex items-center gap-4 p-5 bg-navy-dark/5 rounded-2xl group hover:bg-navy-dark hover:text-white transition-all duration-300">
        <div className="p-3 bg-white shadow-sm rounded-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
            {icon}
        </div>
        <span className="font-bold text-navy-dark group-hover:text-white transition-colors duration-300">{text}</span>
    </div>
);

const WorkflowStep = ({ number, title, desc, icon }: { number: string, title: string, desc: string, icon: React.ReactNode }) => (
    <motion.div
        variants={fadeInUp}
        className="text-center space-y-6 group"
    >
        <div className="relative">
            <div className="w-16 h-16 bg-navy text-white rounded-2xl flex items-center justify-center mx-auto shadow-2xl group-hover:bg-primary group-hover:scale-110 transition-all duration-500 z-10 relative">
                <div className="w-6 h-6">{icon}</div>
            </div>
            <div className="absolute top-0 right-1/4 -translate-y-1/2 translate-x-1/2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-black text-xs z-20 shadow-lg border-2 border-white">
                {number}
            </div>
        </div>
        <h3 className="text-xl font-bold font-serif px-2">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed max-w-[200px] mx-auto font-light">{desc}</p>
    </motion.div>
);

export default ServiceStations;
