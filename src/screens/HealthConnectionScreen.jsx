import React, { useState } from 'react';
import { Activity, Heart, Footprints, Flame, CheckCircle } from 'lucide-react';
import { Button, Toggle, Card } from '../components/UI';
import Header from '../components/Header';

const HealthConnectionScreen = ({ onComplete, onSkip }) => {
  const [connected, setConnected] = useState(false);
  const [allowWrite, setAllowWrite] = useState(true);

  const handleConnect = () => {
    setConnected(true);
    setTimeout(() => {
      onComplete?.();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex flex-col">
      <Header 
        title="Kết nối Sức khỏe"
        action={
          <button 
            onClick={onSkip}
            className="text-gray-600 hover:text-gray-900 text-sm font-medium"
          >
            Bỏ qua
          </button>
        }
      />

      <div className="flex-1 p-6 flex flex-col">
        {!connected ? (
          <>
            {/* Icon */}
            <div className="flex justify-center pt-8 pb-6">
              <div className="bg-gradient-to-br from-red-50 to-pink-50 p-8 rounded-full border-4 border-red-200">
                <Activity size={64} className="text-red-500" strokeWidth={2} />
              </div>
            </div>

            {/* Title */}
            <div className="text-center space-y-3 mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                Kết nối Google Fit / Apple Health
              </h2>
              <p className="text-gray-600 max-w-sm mx-auto">
                Đồng bộ dữ liệu sức khỏe để nhận gợi ý dinh dưỡng cá nhân hóa
              </p>
            </div>

            {/* Permissions */}
            <div className="space-y-3 mb-6">
              <p className="text-sm font-semibold text-gray-700 mb-3">
                Quyền truy cập:
              </p>
              
              {[
                { icon: Footprints, label: 'Bước chân', desc: 'Theo dõi hoạt động hàng ngày' },
                { icon: Flame, label: 'Calo tiêu thụ', desc: 'Cân bằng năng lượng' },
                { icon: Heart, label: 'Nhịp tim', desc: 'Đo cường độ tập luyện' },
                { icon: Activity, label: 'Bài tập', desc: 'Lịch sử tập luyện' },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Card key={idx} className="flex items-center gap-4">
                    <div className="bg-red-50 p-3 rounded-xl">
                      <Icon size={24} className="text-red-500" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{item.label}</h3>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Write Permission */}
            <Card className="mb-6">
              <Toggle
                checked={allowWrite}
                onChange={(e) => setAllowWrite(e.target.checked)}
                label="Cho phép ghi dữ liệu dinh dưỡng"
              />
              <p className="text-xs text-gray-500 mt-2">
                Ghi lại thông tin dinh dưỡng từ các bữa ăn vào ứng dụng sức khỏe
              </p>
            </Card>

            {/* Benefits */}
            <Card className="bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-200 mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Lợi ích khi kết nối:</h3>
              <ul className="space-y-2">
                {[
                  'Gợi ý món ăn phù hợp với mục tiêu sức khỏe',
                  'Cân bằng calo tự động',
                  'Điều chỉnh khẩu phần theo hoạt động',
                  'Báo cáo dinh dưỡng chi tiết',
                ].map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-primary-500 mt-0.5">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <div className="mt-auto">
              <Button 
                variant="primary" 
                size="lg" 
                fullWidth
                onClick={handleConnect}
                icon={<Activity size={20} />}
              >
                Kết nối ngay
              </Button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center space-y-8">
            <div className="bg-primary-50 p-8 rounded-full border-4 border-primary-200 animate-pulse">
              <CheckCircle size={64} className="text-primary-600" />
            </div>

            <div className="text-center space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">
                Đã kết nối thành công!
              </h2>
              <p className="text-gray-600 max-w-sm">
                Đang đồng bộ dữ liệu sức khỏe của bạn...
              </p>
            </div>

            {/* Syncing data */}
            <div className="w-full space-y-3">
              {[
                { label: 'Bước chân hôm nay', value: '8,432 bước', icon: Footprints },
                { label: 'Calo đã tiêu thụ', value: '542 kcal', icon: Flame },
                { label: 'Nhịp tim trung bình', value: '72 bpm', icon: Heart },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Card key={idx} className="flex items-center justify-between animate-fade-in">
                    <div className="flex items-center gap-3">
                      <Icon size={20} className="text-primary-600" />
                      <span className="text-gray-700">{item.label}</span>
                    </div>
                    <span className="font-semibold text-gray-900">{item.value}</span>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HealthConnectionScreen;
