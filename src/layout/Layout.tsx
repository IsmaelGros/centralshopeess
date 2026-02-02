import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { useHashScroll } from '../utils/useHashScroll';
import { DemoModalProvider } from '../context/DemoModalContext';
import DemoModal from '../components/DemoModal';
import CookieConsent from '../components/CookieConsent';

const Layout = () => {
    useHashScroll();

    return (
        <DemoModalProvider>
            <div className="flex flex-col min-h-screen font-sans">
                <Header />
                <main className="flex-grow pt-0">
                    <Outlet />
                </main>
                <Footer />
                <DemoModal />
                <CookieConsent />
            </div>
        </DemoModalProvider>
    );
};

export default Layout;
