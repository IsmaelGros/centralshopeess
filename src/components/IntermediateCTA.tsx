import Button from './Button';
import { useDemoModal } from '../context/DemoModalContext';

const IntermediateCTA = () => {
    const { openDemoModal, setView } = useDemoModal();
    return (
        <div className="my-16 p-12 rounded-[2rem] bg-gradient-to-br from-navy to-navy/90 text-white relative overflow-hidden">
            <div className="absolute -top-12 -right-12 size-48 bg-accent/20 rounded-full blur-[60px]"></div>
            <div className="absolute -bottom-10 -left-10 size-32 bg-white/5 rounded-full blur-[40px]"></div>

            <div className="relative z-10 flex flex-col gap-8 max-w-3xl mx-auto text-center">
                <div className="size-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-accent border border-white/10 mx-auto">
                    <span className="material-symbols-outlined text-4xl">rocket_launch</span>
                </div>

                <h3 className="text-3xl lg:text-4xl font-serif font-bold leading-tight">
                    ¿Quieres ver cómo aplica a tu caso?
                </h3>

                <p className="text-white/70 text-lg leading-relaxed font-light">
                    Agenda una demo personalizada y descubre cómo Shopeess puede transformar tu operación.
                    Nuestro equipo te mostrará las funcionalidades específicas para tu tipo de negocio.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-4">
                    <Button
                        onClick={() => { openDemoModal(); setView('form-pdv'); }}
                        variant="primary"
                        size="lg"
                    >
                        Demo para Estaciones/PDV
                    </Button>
                    <Button
                        onClick={() => { openDemoModal(); setView('form-provider'); }}
                        variant="outline"
                        size="lg"
                        className="border-white/30 text-white hover:bg-white hover:text-navy"
                    >
                        Demo para Proveedores
                    </Button>
                </div>

                <div className="flex items-center gap-2 justify-center mt-2">
                    <div className="flex -space-x-2">
                        <div className="size-6 rounded-full bg-white/20 border border-navy"></div>
                        <div className="size-6 rounded-full bg-white/30 border border-navy"></div>
                        <div className="size-6 rounded-full bg-white/40 border border-navy"></div>
                    </div>
                    <span className="text-white/40 text-[10px] font-bold uppercase tracking-wider">
                        Únase a +40 empresas
                    </span>
                </div>
            </div>
        </div>
    );
};

export default IntermediateCTA;
