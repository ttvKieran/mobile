import React, { useEffect, useState } from 'react';
import { Leaf, Loader2 } from 'lucide-react';
import { LoadingSpinner } from '../components/UI';

const SplashScreen = ({ onComplete }) => {
  const [status, setStatus] = useState('Đang kiểm tra kết nối...');

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus('Đang tải dữ liệu...');
      setTimeout(() => {
        onComplete?.();
      }, 1000);
    }, 1500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 p-8">
      <div className="flex flex-col items-center gap-8 animate-fade-in">
        {/* Logo */}
        <div className="relative">
          <div className="absolute inset-0 bg-primary-500 opacity-20 blur-3xl rounded-full animate-pulse"></div>
          <div className="relative bg-white p-6 rounded-3xl shadow-2xl">
            <Leaf size={64} className="text-primary-500" strokeWidth={2} />
          </div>
        </div>

        {/* Tagline */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
            FreshAI
          </h1>
          <p className="text-gray-600 text-lg">
            Trợ lý thực phẩm AI của bạn
          </p>
        </div>

        {/* Status */}
        <div className="flex flex-col items-center gap-3 mt-8">
          <LoadingSpinner size="md" color="primary" />
          <p className="text-sm text-gray-500">{status}</p>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
