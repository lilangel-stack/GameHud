import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar';
import { Header } from '../components/layout/Header';

export const MainLayout = () => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  const handleOpenSidebar = () => setIsMobileSidebarOpen(true);
  const handleCloseSidebar = () => setIsMobileSidebarOpen(false);

  return (
    <div className="min-h-screen bg-[#0c0d14] text-slate-100 lg:grid lg:grid-cols-[256px_1fr]">
      {/* Barra lateral fija / colapsable */}
      <Sidebar isOpen={isMobileSidebarOpen} onClose={handleCloseSidebar} />

      {/* Contenedor principal con Header + Área dinámica Outlet */}
      <div className="flex flex-col min-w-0 min-h-screen">
        <Header onOpenSidebar={handleOpenSidebar} />
        
        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
