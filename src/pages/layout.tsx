import { Header } from '@/components/Header';
import { Modal } from '@/shared/components/Modal';
import { Toast } from '@/shared/components/Toast';
import { Outlet } from 'react-router';

const Layout = () => {
    return (
        <>
            <Header />
            <main className="flex min-w-full flex-col items-center bg-white dark:bg-black">
                <Toast />
                <Outlet />
            </main>
            <Modal />
        </>
    );
};

export default Layout;
