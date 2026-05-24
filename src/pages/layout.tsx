import { Header } from "@/components/Header";
import { Outlet } from "react-router";

const Layout = () => {
  return (
    <>
      <Header />
      <main className="min-w-full bg-white dark:bg-black">
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
