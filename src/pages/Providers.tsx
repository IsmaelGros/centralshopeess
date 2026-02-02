import React from 'react';
import { motion } from 'framer-motion';
import {
    BarChart3,
    TrendingUp,
    Users,
    MapPin,
    ShoppingCart,
    Database,
    CheckSquare,
    CheckCircle2,
    PieChart,
    Building2,
    ArrowRight,
    Target,
    Zap,
    FileBarChart,
    Truck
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

const Providers = () => {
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
                        <motion.span variants={fadeInUp} className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-6 block">
                            Soluciones para Proveedores
                        </motion.span>
                        <motion.h1 variants={fadeInUp} className="text-4xl md:text-7xl font-serif font-black leading-tight mb-8">
                            Transforma la gestión <br /><span className="text-primary italic">comercial</span> en una experiencia profesional
                        </motion.h1>
                        <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-white/80 font-light leading-relaxed mb-12">
                            Un canal crítico con demasiada fricción. Shooppess lo convierte en un proceso claro, centralizado y fiable.
                        </motion.p>
                        <motion.div variants={fadeInUp} className="flex justify-center gap-4">
                            <Button onClick={openDemoModal} variant="primary" size="lg" className="px-8 py-3">
                                Quiero ser proveedor
                            </Button>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Section 1: The Problem (Friction) */}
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
                                subtitle="Problema actual del canal"
                                title="Fricciones que cuestan dinero"
                                description="Pedidos dispersos por email y WhatsApp, catálogos desactualizados y precios que cambian generan una fricción constante."
                            />

                            <div className="space-y-4">
                                <div className="p-6 bg-navy-dark/5 rounded-2xl border border-navy-dark/10">
                                    <h4 className="font-bold text-navy-dark mb-2 flex items-center gap-2">
                                        <Zap className="text-primary w-5 h-5" /> El Caos Diario
                                    </h4>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0"></span>
                                            <span className="text-gray-600">Errores de stock, cantidades y condiciones.</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0"></span>
                                            <span className="text-gray-600">Llamadas que se alargan y consumen tiempo comercial.</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0"></span>
                                            <span className="text-gray-600">Falta de estándar en datos de producto.</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="bg-navy-dark p-12 rounded-[3.5rem] shadow-2xl relative z-10 text-center">
                                <p className="text-white text-3xl md:text-4xl font-serif italic font-black leading-tight mb-6">
                                    "Cada fricción operativa se traduce en coste invisible."
                                </p>
                                <div className="inline-block bg-primary/20 backdrop-blur-md border border-primary/30 rounded-xl px-6 py-3">
                                    <span className="text-primary font-bold tracking-wider uppercase text-sm">Nuestra Misión</span>
                                </div>
                                <p className="text-white/80 mt-6 text-lg font-light">
                                    Ordenar el canal significa recuperar eficiencia y control. Shooppess ordena el proceso y aporta trazabilidad.
                                </p>
                            </div>
                            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Section 2: The Solution (Workflow) */}
            <section className="py-32 bg-gray-50 px-6">
                <div className="container mx-auto max-w-7xl">
                    <div className="text-center mb-20">
                        <SectionTitle
                            subtitle="Nuestra Solución"
                            title="Un flujo de compra profesional"
                            description="De extremo a extremo, diseñado para eliminar errores y centralizar la demanda."
                            centered
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                        <WorkflowCard
                            step="01"
                            title="Acceso Filtrado"
                            desc="La estación ve solo proveedores que sirven en su zona."
                            icon={<MapPin />}
                        />
                        <WorkflowCard
                            step="02"
                            title="Carrito Multiproveedor"
                            desc="Catálogo unificado, precios claros y sin sorpresas."
                            icon={<ShoppingCart />}
                        />
                        <WorkflowCard
                            step="03"
                            title="Integración"
                            desc="Normalización de formatos y categorización automática."
                            icon={<Database />}
                        />
                        <WorkflowCard
                            step="04"
                            title="Pedidos Automáticos"
                            desc="División por proveedor y confirmación antes de ejecutar."
                            icon={<CheckSquare />}
                        />
                        <WorkflowCard
                            step="05"
                            title="Gestión Directa"
                            desc="El proveedor gestiona pago y logística directamente."
                            icon={<Truck />}
                        />
                    </div>
                </div>
            </section>

            {/* Section 3: Values & Network Dimension */}
            <section className="py-32 bg-navy text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-5 mix-blend-overlay"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="mb-20 text-center">
                        <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Dimensión de la Red</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-black mb-6">Un ecosistema en crecimiento</h2>
                        <p className="text-xl text-white/70 font-light max-w-3xl mx-auto">
                            La expansión no depende de captación aislada, se apoya en estructura asociativa y tutelaje sectorial (CEEES).
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 mb-20">
                        <StatCard number="42" label="PDV Activos" sub="Validación territorial (Lleida)" />
                        <StatCard number="73" label="En Proceso" sub="Inclusión tutelada" />
                        <StatCard number="115" label="PDV Potencial" sub="Fase 1 de expansión" />
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 items-center bg-white/5 p-10 rounded-3xl border border-white/10">
                        <div>
                            <h3 className="text-3xl font-serif font-bold mb-6">Facturación Agregada</h3>
                            <p className="text-white/80 mb-8 font-light">
                                La diferencia entre 8,4M€ y 23M€ no es crecimiento orgánico. Es estructura, agregación y coordinación de compra.
                            </p>
                            <div className="space-y-6">
                                <div className="bg-navy-dark/50 p-6 rounded-xl border border-white/5">
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="text-gray-400 text-sm uppercase tracking-wider">Actual (42 PDV)</span>
                                        <span className="text-2xl font-bold text-white">8.4 M€</span>
                                    </div>
                                    <div className="w-full bg-gray-700 rounded-full h-2">
                                        <div className="bg-primary h-2 rounded-full" style={{ width: '36%' }}></div>
                                    </div>
                                </div>
                                <div className="bg-navy-dark/50 p-6 rounded-xl border border-white/5">
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="text-gray-400 text-sm uppercase tracking-wider">Potencial (115 PDV)</span>
                                        <span className="text-2xl font-bold text-primary">23 M€</span>
                                    </div>
                                    <div className="w-full bg-gray-700 rounded-full h-2">
                                        <div className="bg-primary h-2 rounded-full" style={{ width: '100%' }}></div>
                                    </div>
                                    <p className="text-xs text-right text-gray-400 mt-2">* Alta rotación estimada en 80%</p>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-primary/20 rounded-lg text-primary"><Users size={24} /></div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Valor para el Proveedor</h4>
                                    <p className="text-white/70 text-sm">Un interlocutor único e implantación por fases. Acceso directo a decisores.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-primary/20 rounded-lg text-primary"><BarChart3 size={24} /></div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Demanda Predecible</h4>
                                    <p className="text-white/70 text-sm">Categorías medidas y reporting mensual para optimizar rotación y cuota.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-primary/20 rounded-lg text-primary"><TrendingUp size={24} /></div>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Escalable</h4>
                                    <p className="text-white/70 text-sm">Testeo en territorios de alta densidad y escalado con respaldo institucional.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 4: Market Analysis (Categories) */}
            <section className="py-24 bg-white px-6">
                <div className="container mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16">
                        <div>
                            <SectionTitle
                                subtitle="Análisis de Demanda"
                                title="Categorías de Alta Rotación"
                                description="No hablamos de referencias aisladas, sino de categorías tractoras que concentran relación, margen y reposición recurrente."
                            />
                            <div className="mt-10 grid grid-cols-2 gap-4">
                                {['Cervezas', 'Agua', 'Té y Café', 'Refrescos', 'Energéticas', 'Snacks Salados', 'Bollería', 'Alimentación Básica'].map((cat, i) => (
                                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                                        <div className="w-2 h-2 rounded-full bg-primary/60"></div>
                                        <span className="font-medium text-navy-dark">{cat}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 p-6 bg-blue-50 rounded-2xl border border-blue-100">
                                <h4 className="font-bold text-navy-dark mb-2">Dato Clave</h4>
                                <p className="text-gray-600">
                                    <span className="font-bold text-primary">53.4%</span> del volumen está en Bebidas (Agua + Té/Café + Energéticas + Refresco + Zumos).
                                </p>
                            </div>
                        </div>

                        <div className="bg-navy-dark text-white p-10 rounded-3xl shadow-xl">
                            <h3 className="text-2xl font-serif font-bold mb-8">Escenarios de Cuota Capturable</h3>

                            <div className="space-y-8">
                                <div>
                                    <h4 className="text-sm uppercase tracking-widest text-primary mb-4 border-b border-white/10 pb-2">Sobre Alta Rotación Actual (5,04M€)</h4>
                                    <div className="space-y-3">
                                        <div className="flex justify-between text-sm">
                                            <span>10% Cuota</span>
                                            <span className="font-mono font-bold">0,672 M€/año</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span>20% Cuota</span>
                                            <span className="font-mono font-bold">1,344 M€/año</span>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-sm uppercase tracking-widest text-primary mb-4 border-b border-white/10 pb-2">Sobre Alta Rotación Potencial (13,8M€)</h4>
                                    <div className="space-y-3">
                                        <div className="flex justify-between text-sm">
                                            <span>10% Cuota</span>
                                            <span className="font-mono font-bold">1,84 M€/año</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-primary font-bold">20% Cuota</span>
                                            <span className="font-mono font-bold text-primary text-lg">3,680 M€/año</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-10 pt-6 border-t border-white/10 text-center">
                                <p className="text-sm text-white/60 italic">Con un acuerdo marco y despliegue por fases, el crecimiento es incremental y medible.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 5: Implementation & CTA */}
            <section className="py-24 bg-gray-50 px-6">
                <div className="container mx-auto max-w-4xl">
                    <div className="text-center mb-12">
                        <SectionTitle
                            subtitle="Siguiente Paso"
                            title="Acuerdo Marco y Negociación"
                            description="Proponemos un acuerdo estructurado de volumen y crecimiento conjunto."
                            centered
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <h4 className="font-bold text-navy-dark mb-4 text-xl">Fases de Implementación</h4>
                            <ul className="space-y-4">
                                <li className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-navy-dark text-white flex items-center justify-center font-bold">1</div>
                                    <div>
                                        <strong className="block text-navy-dark">Categorías Core</strong>
                                        <span className="text-sm text-gray-500">Cervezas, Agua, Snacks...</span>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-navy-dark/80 text-white flex items-center justify-center font-bold">2</div>
                                    <div>
                                        <strong className="block text-navy-dark">Surtido Ampliado</strong>
                                        <span className="text-sm text-gray-500">Energéticas, Hielo, Conveniencia...</span>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-navy-dark/60 text-white flex items-center justify-center font-bold">3</div>
                                    <div>
                                        <strong className="block text-navy-dark">Optimización</strong>
                                        <span className="text-sm text-gray-500">Datos, Rotación, Nuevas oportunidades</span>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
                            <h4 className="font-bold text-navy-dark mb-6 text-xl">Nuestra Propuesta</h4>
                            <ul className="space-y-3 text-gray-600 mb-8">
                                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary" /> Reunión de negociación comercial</li>
                                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary" /> Estructura de rappels por volumen</li>
                                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary" /> Política comercial por categorías</li>
                            </ul>
                            <Button onClick={openDemoModal} variant="primary" size="lg" className="w-full">
                                Solicitar Reunión
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

const SectionTitle = ({ subtitle, title, description, centered = false }: { subtitle: string, title: string, description: string, centered?: boolean }) => (
    <div className={centered ? "text-center" : "text-left"}>
        <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">{subtitle}</span>
        <h2 className="text-3xl md:text-5xl font-serif font-black text-navy-dark mb-6 leading-tight">{title}</h2>
        <p className="text-lg md:text-xl text-gray-500 font-light leading-relaxed">{description}</p>
    </div>
);

const WorkflowCard = ({ step, title, desc, icon }: { step: string, title: string, desc: string, icon: React.ReactNode }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center text-center group">
        <div className="w-12 h-12 bg-navy-dark/5 text-navy-dark rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
            {icon}
        </div>
        <span className="text-xs font-bold text-primary mb-2 tracking-widest uppercase">Paso {step}</span>
        <h3 className="font-serif font-bold text-lg mb-2 text-navy-dark">{title}</h3>
        <p className="text-sm text-gray-500">{desc}</p>
    </div>
);

const StatCard = ({ number, label, sub }: { number: string, label: string, sub: string }) => (
    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl text-center hover:bg-white/10 transition-colors cursor-default">
        <div className="text-6xl font-black font-serif text-primary mb-2">{number}</div>
        <div className="text-xl font-bold mb-1">{label}</div>
        <div className="text-sm text-white/60">{sub}</div>
    </div>
);


export default Providers;
