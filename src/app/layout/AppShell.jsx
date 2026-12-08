import { Outlet } from "react-router-dom";
import Header from "../navigation/Header.jsx";
import MobileHeader from "../navigation/MobileHeader.jsx";
import ScrollToTop from "../UI/ScrollToTop.jsx";

export default function AppShell() {
  return (
    <div className="bg-base-200 min-h-screen transition-colors duration-300">
      <ScrollToTop />

      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100000] focus:bg-base-100 focus:p-3 focus:rounded-lg">Saltar al contenido / Skip to content</a>
      <Header />
      <MobileHeader />

      <main id="main-content" tabIndex={-1} className="w-full">
        <div className="hidden md:block h-16" />
        <Outlet />
      </main>
    </div>
  );
}