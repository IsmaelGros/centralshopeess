import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useDemoModal } from '../context/DemoModalContext';
import logo from '../assets/logo-shopeess.png';

const Footer = () => {
    const { openDemoModal } = useDemoModal();
    const year = new Date().getFullYear();

    return (
        <footer className="bg-navy text-white pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Column 1: Brand */}
                    <div className="space-y-4">
                        <Link to="/" className="inline-block transition-transform hover:scale-105 active:scale-95">
                            <img src={logo} alt="Shopeess Logo" className="h-12 w-auto" />
                        </Link>
                        <p className="text-white text-lg font-sans leading-snug opacity-90 max-w-xs">
                            <span className="font-bold">Logística profesional para estaciones de servicio.</span> <span className="font-light">Simplificamos tus compras para maximizar tu rentabilidad.</span>
                        </p>
                        <div className="pt-4">
                            <a
                                href="https://www.shopeess.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl text-white font-bold transition-all border border-white/10 group"
                            >
                                <ShoppingBag className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                                Ir a la Tienda
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Links */}
                    <div>
                        <h4 className="text-white font-serif font-black text-lg mb-6 uppercase tracking-[0.2em]">Enlaces rápidos</h4>
                        <ul className="space-y-3">
                            {[
                                { name: 'Cómo funciona', path: '/#como-funciona' },
                                { name: 'Estaciones de Servicio', path: '/estaciones-de-servicio' },
                                { name: 'Proveedores', path: '/proveedores' },
                                { name: 'Blog', path: '/blog' },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-white/70 hover:text-accent transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <button onClick={openDemoModal} className="text-white/70 hover:text-accent transition-colors">
                                    Solicitar demo
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Legal */}
                    <div>
                        <h4 className="text-white font-serif font-black text-lg mb-6 uppercase tracking-[0.2em]">Legal</h4>
                        <ul className="space-y-3">
                            <li><Link to="/privacy" className="text-white/70 hover:text-accent transition-colors">Política de privacidad</Link></li>
                            <li><Link to="/cookies" className="text-white/70 hover:text-accent transition-colors">Política de cookies</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Contact */}
                    <div>
                        <h4 className="text-white font-serif font-black text-lg mb-6 uppercase tracking-[0.2em]">Contacto</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="mailto:info@shopeess.com" className="text-white/70 hover:text-accent transition-colors">
                                    info@shopeess.com
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://whatsapp.com/channel/0029Va9X"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark px-6 py-3 rounded-xl text-white font-bold transition-all shadow-lg shadow-primary/20 mt-2"
                                >
                                    Unirse al canal de comunicación
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/50">
                    <p>© {year} Shopeess. Todos los derechos reservados.</p>
                    <p>
                        Desarrollado por <a href="https://ismanoprojects.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors font-bold">ismanoprojects.com</a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
