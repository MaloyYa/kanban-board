import { Header } from '@/components/Header';
import { Modal } from '@/shared/components/Modal';
import { Outlet } from 'react-router';

const Layout = () => {
    return (
        <>
            <Header />
            <main className="min-w-full bg-white dark:bg-black">
                <Outlet />
            </main>
            <Modal />
        </>
    );
};

export default Layout;
