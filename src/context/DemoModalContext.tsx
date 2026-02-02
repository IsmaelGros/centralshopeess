import { createContext, useContext, useState, type ReactNode } from 'react';

type ModalView = 'selection' | 'form-pdv' | 'form-provider' | 'success';

interface DemoModalContextType {
    isOpen: boolean;
    view: ModalView;
    openDemoModal: () => void;
    closeDemoModal: () => void;
    setView: (view: ModalView) => void;
}

const DemoModalContext = createContext<DemoModalContextType | undefined>(undefined);

export const DemoModalProvider = ({ children }: { children: ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [view, setView] = useState<ModalView>('selection');

    const openDemoModal = () => {
        setIsOpen(true);
        setView('selection');
    };

    const closeDemoModal = () => {
        setIsOpen(false);
    };

    return (
        <DemoModalContext.Provider value={{ isOpen, view, openDemoModal, closeDemoModal, setView }}>
            {children}
        </DemoModalContext.Provider>
    );
};

export const useDemoModal = () => {
    const context = useContext(DemoModalContext);
    if (context === undefined) {
        throw new Error('useDemoModal must be used within a DemoModalProvider');
    }
    return context;
};
