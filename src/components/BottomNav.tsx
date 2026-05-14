import { Home, Store, ShoppingCart, UserCircle } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useStore } from '../store';

export const BottomNav = () => {
  const cartItemsCount = useStore(state => state.cart.length);

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center h-16 px-2">
        <NavItem to="/" icon={<Home size={22} />} label="خانه" />
        <NavItem to="/market" icon={<Store size={22} />} label="بازار" />
        <NavItem 
          to="/cart" 
          icon={
            <div className="relative">
              <ShoppingCart size={22} />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartItemsCount}
                </span>
              )}
            </div>
          } 
          label="سبد خرید" 
        />
        <NavItem to="/farmer" icon={<UserCircle size={22} />} label="پنل کشاورز" />
      </div>
    </div>
  );
};

const NavItem = ({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200 ${
          isActive ? 'text-primary-600' : 'text-slate-500 hover:text-slate-800'
        }`
      }
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </NavLink>
  );
};
