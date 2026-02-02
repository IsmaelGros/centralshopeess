
const Demo = () => {
    return (
        <div className="container mx-auto px-4 pt-44 pb-20">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">Agendar una demo</h1>
                <p className="text-lg text-muted">Elige tu perfil y agenda una demostración adaptada a tu operativa.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {/* Card Estacion */}
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:border-accent/30 transition-all">
                    <h2 className="text-2xl font-serif font-bold text-navy mb-4">Estación / Punto de Venta</h2>
                    <p className="text-muted mb-6">Para gerentes que quieren simplificar compras y optimizar stock.</p>
                    <ul className="space-y-2 mb-8 text-sm text-navy/80">
                        <li>✓ Acceso a múltiples proveedores</li>
                        <li>✓ Comparativa de precios simple</li>
                        <li>✓ Trazabilidad de pedidos</li>
                    </ul>
                    <a
                        href="#" // Placeholder FORM_ESTACION_URL
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full py-3 bg-accent text-white font-medium rounded-lg text-center hover:bg-accent-hover transition-colors"
                    >
                        Solicitar demo estación
                    </a>
                </div>

                {/* Card Proveedor */}
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:border-navy/30 transition-all">
                    <h2 className="text-2xl font-serif font-bold text-navy mb-4">Proveedor</h2>
                    <p className="text-muted mb-6">Para distribuidores que buscan consolidar pedidos y pagos.</p>
                    <ul className="space-y-2 mb-8 text-sm text-navy/80">
                        <li>✓ Catálogo digital unificado</li>
                        <li>✓ Gestión de clientes centralizada</li>
                        <li>✓ Reducción de incidencias</li>
                    </ul>
                    <a
                        href="#" // Placeholder FORM_PROVEEDOR_URL
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full py-3 bg-navy text-white font-medium rounded-lg text-center hover:bg-navy/90 transition-colors"
                    >
                        Solicitar demo proveedor
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Demo;
