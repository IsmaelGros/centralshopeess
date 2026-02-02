import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Button from '../components/Button';
import { cn } from '../utils/cn';
import { useDemoModal } from '../context/DemoModalContext';
import logo from '../assets/logo-shopeess.png';

const Header = () => {
    const { openDemoModal } = useDemoModal();
    const [isScrolled, setIsScrolled] = useState(false);
    // ... rest of state
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Inicio', path: '/' },
        { name: 'Cómo funciona', path: '/#como-funciona' },
        { name: 'Estaciones', path: '/estaciones-de-servicio' },
        { name: 'Proveedores', path: '/proveedores' },
        { name: 'Blog', path: '/blog' },
    ];

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b",
                (isScrolled || mobileMenuOpen)
                    ? "bg-white/80 backdrop-blur-xl border-navy/5 py-2 shadow-lg"
                    : (isHomePage ? "bg-navy/10 backdrop-blur-sm border-white/5 py-4" : "bg-white/95 backdrop-blur-md border-navy/10 py-4")
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-20">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group transition-transform hover:scale-105 active:scale-95">
                    <img
                        src={logo}
                        alt="Shopeess Logo"
                        className={cn(
                            "transition-all duration-500",
                            (isScrolled || !isHomePage || mobileMenuOpen) ? "h-10" : "h-12"
                        )}
                    />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={cn(
                                "text-sm font-bold transition-all relative group",
                                (isScrolled || !isHomePage || mobileMenuOpen) ? "text-navy-dark/80 hover:text-primary" : "text-white/90 hover:text-white"
                            )}
                        >
                            {link.name}
                            <span className={cn(
                                "absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full",
                                (isScrolled || !isHomePage || mobileMenuOpen) ? "bg-primary" : "bg-white"
                            )} />
                        </Link>
                    ))}
                    <a
                        href="https://www.shopeess.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                            "text-sm font-semibold transition-colors flex items-center gap-1",
                            (isScrolled || !isHomePage || mobileMenuOpen) ? "text-navy-dark hover:text-primary" : "text-white/90 hover:text-white"
                        )}
                    >
                        Tienda
                    </a>
                </nav>

                {/* CTA */}
                <div className="hidden md:flex items-center gap-4">
                    <Button onClick={openDemoModal} variant="primary" size="sm">
                        Solicitar demo
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className={cn(
                        "lg:hidden",
                        (isScrolled || !isHomePage || mobileMenuOpen) ? "text-navy-dark" : "text-white"
                    )}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-lg border-b border-white/20 shadow-2xl p-6 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <Link key={link.name} to={link.path} className="text-lg font-bold text-navy-dark py-2" onClick={() => setMobileMenuOpen(false)}>{link.name}</Link>
                    ))}
                    <a href="https://www.shopeess.com" target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-navy-dark py-2">Tienda</a>
                    <Button onClick={() => { setMobileMenuOpen(false); openDemoModal(); }} variant="primary" className="w-full">
                        Solicitar demo
                    </Button>
                </div>
            )}
        </header>
    );
};

export default Header;
