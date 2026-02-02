import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { useDemoModal } from '../context/DemoModalContext';

const Privacy = () => {
    const { openDemoModal } = useDemoModal();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            {/* SEO Meta Tags */}
            <title>Política de Privacidad | Shopeess</title>
            <meta name="description" content="Política de privacidad de Shopeess. Conoce cómo protegemos y manejamos tus datos personales." />
            <meta property="og:title" content="Política de Privacidad | Shopeess" />
            <meta property="og:description" content="Conoce nuestra política de privacidad y cómo protegemos tus datos." />
            <meta property="og:type" content="website" />

            <div className="min-h-screen bg-background">
                {/* Hero Section */}
                <section className="relative pt-44 pb-20 lg:pt-44 lg:pb-32 bg-navy text-white overflow-hidden">
                    <div className="absolute -top-12 -right-12 size-96 bg-accent/20 rounded-full blur-[120px]"></div>

                    <div className="container mx-auto px-6 lg:px-40 relative z-10">
                        <div className="max-w-4xl mx-auto text-center">
                            <div className="size-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-accent border border-white/10 mx-auto mb-8">
                                <span className="material-symbols-outlined text-4xl">privacy_tip</span>
                            </div>

                            <h1 className="text-4xl lg:text-6xl font-serif font-bold leading-tight mb-6">
                                Política de Privacidad
                            </h1>

                            <p className="text-white/70 text-xl font-light leading-relaxed">
                                En Shopeess, tu privacidad es nuestra prioridad. Conoce cómo protegemos y manejamos tus datos.
                            </p>

                            <p className="text-white/50 text-sm mt-6">
                                Última actualización: 1 de febrero de 2026
                            </p>
                        </div>
                    </div>
                </section>

                {/* Content Section */}
                <section className="container mx-auto px-6 lg:px-40 py-16 lg:py-24">
                    <div className="max-w-4xl mx-auto">
                        <div className="prose prose-lg max-w-none space-y-12">

                            {/* Introduction */}
                            <div>
                                <p className="text-navy/70 text-lg leading-relaxed">
                                    Shopeess ("nosotros", "nuestro" o "la plataforma") se compromete a proteger la privacidad
                                    de todos los usuarios de nuestra plataforma B2B. Esta Política de Privacidad describe cómo
                                    recopilamos, usamos, compartimos y protegemos su información personal.
                                </p>
                            </div>

                            {/* Section 1 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    1. Información que Recopilamos
                                </h2>

                                <h3 className="text-2xl font-serif font-bold text-navy mt-8 mb-4">
                                    1.1 Información que usted proporciona
                                </h3>
                                <ul className="space-y-3 text-navy/70 ml-6">
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Datos de registro:</strong> nombre, correo electrónico, teléfono, nombre de la empresa, dirección comercial</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Información de perfil:</strong> logo de empresa, categoría de negocio, preferencias de compra</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Datos de transacciones:</strong> historial de pedidos, métodos de pago, facturas</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Comunicaciones:</strong> mensajes con soporte, comentarios, evaluaciones</span>
                                    </li>
                                </ul>

                                <h3 className="text-2xl font-serif font-bold text-navy mt-8 mb-4">
                                    1.2 Información recopilada automáticamente
                                </h3>
                                <ul className="space-y-3 text-navy/70 ml-6">
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Datos técnicos:</strong> dirección IP, tipo de navegador, sistema operativo, identificadores de dispositivo</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Datos de uso:</strong> páginas visitadas, tiempo en la plataforma, clics, búsquedas realizadas</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Cookies:</strong> consulte nuestra <Link to="/cookies" className="text-accent hover:underline">Política de Cookies</Link></span>
                                    </li>
                                </ul>
                            </div>

                            {/* Section 2 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    2. Cómo Usamos su Información
                                </h2>
                                <ul className="space-y-3 text-navy/70 ml-6">
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Procesar transacciones:</strong> gestionar pedidos, pagos y entregas</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Mejorar servicios:</strong> personalizar su experiencia, optimizar funcionalidades</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Comunicación:</strong> enviar notificaciones, actualizaciones, promociones (con su consentimiento)</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Seguridad:</strong> detectar fraudes, prevenir usos indebidos, cumplir obligaciones legales</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Análisis:</strong> generar estadísticas agregadas para mejorar nuestros servicios</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Section 3 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    3. Compartir Información
                                </h2>
                                <p className="text-navy/70 leading-relaxed mb-4">
                                    No vendemos su información personal. Compartimos datos solo en los siguientes casos:
                                </p>
                                <ul className="space-y-3 text-navy/70 ml-6">
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Proveedores:</strong> para completar pedidos y transacciones</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Proveedores de servicios:</strong> procesadores de pago, servicios de hosting, análisis</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Cumplimiento legal:</strong> cuando sea requerido por ley o para proteger derechos</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Con su consentimiento:</strong> en cualquier otra situación con su autorización expresa</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Section 4 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    4. Seguridad de Datos
                                </h2>
                                <p className="text-navy/70 leading-relaxed">
                                    Implementamos medidas técnicas y organizativas para proteger su información, incluyendo:
                                    encriptación SSL/TLS, acceso restringido basado en roles, auditorías de seguridad regulares,
                                    y cumplimiento con estándares de la industria. Sin embargo, ningún método de transmisión por
                                    internet es 100% seguro.
                                </p>
                            </div>

                            {/* Section 5 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    5. Sus Derechos
                                </h2>
                                <p className="text-navy/70 leading-relaxed mb-4">
                                    Usted tiene derecho a:
                                </p>
                                <ul className="space-y-3 text-navy/70 ml-6">
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Acceder</strong> a su información personal</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Rectificar</strong> datos incorrectos o incompletos</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Eliminar</strong> su información (sujeto a obligaciones legales)</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Oponerse</strong> al procesamiento de sus datos</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Portabilidad</strong> de datos en formatos estructurados</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Revocar consentimiento</strong> en cualquier momento</span>
                                    </li>
                                </ul>
                                <p className="text-navy/70 leading-relaxed mt-4">
                                    Para ejercer estos derechos, contáctenos en: <a href="mailto:privacy@shopeess.com" className="text-accent hover:underline">privacy@shopeess.com</a>
                                </p>
                            </div>

                            {/* Section 6 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    6. Retención de Datos
                                </h2>
                                <p className="text-navy/70 leading-relaxed">
                                    Conservamos su información personal solo durante el tiempo necesario para cumplir los
                                    propósitos descritos en esta política, o según lo requiera la ley. Los datos de transacciones
                                    se retienen según las obligaciones fiscales y contables aplicables.
                                </p>
                            </div>

                            {/* Section 7 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    7. Cambios a esta Política
                                </h2>
                                <p className="text-navy/70 leading-relaxed">
                                    Nos reservamos el derecho de actualizar esta Política de Privacidad periódicamente.
                                    Le notificaremos sobre cambios significativos a través de la plataforma o por correo electrónico.
                                    La fecha de "última actualización" al inicio de este documento indica cuándo se modificó por última vez.
                                </p>
                            </div>

                            {/* Section 8 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    8. Contacto
                                </h2>
                                <p className="text-navy/70 leading-relaxed">
                                    Si tiene preguntas sobre esta Política de Privacidad o sobre el tratamiento de sus datos personales,
                                    puede contactarnos:
                                </p>
                                <div className="mt-4 p-6 rounded-2xl bg-surface-peach/30 border border-surface-peach">
                                    <p className="text-navy/70">
                                        <strong className="text-navy block mb-2">Shopeess</strong>
                                        Email: <a href="mailto:info@shopeess.com" className="text-accent hover:underline">info@shopeess.com</a><br />
                                        Privacidad: <a href="mailto:privacy@shopeess.com" className="text-accent hover:underline">privacy@shopeess.com</a>
                                    </p>
                                </div>
                            </div>

                        </div>

                        {/* CTAs */}
                        <div className="mt-16 flex flex-col sm:flex-row gap-4 justify-center items-center border-t border-navy/10 pt-12">
                            <Link to="/">
                                <Button variant="primary" size="lg">
                                    Volver al inicio
                                </Button>
                            </Link>
                            <Button onClick={openDemoModal} variant="outline" size="lg">
                                Solicitar demo
                            </Button>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default Privacy;
