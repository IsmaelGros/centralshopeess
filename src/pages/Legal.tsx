import { useLocation } from 'react-router-dom';

const Legal = () => {
    const { pathname } = useLocation();
    const title = pathname === '/privacy' ? 'Política de Privacidad'
        : pathname === '/cookies' ? 'Política de Cookies'
            : 'Aviso Legal';

    return (
        <div className="container mx-auto px-4 pt-44 pb-20 max-w-3xl">
            <h1 className="text-3xl font-serif font-bold text-navy mb-8">{title}</h1>
            <div className="prose prose-lg text-muted">
                <p>Esta es una página legal (Placeholder).</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            </div>
        </div>
    );
};

export default Legal;
