import React from 'react';
import { ArrowLeft, X } from 'lucide-react';

const Header = ({ 
  title, 
  onBack, 
  onClose,
  action,
  transparent = false,
  className = ''
}) => {
  return (
    <header className={`sticky top-0 z-40 ${transparent ? 'bg-transparent' : 'bg-white border-b border-gray-200'} ${className}`}>
      <div className="flex items-center justify-between h-14 px-4">
        <div className="flex items-center gap-3">
          {onBack && (
            <button 
              onClick={onBack}
              className="p-2 -ml-2 rounded-full hover:bg-gray-100 active:bg-gray-200 smooth-transition"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          {onClose && (
            <button 
              onClick={onClose}
              className="p-2 -ml-2 rounded-full hover:bg-gray-100 active:bg-gray-200 smooth-transition"
            >
              <X size={20} />
            </button>
          )}
          {title && <h1 className="text-lg font-semibold">{title}</h1>}
        </div>
        {action && <div>{action}</div>}
      </div>
    </header>
  );
};

export default Header;
