import { motion } from 'framer-motion';
import {
    ArrowRight,
    TrendingUp,
    ShoppingBag,
    Users
} from 'lucide-react';
import Button from '../components/Button';
import { cn } from '../utils/cn';
import { useDemoModal } from '../context/DemoModalContext';
import { blogPosts } from '../data/blogPosts';
import BuyingFlow from '../components/BuyingFlow';

// Animation variants
const fadeInUp: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    },
};

const staggerContainer: any = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const SectionHeader = ({ title, description, light = false }: { title: string, description: string, light?: boolean }) => (
    <motion.div variants={fadeInUp} className="text-center max-w-3xl mx-auto mb-16 px-4">
        <h2 className={cn("text-3xl md:text-5xl font-serif font-bold mb-6", light ? "text-white" : "text-navy")}>
            {title}
        </h2>
        <p className={cn("text-lg md:text-xl", light ? "text-white/80" : "text-muted")}>
            {description}
        </p>
    </motion.div>
);

const Home = () => {
    const { openDemoModal } = useDemoModal();
    return (
        <div className="overflow-hidden bg-bg">
            {/* 1. Hero (Mesh Gradient Navy + Feature sidebar) */}
            <section className="relative min-h-[95vh] flex items-center mesh-gradient-navy text-white pt-20 overflow-hidden">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/40 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[180px] pointer-events-none"></div>
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] pointer-events-none animate-bounce-slow"></div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                            className="lg:col-span-8 space-y-10"
                        >
                            <motion.h1 variants={fadeInUp} className="text-5xl md:text-[5rem] font-extrabold font-serif leading-[1.05] tracking-tight text-white mb-8">
                                La central de compras <span className="text-primary">digital</span> para el sector
                            </motion.h1>
                            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl leading-relaxed font-light">
                                Un solo entorno, simple, centralizado y hecho para que todo fluya. Donde comprar no es un esfuerzo, sino un momento rápido, sencillo y fiable.
                            </motion.p>
                            <motion.div variants={fadeInUp} className="flex flex-wrap gap-5 pt-4">
                                <Button onClick={openDemoModal} variant="primary" size="lg" className="px-10 py-3 rounded-xl text-lg font-bold shadow-2xl shadow-primary/30">
                                    Solicitar demo
                                </Button>
                                <Button href="#como-funciona" variant="outline" size="lg" className="px-10 py-3 rounded-xl text-lg font-bold">
                                    Ver cómo funciona
                                </Button>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="lg:col-span-4 hidden lg:block"
                        >
                            <motion.div
                                whileHover={{ scale: 1.02, rotateY: 5 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                className="glass-card-dark p-10 rounded-[2.5rem] border border-white/10 relative overflow-hidden group shadow-2xl"
                            >
                                <div className="space-y-6 relative z-10">
                                    <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-6">
                                        <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">Flujo de compra</span>
                                        <div className="flex gap-1.5 font-mono text-[10px] text-white/30">
                                            <span>LIVE</span>
                                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                        </div>
                                    </div>

                                    <div className="relative">
                                        {/* Vertical line connector */}
                                        <div className="absolute left-[27px] top-8 bottom-8 w-0.5 bg-gradient-to-b from-primary via-blue-400 to-emerald-400 opacity-20 hidden sm:block"></div>

                                        <div className="space-y-8">
                                            {[
                                                { icon: "factory", title: "Proveedor", sub: "Origen del producto", color: "bg-white/5 text-white/40" },
                                                { icon: "map", title: "Catálogo personalizado", sub: "Ajustado por zona geográfica", color: "bg-primary text-white shadow-xl shadow-primary/20" },
                                                { icon: "verified", title: "Volumen verificado", sub: "Demanda real consolidada", color: "bg-blue-500 text-white shadow-xl shadow-blue-500/20" },
                                                { icon: "payments", title: "Precios transparentes", sub: "Sin sorpresas en factura", color: "bg-emerald-500 text-white shadow-xl shadow-emerald-500/20" },
                                                { icon: "local_gas_station", title: "Estación de Servicio", sub: "Recepción y validación", color: "bg-white/5 text-white/40" }
                                            ].map((step, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: 0.1 * i }}
                                                    className="flex items-start gap-6 relative group"
                                                >
                                                    <div className={cn(
                                                        "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border border-white/10 transition-transform duration-300 group-hover:scale-110 relative z-10",
                                                        step.color
                                                    )}>
                                                        <span className="material-symbols-outlined text-xl">{step.icon}</span>
                                                    </div>
                                                    <div className="flex flex-col pt-1">
                                                        <span className="text-base font-bold text-white group-hover:text-primary transition-colors">{step.title}</span>
                                                        <span className="text-xs text-white/40 font-light italic">{step.sub}</span>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 2. El Desafío (Problem) */}
            <section id="el-desafio" className="py-32 bg-[#F7F8FA] relative overflow-hidden">
                <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-blue-200/50 rounded-full blur-[100px] opacity-60 pointer-events-none"></div>
                <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-orange-200/50 rounded-full blur-[100px] opacity-60 pointer-events-none"></div>

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                    >
                        <div className="text-center mb-20">
                            <motion.span variants={fadeInUp} className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">El Desafío</motion.span>
                            <SectionHeader
                                title="El día a día sin Shopeess"
                                description="Pedidos dispersos, catálogos desactualizados, precios que cambian y llamadas que se alargan. Cada compra es una pequeña aventura, y muchas veces, un pequeño caos."
                            />
                        </div>

                        <div className="grid md:grid-cols-3 gap-10">
                            {[
                                { title: "Pedidos dispersos", icon: "format_list_bulleted", desc: "Correo electrónico, WhatsApp, llamadas... Cada proveedor tiene su propio canal y no hay claridad." },
                                { title: "Catálogos desactualizados", icon: "trending_down", desc: "Precios que cambian sin aviso, productos que ya no están disponibles y dudas constantes." },
                                { title: "Errores de cantidad", icon: "report_problem", desc: "'Me equivoqué en el precio', 'No tengo stock', 'Creí que habías pedido dos'... frases que conocemos demasiado bien." }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    variants={fadeInUp}
                                    className="glass-card border-navy/5 p-12 rounded-[3.5rem] group hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 relative overflow-hidden"
                                >
                                    <div className="relative z-10">
                                        <div className="w-14 h-14 bg-navy/5 rounded-full flex items-center justify-center mb-10 group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                                            <span className="material-symbols-outlined text-3xl text-navy-dark group-hover:text-white transition-colors duration-500">{item.icon}</span>
                                        </div>
                                        <h3 className="text-3xl font-serif font-black text-navy-dark mb-6 tracking-tight leading-tight">{item.title}</h3>
                                        <p className="text-gray-500 leading-relaxed text-lg font-light group-hover:text-navy-dark/70 transition-colors duration-500">{item.desc}</p>
                                    </div>

                                    {/* Subtle bottom accent line */}
                                    <div className="absolute bottom-0 left-0 w-0 h-1.5 bg-primary group-hover:w-full transition-all duration-700 ease-in-out"></div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 3. Qué es Shopeess (Peach Mesh) */}
            <section className="peach-mesh py-32 px-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-300/10 rounded-full blur-[150px] pointer-events-none"></div>
                <div className="container mx-auto max-w-7xl relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-20">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                            className="lg:w-1/2 space-y-10"
                        >
                            <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-serif font-extrabold text-navy-dark leading-tight">
                                Qué es Shopeess
                            </motion.h2>
                            <motion.p variants={fadeInUp} className="text-2xl text-navy-dark/70 leading-relaxed max-w-xl font-light">
                                La plataforma que conecta a estaciones de servicio y proveedores en un solo entorno, simple, centralizado y hecho para que todo fluya.
                            </motion.p>
                            <div className="space-y-6">
                                {[
                                    "Catálogo personalizado por zona",
                                    "Stock en tiempo real",
                                    "Precios transparentes"
                                ].map((text, i) => (
                                    <motion.div key={i} variants={fadeInUp} className="flex items-center gap-4 group">
                                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                                            <span className="material-symbols-outlined text-primary font-bold text-xl">check</span>
                                        </div>
                                        <span className="text-xl font-semibold text-navy-dark">{text}</span>
                                    </motion.div>
                                ))}
                            </div>
                            <motion.div variants={fadeInUp} className="pt-6">
                                <Button onClick={openDemoModal} variant="secondary" size="lg" className="px-10 py-3 rounded-xl">
                                    Descubrir la plataforma
                                </Button>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="lg:w-1/2 relative"
                        >
                            <div className="relative bg-white/40 backdrop-blur-xl p-8 rounded-[3rem] shadow-2xl border border-white/40">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="bg-white/80 p-10 rounded-[2rem] flex flex-col items-center justify-center text-center shadow-lg border border-white/20">
                                        <span className="material-symbols-outlined text-6xl text-navy-dark mb-4">local_gas_station</span>
                                        <p className="font-bold text-navy-dark text-xl">Estaciones</p>
                                    </div>
                                    <div className="bg-white/80 p-10 rounded-[2rem] flex flex-col items-center justify-center text-center shadow-lg border border-white/20">
                                        <span className="material-symbols-outlined text-6xl text-navy-dark mb-4">factory</span>
                                        <p className="font-bold text-navy-dark text-xl">Proveedores</p>
                                    </div>
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl border-[6px] border-white ring-8 ring-primary/5 animate-bounce-slow">
                                        <span className="material-symbols-outlined text-4xl">sync</span>
                                    </div>
                                </div>
                                <div className="mt-8 bg-navy-dark/5 p-8 rounded-[2rem] text-center border border-navy-dark/5">
                                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-navy-dark/40 mb-4 font-sans">Flujo de Datos Shopeess</p>
                                    <div className="h-3 w-full bg-gray-200/50 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: "66%" }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            className="h-full bg-primary shadow-[0_0_20px_rgba(240,138,36,0.5)]"
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 4. Cómo funciona (Stepper) */}
            <BuyingFlow />


            {/* 5. Soluciones a medida (Perfiles) */}
            <section id="para-quien" className="mesh-gradient-navy py-32 px-6 text-white relative overflow-hidden">
                <div className="absolute top-1/4 left-0 w-80 h-80 bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[180px] pointer-events-none"></div>
                <div className="container mx-auto max-w-5xl relative z-10">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="mb-16 text-center lg:text-left"
                    >
                        <motion.span variants={fadeInUp} className="text-primary font-bold tracking-widest uppercase text-sm mb-3 block">Perfiles</motion.span>
                        <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black font-serif tracking-tight mb-6">Soluciones a medida</motion.h2>
                        <motion.p variants={fadeInUp} className="text-xl text-slate-300 max-w-[720px] leading-relaxed font-light">
                            Especialización para cada actor de la cadena de suministro con tecnología de vanguardia.
                        </motion.p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-10">
                        <motion.div
                            variants={fadeInUp}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="card-glow glass-card p-12 rounded-[3rem] flex flex-col justify-between group h-full transition-all duration-300"
                        >
                            <div className="relative z-10">
                                <div className="flex items-center gap-6 mb-10">
                                    <div className="bg-gradient-to-br from-primary to-orange-600 p-5 rounded-3xl w-fit shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform duration-500">
                                        <span className="material-symbols-outlined text-white text-4xl">local_gas_station</span>
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-serif font-black text-white leading-tight">Estaciones de Servicio</h3>
                                </div>

                                <p className="text-slate-200/90 mb-10 leading-relaxed text-lg font-light">
                                    Optimice sus compras y gestione su inventario con eficiencia real. Acceda a mejores precios mediante compras agregadas y análisis predictivo.
                                </p>
                                <ul className="space-y-6 mb-12">
                                    {["Gestión de inventario inteligente", "Reducción de costos operativos"].map((item, i) => (
                                        <li key={i} className="flex items-center gap-4 text-white/90 font-medium group/li">
                                            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center group-hover/li:bg-primary/40 transition-colors">
                                                <span className="material-symbols-outlined text-primary text-lg font-bold">check</span>
                                            </div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <Button to="/estaciones-de-servicio" variant="primary" size="lg" className="w-full flex items-center justify-center gap-3 py-3 rounded-2xl relative z-10 shadow-lg shadow-primary/20 hover:shadow-primary/40">
                                Más información <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </motion.div>

                        <motion.div
                            variants={fadeInUp}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="card-glow glass-card-dark p-12 rounded-[3rem] flex flex-col justify-between group h-full transition-all duration-300"
                        >
                            <div className="relative z-10">
                                <div className="flex items-center gap-6 mb-10">
                                    <div className="bg-white/5 border border-white/10 p-5 rounded-3xl w-fit shadow-xl group-hover:scale-110 transition-transform duration-500 group-hover:bg-white/10">
                                        <span className="material-symbols-outlined text-white text-4xl">local_shipping</span>
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-serif font-black text-white leading-tight">Proveedores</h3>
                                </div>

                                <p className="text-slate-200/90 mb-10 leading-relaxed text-lg font-light">
                                    Acceda a una demanda predecible y optimice sus procesos de venta conectando directamente con cientos de estaciones de forma centralizada.
                                </p>
                                <ul className="space-y-6 mb-12">
                                    {["Panel de demanda real", "Ciclos de cobro garantizados"].map((item, i) => (
                                        <li key={i} className="flex items-center gap-4 text-white/90 font-medium group/li">
                                            <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center group-hover/li:bg-blue-500/40 transition-colors">
                                                <span className="material-symbols-outlined text-blue-400 text-lg font-bold">check</span>
                                            </div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <Button to="/proveedores" variant="primary" size="lg" className="w-full flex items-center justify-center gap-3 py-3 rounded-2xl relative z-10 shadow-lg shadow-primary/20 hover:shadow-primary/40">
                                Más información <TrendingUp className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 6. Blog teaser (Refined grid) */}
            <section className="py-32 bg-white px-6">
                <div className="container mx-auto max-w-7xl">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                    >
                        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
                            <div className="text-left max-w-2xl">
                                <h2 className="text-4xl md:text-6xl font-serif font-black text-navy-dark mb-8">Noticias del Sector</h2>
                                <p className="text-xl text-gray-400 font-light leading-relaxed">
                                    Evolución del proyecto y comunicaciones clave de preapertura.
                                </p>
                            </div>
                            <Button to="/blog" variant="ghost" className="text-primary font-black flex items-center gap-3">
                                Ir al Blog <ArrowRight className="w-6 h-6" />
                            </Button>
                        </div>

                        <div className="grid md:grid-cols-3 gap-12">
                            {[...blogPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 3).map((post) => (
                                <motion.article
                                    key={post.slug}
                                    variants={fadeInUp}
                                    className="group cursor-pointer"
                                    onClick={() => window.location.href = `/blog/${post.slug}`}
                                >
                                    <div className="h-72 bg-navy-dark/5 rounded-[2.5rem] mb-10 overflow-hidden relative">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-navy-dark/20 group-hover:bg-navy-dark/10 transition-colors duration-500" />
                                    </div>
                                    <div className="px-4">
                                        <div className="flex justify-between items-center mb-6">
                                            <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{post.category}</span>
                                            <span className="text-xs text-gray-300 font-bold">{new Date(post.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                                        </div>
                                        <h3 className="text-3xl font-serif font-bold text-navy-dark mb-4 group-hover:text-primary transition-colors leading-tight">
                                            {post.title}
                                        </h3>
                                        <p className="text-gray-400 text-lg leading-relaxed line-clamp-2 font-light mb-8">
                                            {post.excerpt}
                                        </p>
                                        <div className="inline-flex items-center text-navy-dark font-black hover:gap-3 transition-all">
                                            Leer noticia <ArrowRight className="ml-2 w-5 h-5 text-primary" />
                                        </div>
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 7. Oportunidad (Proveedor detail) */}
            <section className="peach-mesh py-32 px-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-300/10 rounded-full blur-[150px] pointer-events-none"></div>
                <div className="container mx-auto max-w-7xl relative z-10">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                            className="space-y-10"
                        >
                            <motion.div variants={fadeInUp}>
                                <span className="inline-block bg-white/50 backdrop-blur-sm px-4 py-1.5 rounded-full text-navy-dark font-black text-[10px] uppercase tracking-[0.2em] mb-6">Para el sector B2B</span>
                                <h2 className="text-navy-dark text-4xl md:text-6xl font-serif font-extrabold leading-tight">La oportunidad para el proveedor</h2>
                            </motion.div>
                            <motion.p variants={fadeInUp} className="text-navy-dark/70 text-2xl leading-relaxed font-light">
                                Transformamos el ecosistema comercial. Conecte su inventario directamente con la demanda y reduzca sus costos de adquisición.
                            </motion.p>
                            <div className="flex flex-col gap-8 pt-4">
                                {[
                                    { title: "Demanda Agregada", icon: "analytics", desc: "Visualice volúmenes consolidados de múltiples estaciones antes del pedido." },
                                    { title: "Acceso Directo", icon: "hub", desc: "Conexión instantánea con tomadores de decisiones, eliminando fricciones." }
                                ].map((item, i) => (
                                    <motion.div key={i} variants={fadeInUp} className="group flex gap-6 p-8 rounded-3xl bg-white/30 border border-white/20 transition-all hover:bg-white/50 hover:shadow-xl">
                                        <div className="flex-shrink-0 bg-navy-dark text-white p-4 rounded-2xl shadow-lg">
                                            <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                                        </div>
                                        <div>
                                            <h4 className="text-navy-dark font-black text-2xl mb-2">{item.title}</h4>
                                            <p className="text-navy-dark/60 leading-relaxed text-lg font-light">{item.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="w-full aspect-square bg-white rounded-[3.5rem] shadow-[0_40px_100px_rgba(31,46,74,0.15)] overflow-hidden p-12 flex flex-col justify-between border-4 border-white">
                                <div className="w-full h-64 bg-navy-dark/5 rounded-[2.5rem] shadow-inner flex items-center justify-center">
                                    <ShoppingBag className="w-24 h-24 text-navy-dark/10" />
                                </div>
                                <div className="space-y-8">
                                    <p className="text-navy-dark text-2xl font-serif font-black italic leading-relaxed">
                                        "La previsibilidad de la demanda en Shopeess nos permitió optimizar nuestra logística, reduciendo costos significativamente."
                                    </p>
                                    <div className="flex items-center gap-6">
                                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                                            <Users className="text-primary w-8 h-8" />
                                        </div>
                                        <div>
                                            <p className="text-xl font-black text-navy-dark">Gerente Comercial</p>
                                            <p className="text-sm font-bold text-primary uppercase tracking-widest">Distribuidor Líder</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 8. Una red en crecimiento (Metrics) */}
            <section className="bg-[#F7F8FA] py-32 px-6 relative overflow-hidden">
                <div className="absolute top-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute bottom-10 -right-20 w-96 h-96 bg-navy-custom/5 rounded-full blur-3xl opacity-50"></div>

                <div className="container mx-auto max-w-5xl text-center relative z-10">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                    >
                        <motion.h2 variants={fadeInUp} className="text-navy-dark text-4xl md:text-6xl font-serif font-black tracking-tight mb-8">Una red en crecimiento</motion.h2>
                        <motion.p variants={fadeInUp} className="text-gray-500 text-xl mb-20 max-w-[700px] mx-auto font-light">
                            La expansión no depende de captación aislada: se apoya en validación territorial y tutelaje sectorial.
                        </motion.p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
                            {[
                                { label: "PDV activos", val: "+40", trend: "+12% mensual", color: "text-navy-dark" },
                                { label: "En proceso", val: "73", trend: "Crecimiento", color: "text-primary" },
                                { label: "Objetivo medio plazo", val: "115", trend: "Expansión", color: "text-navy-dark" }
                            ].map((stat, i) => (
                                <motion.div key={i} variants={fadeInUp} className="bg-white border border-slate-100 p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/40 hover:-translate-y-2 transition-transform">
                                    <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-4 font-sans">{stat.label}</p>
                                    <p className={cn("text-6xl font-black mb-6", stat.color)}>{stat.val}</p>
                                    <div className="inline-flex items-center gap-2 bg-green-50 text-green-600 px-4 py-1.5 rounded-full text-sm font-bold font-sans">
                                        <TrendingUp className="w-4 h-4" /> {stat.trend}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="pt-24 border-t border-slate-200/60 mt-16">
                            <motion.h3 variants={fadeInUp} className="text-navy-dark text-xl md:text-2xl font-serif font-black uppercase tracking-[0.2em] mb-16">
                                Con el respaldo de
                            </motion.h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto items-center">
                                {[
                                    { logo: "/APES_logo_round_ok.png", name: "APES", alt: "APES Logo", link: "https://www.apeslleida.cat/" },
                                    { logo: "/descarga.png", name: "Partner 2", alt: "Partner 2 Logo", link: "https://ceees.com/" },
                                    { logo: "/Galleta-agrucaes-Cordoba.jpg", name: "Agrucaes", alt: "Agrucaes Logo", link: null }
                                ].map((partner, i) => (
                                    <motion.div
                                        key={i}
                                        variants={fadeInUp}
                                        className="group"
                                    >
                                        <div className="bg-white/80 backdrop-blur-sm p-12 rounded-[2.5rem] flex items-center justify-center aspect-square md:aspect-auto md:h-48 border border-slate-100 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500">
                                            {partner.link ? (
                                                <a href={partner.link} target="_blank" rel="noopener noreferrer" className="block w-full h-full flex items-center justify-center">
                                                    <img
                                                        src={partner.logo}
                                                        alt={partner.alt}
                                                        className="h-full w-3/4 object-contain transition-all duration-500 group-hover:scale-110"
                                                    />
                                                </a>
                                            ) : (
                                                <img
                                                    src={partner.logo}
                                                    alt={partner.alt}
                                                    className="h-full w-3/4 object-contain transition-all duration-500 group-hover:scale-110"
                                                />
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>






        </div >
    );
};

export default Home;
