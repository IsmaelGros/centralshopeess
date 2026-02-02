import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { useDemoModal } from '../context/DemoModalContext';

const Cookies = () => {
    const { openDemoModal } = useDemoModal();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            {/* SEO Meta Tags */}
            <title>Política de Cookies | Shopeess</title>
            <meta name="description" content="Política de cookies de Shopeess. Conoce cómo utilizamos las cookies y cómo puedes controlarlas." />
            <meta property="og:title" content="Política de Cookies | Shopeess" />
            <meta property="og:description" content="Conoce nuestra política de cookies y cómo las utilizamos." />
            <meta property="og:type" content="website" />

            <div className="min-h-screen bg-background">
                {/* Hero Section */}
                <section className="relative pt-44 pb-20 lg:pt-44 lg:pb-32 bg-navy text-white overflow-hidden">
                    <div className="absolute -top-12 -right-12 size-96 bg-accent/20 rounded-full blur-[120px]"></div>

                    <div className="container mx-auto px-6 lg:px-40 relative z-10">
                        <div className="max-w-4xl mx-auto text-center">
                            <div className="size-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-accent border border-white/10 mx-auto mb-8">
                                <span className="material-symbols-outlined text-4xl">cookie</span>
                            </div>

                            <h1 className="text-4xl lg:text-6xl font-serif font-bold leading-tight mb-6">
                                Política de Cookies
                            </h1>

                            <p className="text-white/70 text-xl font-light leading-relaxed">
                                Información sobre cómo Shopeess utiliza cookies y tecnologías similares.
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
                                    Esta Política de Cookies explica qué son las cookies, cómo las utilizamos en la plataforma
                                    Shopeess, qué tipos de cookies empleamos, y cómo puede controlar sus preferencias.
                                </p>
                            </div>

                            {/* Section 1 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    1. ¿Qué son las Cookies?
                                </h2>
                                <p className="text-navy/70 leading-relaxed">
                                    Las cookies son pequeños archivos de texto que se almacenan en su dispositivo (ordenador, tableta
                                    o móvil) cuando visita un sitio web. Permiten que el sitio web reconozca su dispositivo y recuerde
                                    información sobre su visita, como sus preferencias de idioma y otras configuraciones.
                                </p>
                                <p className="text-navy/70 leading-relaxed mt-4">
                                    Las cookies pueden ser "de sesión" (se eliminan cuando cierra el navegador) o "persistentes"
                                    (permanecen en su dispositivo hasta que expiran o las elimina manualmente).
                                </p>
                            </div>

                            {/* Section 2 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    2. Cómo Usamos las Cookies
                                </h2>
                                <p className="text-navy/70 leading-relaxed mb-4">
                                    Utilizamos cookies para:
                                </p>
                                <ul className="space-y-3 text-navy/70 ml-6">
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Mantener su sesión activa:</strong> recordar que ha iniciado sesión mientras navega por la plataforma</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Recordar preferencias:</strong> idioma, configuración de visualización, filtros aplicados</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Analizar el uso:</strong> entender cómo los usuarios interactúan con la plataforma para mejorarla</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Seguridad:</strong> detectar y prevenir actividades fraudulentas o maliciosas</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Personalización:</strong> mostrar contenido y ofertas relevantes según sus intereses</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Section 3 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    3. Tipos de Cookies que Utilizamos
                                </h2>

                                <div className="space-y-8">
                                    <div className="p-6 rounded-2xl bg-white border border-navy/10">
                                        <h3 className="text-xl font-bold text-navy mb-3">
                                            3.1 Cookies Estrictamente Necesarias
                                        </h3>
                                        <p className="text-navy/70 leading-relaxed mb-3">
                                            Estas cookies son esenciales para el funcionamiento de la plataforma y no se pueden desactivar.
                                        </p>
                                        <ul className="space-y-2 text-navy/70 ml-6 text-sm">
                                            <li className="flex gap-2">
                                                <span className="text-accent">•</span>
                                                <span>Autenticación de usuario</span>
                                            </li>
                                            <li className="flex gap-2">
                                                <span className="text-accent">•</span>
                                                <span>Seguridad y prevención de fraude</span>
                                            </li>
                                            <li className="flex gap-2">
                                                <span className="text-accent">•</span>
                                                <span>Carrito de compras</span>
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="p-6 rounded-2xl bg-white border border-navy/10">
                                        <h3 className="text-xl font-bold text-navy mb-3">
                                            3.2 Cookies de Rendimiento
                                        </h3>
                                        <p className="text-navy/70 leading-relaxed mb-3">
                                            Nos ayudan a entender cómo los visitantes interactúan con la plataforma, recopilando información
                                            de forma anónima.
                                        </p>
                                        <ul className="space-y-2 text-navy/70 ml-6 text-sm">
                                            <li className="flex gap-2">
                                                <span className="text-accent">•</span>
                                                <span>Google Analytics (análisis de tráfico)</span>
                                            </li>
                                            <li className="flex gap-2">
                                                <span className="text-accent">•</span>
                                                <span>Métricas de rendimiento de páginas</span>
                                            </li>
                                            <li className="flex gap-2">
                                                <span className="text-accent">•</span>
                                                <span>Identificación de errores técnicos</span>
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="p-6 rounded-2xl bg-white border border-navy/10">
                                        <h3 className="text-xl font-bold text-navy mb-3">
                                            3.3 Cookies de Funcionalidad
                                        </h3>
                                        <p className="text-navy/70 leading-relaxed mb-3">
                                            Permiten que la plataforma recuerde las elecciones que hace para proporcionar una experiencia
                                            más personalizada.
                                        </p>
                                        <ul className="space-y-2 text-navy/70 ml-6 text-sm">
                                            <li className="flex gap-2">
                                                <span className="text-accent">•</span>
                                                <span>Preferencias de idioma</span>
                                            </li>
                                            <li className="flex gap-2">
                                                <span className="text-accent">•</span>
                                                <span>Configuración de vista (lista/cuadrícula)</span>
                                            </li>
                                            <li className="flex gap-2">
                                                <span className="text-accent">•</span>
                                                <span>Filtros guardados</span>
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="p-6 rounded-2xl bg-white border border-navy/10">
                                        <h3 className="text-xl font-bold text-navy mb-3">
                                            3.4 Cookies de Marketing (Opcionales)
                                        </h3>
                                        <p className="text-navy/70 leading-relaxed mb-3">
                                            Se utilizan para mostrar anuncios relevantes y medir la efectividad de campañas publicitarias.
                                        </p>
                                        <ul className="space-y-2 text-navy/70 ml-6 text-sm">
                                            <li className="flex gap-2">
                                                <span className="text-accent">•</span>
                                                <span>Seguimiento de conversiones</span>
                                            </li>
                                            <li className="flex gap-2">
                                                <span className="text-accent">•</span>
                                                <span>Retargeting publicitario</span>
                                            </li>
                                            <li className="flex gap-2">
                                                <span className="text-accent">•</span>
                                                <span>Análisis de campañas</span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Section 4 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    4. Cookies de Terceros
                                </h2>
                                <p className="text-navy/70 leading-relaxed mb-4">
                                    Algunos de nuestros proveedores de servicios también utilizan cookies en nuestra plataforma:
                                </p>
                                <ul className="space-y-3 text-navy/70 ml-6">
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Google Analytics:</strong> para análisis de uso y comportamiento</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Procesadores de pago:</strong> para transacciones seguras</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-accent">•</span>
                                        <span><strong className="text-navy">Servicios de soporte:</strong> para chat en vivo y asistencia</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Section 5 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    5. Cómo Controlar las Cookies
                                </h2>
                                <p className="text-navy/70 leading-relaxed mb-4">
                                    Tiene varias opciones para gestionar las cookies:
                                </p>

                                <h3 className="text-2xl font-serif font-bold text-navy mt-8 mb-4">
                                    Configuración del navegador
                                </h3>
                                <p className="text-navy/70 leading-relaxed mb-3">
                                    La mayoría de los navegadores web permiten controlar las cookies a través de la configuración.
                                    Puede configurar su navegador para:
                                </p>
                                <ul className="space-y-2 text-navy/70 ml-6">
                                    <li className="flex gap-2">
                                        <span className="text-accent">•</span>
                                        <span>Aceptar todas las cookies</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-accent">•</span>
                                        <span>Notificarle cuando se establezca una cookie</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-accent">•</span>
                                        <span>Rechazar todas las cookies</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-accent">•</span>
                                        <span>Eliminar cookies existentes</span>
                                    </li>
                                </ul>

                                <div className="mt-6 p-6 rounded-2xl bg-amber-50 border border-amber-200">
                                    <p className="text-amber-900 text-sm">
                                        <strong>⚠️ Nota importante:</strong> Si desactiva las cookies necesarias, algunas funcionalidades
                                        de la plataforma podrían no funcionar correctamente, como el inicio de sesión o el carrito de compras.
                                    </p>
                                </div>

                                <h3 className="text-2xl font-serif font-bold text-navy mt-8 mb-4">
                                    Enlaces útiles para gestión de cookies:
                                </h3>
                                <ul className="space-y-2 text-navy/70 ml-6">
                                    <li className="flex gap-2">
                                        <span className="text-accent">•</span>
                                        <span><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Google Chrome</a></span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-accent">•</span>
                                        <span><a href="https://support.mozilla.org/es/kb/cookies-informacion-que-los-sitios-web-guardan-en-" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Mozilla Firefox</a></span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-accent">•</span>
                                        <span><a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Safari</a></span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-accent">•</span>
                                        <span><a href="https://support.microsoft.com/es-es/windows/eliminar-y-administrar-cookies-168dab11-0753-043d-7c16-ede5947fc64d" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Microsoft Edge</a></span>
                                    </li>
                                </ul>
                            </div>

                            {/* Section 6 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    6. Cambios a esta Política
                                </h2>
                                <p className="text-navy/70 leading-relaxed">
                                    Podemos actualizar esta Política de Cookies ocasionalmente para reflejar cambios en las cookies
                                    que utilizamos o por razones operativas, legales o regulatorias. Le recomendamos revisar esta
                                    página periódicamente para estar informado sobre nuestro uso de cookies.
                                </p>
                            </div>

                            {/* Section 7 */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy mb-6">
                                    7. Más Información
                                </h2>
                                <p className="text-navy/70 leading-relaxed mb-4">
                                    Si tiene preguntas sobre nuestra Política de Cookies, puede contactarnos:
                                </p>
                                <div className="p-6 rounded-2xl bg-surface-peach/30 border border-surface-peach">
                                    <p className="text-navy/70">
                                        <strong className="text-navy block mb-2">Shopeess</strong>
                                        Email: <a href="mailto:info@shopeess.com" className="text-accent hover:underline">info@shopeess.com</a><br />
                                        Privacidad: <a href="mailto:privacy@shopeess.com" className="text-accent hover:underline">privacy@shopeess.com</a>
                                    </p>
                                </div>
                                <p className="text-navy/70 leading-relaxed mt-4">
                                    Para más información sobre cómo manejamos sus datos personales, consulte nuestra{' '}
                                    <Link to="/privacy" className="text-accent hover:underline">Política de Privacidad</Link>.
                                </p>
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

export default Cookies;
