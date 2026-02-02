import Button from '../components/Button';

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <h1 className="text-6xl font-serif font-bold text-navy mb-4">404</h1>
            <p className="text-xl text-muted mb-8">Página no encontrada</p>
            <div className="flex gap-4">
                <Button to="/" variant="primary">Volver al inicio</Button>
            </div>
        </div>
    );
};

export default NotFound;
