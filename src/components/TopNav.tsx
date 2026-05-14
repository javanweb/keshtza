import { NavLink } from 'react-router-dom';
import { useStore } from '../store';
import { ShoppingCart, Leaf } from 'lucide-react';

export const TopNav = () => {
  const cartItemsCount = useStore(state => state.cart.length);

  return (
    <header className="hidden md:block w-full bg-slate-900/40 backdrop-blur-md absolute top-0 z-50 text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <NavLink to="/" className="flex items-center gap-2 text-2xl font-black tracking-tight">
            <Leaf className="text-primary-400" />
            <span>کشت‌زار</span>
          </NavLink>
          <nav className="flex space-x-6 space-x-reverse font-medium text-sm">
            <DesktopNavLink to="/" label="صفحه اصلی" />
            <DesktopNavLink to="/market" label="محصولات" />
            <DesktopNavLink to="/farmer" label="پنل مجریان (کشاورزان)" />
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <NavLink to="/cart" className="relative p-2 hover:bg-white/10 rounded-full transition-colors">
            <ShoppingCart size={24} />
            {cartItemsCount > 0 && (
              <span className="absolute 0 top-0 right-0 bg-red-500 text-white text-[11px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartItemsCount}
              </span>
            )}
          </NavLink>
          <div className="h-8 w-px bg-white/20 mx-2"></div>
          <NavLink to="/farmer" className="bg-white text-slate-900 px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-slate-100 transition-colors shadow-lg">
            ورود کشاورزان
          </NavLink>
        </div>
      </div>
    </header>
  );
};

const DesktopNavLink = ({ to, label }: { to: string, label: string }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => 
      `transition-colors duration-200 hover:text-primary-300 ${isActive ? 'text-primary-400 font-bold' : 'text-slate-100'}`
    }
  >
    {label}
  </NavLink>
);
