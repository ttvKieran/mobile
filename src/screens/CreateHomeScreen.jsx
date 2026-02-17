import React, { useState } from 'react';
import { Home, QrCode, Users, CheckCircle, Wifi } from 'lucide-react';
import { Button, Input, Card } from '../components/UI';
import Header from '../components/Header';

const CreateHomeScreen = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [homeName, setHomeName] = useState('');
  const [showQR, setShowQR] = useState(false);

  const handleCreate = () => {
    if (homeName.trim()) {
      setShowQR(true);
      setStep(2);
      // Simulate sync
      setTimeout(() => {
        setStep(3);
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex flex-col">
      <Header title="Tạo Nhà Chung" />

      <div className="flex-1 p-6 flex flex-col">
        {step === 1 && (
          <>
            <div className="flex-1 space-y-6">
              {/* Icon */}
              <div className="flex justify-center pt-8">
                <div className="bg-primary-50 p-8 rounded-full border-4 border-primary-200">
                  <Home size={64} className="text-primary-600" />
                </div>
              </div>

              {/* Info */}
              <div className="text-center space-y-3">
                <h2 className="text-2xl font-bold text-gray-900">
                  Tạo Nhà Chung của bạn
                </h2>
                <p className="text-gray-600 max-w-sm mx-auto">
                  Mời gia đình cùng quản lý tủ lạnh và kế hoạch bữa ăn
                </p>
              </div>

              {/* Input */}
              <div className="pt-4">
                <Input
                  label="Tên nhà chung"
                  placeholder="VD: Nhà của tôi, Gia đình Nguyễn..."
                  value={homeName}
                  onChange={(e) => setHomeName(e.target.value)}
                  icon={<Home size={20} />}
                />
              </div>

              {/* Features */}
              <div className="space-y-3">
                {[
                  { icon: '👨‍👩‍👧‍👦', text: 'Đồng bộ với mọi thành viên' },
                  { icon: '🔔', text: 'Thông báo thời gian thực' },
                  { icon: '📊', text: 'Thống kê chung cho cả nhà' },
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm">
                    <span className="text-2xl">{feature.icon}</span>
                    <span className="text-gray-700">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button 
              variant="primary" 
              size="lg" 
              fullWidth
              onClick={handleCreate}
              disabled={!homeName.trim()}
            >
              Tạo Nhà Chung
            </Button>
          </>
        )}

        {step === 2 && (
          <div className="flex-1 flex flex-col items-center justify-center space-y-8">
            {/* QR Code */}
            <Card className="p-8">
              <div className="w-48 h-48 bg-gray-100 rounded-2xl flex items-center justify-center">
                <QrCode size={120} className="text-gray-400" />
              </div>
            </Card>

            {/* Info */}
            <div className="text-center space-y-3">
              <h2 className="text-xl font-bold text-gray-900">
                Mời thành viên
              </h2>
              <p className="text-gray-600 max-w-sm">
                Chia sẻ mã QR này hoặc gửi link mời đến thành viên gia đình
              </p>
            </div>

            {/* Members */}
            <div className="w-full space-y-3">
              <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <Users size={20} className="text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Bạn</p>
                    <p className="text-sm text-gray-500">Quản trị viên</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sync Status */}
            <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-full">
              <Wifi size={16} className="text-primary-600 animate-pulse" />
              <span className="text-sm text-primary-700">Đang đồng bộ thời gian thực</span>
            </div>

            <Button 
              variant="primary" 
              size="lg" 
              fullWidth
              onClick={() => setStep(3)}
            >
              Tiếp tục
            </Button>
          </div>
        )}

        {step === 3 && (
          <div className="flex-1 flex flex-col items-center justify-center space-y-8">
            <div className="bg-primary-50 p-8 rounded-full border-4 border-primary-200">
              <CheckCircle size={64} className="text-primary-600" />
            </div>

            <div className="text-center space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">
                Nhà chung đã được tạo!
              </h2>
              <p className="text-gray-600 max-w-sm">
                "{homeName}" đã sẵn sàng để sử dụng
              </p>
            </div>

            <Button 
              variant="primary" 
              size="lg" 
              fullWidth
              onClick={onComplete}
            >
              Bắt đầu sử dụng
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateHomeScreen;
