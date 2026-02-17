import React, { useState } from 'react';
import { Leaf, Mail, Chrome, CheckCircle } from 'lucide-react';
import { Button } from '../components/UI';

const LoginScreen = ({ onLogin }) => {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleGoogleLogin = () => {
    setShowSuccess(true);
    setTimeout(() => {
      onLogin?.();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 p-6 flex flex-col">
      {/* Logo & Header */}
      <div className="flex-1 flex flex-col items-center justify-center space-y-8">
        <div className="bg-white p-6 rounded-3xl shadow-xl">
          <Leaf size={56} className="text-primary-500" strokeWidth={2} />
        </div>

        <div className="text-center space-y-3">
          <h1 className="text-3xl font-bold text-gray-900">
            Chào mừng đến với FreshAI
          </h1>
          <p className="text-gray-600 max-w-sm">
            Quản lý thực phẩm thông minh, giảm lãng phí, sống xanh hơn
          </p>
        </div>

        {/* Features */}
        <div className="space-y-4 w-full max-w-sm">
          {[
            { icon: '🤖', title: 'AI gợi ý món ăn', desc: 'Dựa trên nguyên liệu có sẵn' },
            { icon: '📅', title: 'Kế hoạch tuần', desc: 'Tự động tạo thực đơn' },
            { icon: '🛒', title: 'Danh sách mua sắm', desc: 'Đồng bộ thời gian thực' },
          ].map((feature, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white/60 backdrop-blur p-4 rounded-2xl">
              <span className="text-2xl">{feature.icon}</span>
              <div>
                <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Login Button */}
      <div className="space-y-4">
        {!showSuccess ? (
          <>
            <Button 
              variant="primary" 
              size="lg" 
              fullWidth
              icon={<Chrome size={20} />}
              onClick={handleGoogleLogin}
            >
              Đăng nhập bằng Google
            </Button>
            <p className="text-xs text-gray-500 text-center">
              Bằng cách đăng nhập, bạn đồng ý với Điều khoản dịch vụ và Chính sách bảo mật
            </p>
          </>
        ) : (
          <div className="bg-primary-50 border border-primary-200 rounded-2xl p-4 flex items-center gap-3">
            <CheckCircle className="text-primary-600" size={24} />
            <div>
              <p className="font-semibold text-primary-900">Xác thực thành công!</p>
              <p className="text-sm text-primary-700">Đang chuyển hướng...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginScreen;
