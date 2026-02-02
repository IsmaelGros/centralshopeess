
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';
import {
    MapPin,
    ShoppingCart,
    Database,
    FileCheck,
    Truck
} from 'lucide-react';

const steps = [
    {
        id: 1,
        title: "Acceso y catálogo filtrado por zona",
        subtitle: "Usuario validado",
        description: "La estación entra en \"su catálogo\" (proveedores que realmente sirven en su zona)",
        icon: MapPin,
        color: "bg-primary"
    },
    {
        id: 2,
        title: "Navegación y carrito multiproveedor",
        subtitle: "Catálogo unificado",
        description: "Precios claros y sin sorpresas",
        highlight: "**Stock visible y disponibilidad",
        icon: ShoppingCart,
        color: "bg-blue-500"
    },
    {
        id: 3,
        title: "Integración inteligente de catálogos",
        subtitle: "Normalización de formatos",
        description: "Estandarización en modelo de datos\nCategorización y preparación para importación",
        icon: Database,
        color: "bg-orange-500"
    },
    {
        id: 4,
        title: "Confirmación y división automática del pedido",
        subtitle: "Separación por proveedor",
        description: "Revisión de cantidades y precios\nConfirmación antes de ejecutar",
        icon: FileCheck,
        color: "bg-indigo-500"
    },
    {
        id: 5,
        title: "Pagos y entrega + acompañamiento",
        subtitle: "Cada proveedor gestiona pago y logística directamente",
        description: "Histórico completo, trazabilidad y pedidos repetibles",
        icon: Truck,
        color: "bg-emerald-500"
    }
];

const BuyingFlow = () => {
    return (
        <section id="como-funciona" className="py-24 bg-white relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20 max-w-3xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif font-black text-navy-dark mb-6"
                    >
                        Un flujo de compra profesional, <br />
                        <span className="text-primary">de extremo a extremo</span>
                    </motion.h2>
                </div>

                <div className="relative max-w-5xl mx-auto">
                    {/* Central Line */}
                    <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-indigo-500/20 to-emerald-500/20 md:-translate-x-1/2"></div>

                    <div className="space-y-12 md:space-y-0">
                        {steps.map((step, index) => {
                            // Index 0 (Id 1): Odd side (Left)
                            // Index 1 (Id 2): Even side (Right)
                            // Actually, let's just use index.
                            // Left side: index % 2 === 0
                            // Right side: index % 2 !== 0

                            return (
                                <motion.div
                                    key={step.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className={cn(
                                        "relative flex flex-col md:flex-row items-start md:items-center gap-6",
                                        index % 2 !== 0 ? "md:flex-row-reverse" : ""
                                    )}
                                >
                                    {/* Content Side */}
                                    <div className={cn(
                                        "flex-1 w-full pl-16 md:pl-0",
                                        index % 2 !== 0 ? "md:pl-12 text-left" : "md:pr-12 md:text-right"
                                    )}>
                                        <div className={cn(
                                            "bg-white p-6 rounded-3xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow duration-300 relative group",
                                            "after:absolute after:w-4 after:h-4 after:bg-white after:rotate-45 after:top-8 hidden md:block",
                                            index % 2 !== 0 ? "after:-left-2 after:border-l after:border-b after:border-slate-100" : "after:-right-2 after:border-r after:border-t after:border-slate-100"
                                        )}>
                                            <h3 className="text-xl md:text-2xl font-serif font-bold text-navy-dark mb-2">
                                                {step.title}
                                            </h3>
                                            <p className="text-primary font-bold text-sm uppercase tracking-wider mb-3">
                                                {step.subtitle}
                                            </p>
                                            <p className="text-slate-500 font-light leading-relaxed">
                                                {step.description}
                                            </p>
                                            {step.highlight && (
                                                <p className="mt-3 text-red-500 font-medium text-sm">
                                                    {step.highlight}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Number/Icon Marker */}
                                    <div className="absolute left-0 md:relative md:left-auto flex-shrink-0 z-10">
                                        <div className={cn(
                                            "w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center text-white font-black text-lg md:text-xl shadow-lg ring-4 ring-white",
                                            step.color
                                        )}>
                                            {step.id}
                                        </div>
                                    </div>

                                    {/* Empty Side for layout balance */}
                                    <div className="flex-1 hidden md:block"></div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-block bg-navy-dark/95 backdrop-blur-md text-white px-8 py-6 rounded-2xl shadow-2xl max-w-2xl mx-auto"
                    >
                        <div className="flex items-center justify-center gap-4 mb-2">
                            <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                                <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                            </div>
                            <span className="font-bold text-lg">No es solo un pedido digital.</span>
                        </div>
                        <p className="text-white/80 font-light text-xl">
                            Es un flujo profesional de compra, ordenado de principio a fin.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default BuyingFlow;
