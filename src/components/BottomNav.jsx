import React from 'react';
import { Home, Calendar, ShoppingCart, Package, Users, User } from 'lucide-react';

const BottomNav = ({ active, onNavigate }) => {
  const navItems = [
    { id: 'home', label: 'Trang chủ', icon: Home },
    { id: 'plan', label: 'Kế hoạch', icon: Calendar },
    { id: 'shopping', label: 'Mua sắm', icon: ShoppingCart },
    { id: 'storage', label: 'Kho', icon: Package },
    { id: 'community', label: 'Cộng đồng', icon: Users },
    { id: 'profile', label: 'Cá nhân', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-bottom z-50 max-w-mobile mx-auto">
      <div className="grid grid-cols-6 h-16">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className={`flex flex-col items-center justify-center gap-1 smooth-transition ${
              active === id 
                ? 'text-primary-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Icon size={20} strokeWidth={active === id ? 2.5 : 2} />
            <span className="text-[10px] font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
