import { Outlet } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { TopNav } from '../components/TopNav';
import { ScrollRestoration } from 'react-router-dom';

export default function AppLayout() {
  return (
    <div className="flex flex-col min-h-screen relative font-sans text-slate-800 bg-slate-50">
      <TopNav />
      {/* 
        On desktop, the nav is absolute over the hero. If we aren't on a hero page, 
        we might need padding-top for desktop. But we will handle that per page.
      */}
      <main className="flex-grow pb-16 md:pb-0">
        <ScrollRestoration />
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
