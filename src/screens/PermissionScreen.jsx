import React from 'react';
import { Camera, Bell, MapPin, CheckCircle } from 'lucide-react';
import { Button } from '../components/UI';

const PermissionScreen = ({ type, onAllow, onSkip }) => {
  const permissions = {
    camera: {
      icon: Camera,
      title: 'Cho phép truy cập Camera',
      description: 'Quét mã vạch và nhận diện thực phẩm tự động bằng AI',
      color: 'primary',
      benefits: [
        'Quét mã vạch siêu nhanh',
        'AI nhận diện thực phẩm',
        'Thêm vào kho tự động',
      ],
    },
    notification: {
      icon: Bell,
      title: 'Cho phép Thông báo',
      description: 'Nhận thông báo khi thực phẩm sắp hết hạn hoặc cần mua thêm',
      color: 'accent',
      benefits: [
        'Thông báo hết hạn sử dụng',
        'Gợi ý món ăn hàng ngày',
        'Nhắc nhở mua sắm',
      ],
    },
    location: {
      icon: MapPin,
      title: 'Cho phép Vị trí',
      description: 'Gợi ý siêu thị và chợ gần bạn với giá tốt nhất',
      color: 'primary',
      benefits: [
        'Tìm siêu thị gần nhất',
        'So sánh giá thực phẩm',
        'Tối ưu lộ trình mua sắm',
      ],
    },
  };

  const permission = permissions[type];
  const Icon = permission.icon;
  const colorClasses = permission.color === 'primary' 
    ? 'bg-primary-50 text-primary-600 border-primary-200' 
    : 'bg-accent-50 text-accent-600 border-accent-200';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white p-6 flex flex-col">
      {/* Progress indicator */}
      <div className="flex justify-center gap-2 mb-8">
        <div className={`h-1 w-16 rounded-full ${type === 'camera' ? 'bg-primary-500' : 'bg-gray-300'}`}></div>
        <div className={`h-1 w-16 rounded-full ${type === 'notification' ? 'bg-primary-500' : 'bg-gray-300'}`}></div>
        <div className={`h-1 w-16 rounded-full ${type === 'location' ? 'bg-primary-500' : 'bg-gray-300'}`}></div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center space-y-8">
        {/* Icon */}
        <div className={`p-8 rounded-full border-4 ${colorClasses}`}>
          <Icon size={64} strokeWidth={1.5} />
        </div>

        {/* Text */}
        <div className="text-center space-y-3">
          <h2 className="text-2xl font-bold text-gray-900">
            {permission.title}
          </h2>
          <p className="text-gray-600 max-w-sm">
            {permission.description}
          </p>
        </div>

        {/* Benefits */}
        <div className="bg-white rounded-2xl shadow-sm p-6 w-full space-y-4">
          {permission.benefits.map((benefit, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <CheckCircle size={20} className="text-primary-500 flex-shrink-0" />
              <span className="text-gray-700">{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <Button 
          variant="primary" 
          size="lg" 
          fullWidth
          onClick={onAllow}
        >
          Cho phép
        </Button>
        <Button 
          variant="ghost" 
          size="lg" 
          fullWidth
          onClick={onSkip}
        >
          Bỏ qua
        </Button>
      </div>
    </div>
  );
};

export default PermissionScreen;
