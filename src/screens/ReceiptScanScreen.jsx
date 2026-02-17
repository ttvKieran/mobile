import React, { useState } from 'react';
import { Receipt, Camera, CheckCircle, Plus, Minus, Trash2 } from 'lucide-react';
import { Button, Card, Badge } from '../components/UI';
import Header from '../components/Header';

const ReceiptScanScreen = ({ onComplete }) => {
  const [step, setStep] = useState(1); // 1: scan, 2: edit, 3: confirm
  const [items, setItems] = useState([]);

  const mockItems = [
    { id: 1, name: 'Trứng gà', quantity: 12, unit: 'quả', price: 36000 },
    { id: 2, name: 'Bắp cải', quantity: 1, unit: 'bắp', price: 12000 },
    { id: 3, name: 'Thịt bò', quantity: 500, unit: 'gram', price: 175000 },
    { id: 4, name: 'Cà rót', quantity: 3, unit: 'quả', price: 15000 },
    { id: 5, name: 'Hành tây', quantity: 2, unit: 'củ', price: 8000 },
  ];

  const handleScan = () => {
    // Simulate OCR
    setTimeout(() => {
      setItems(mockItems);
      setStep(2);
    }, 2000);
  };

  const updateQuantity = (id, delta) => {
    setItems(items.map(item => 
      item.id === id 
        ? { ...item, quantity: Math.max(0, item.quantity + delta) }
        : item
    ));
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleConfirm = () => {
    setStep(3);
    setTimeout(() => {
      onComplete?.(items);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex flex-col">
      <Header 
        title="Quét hóa đơn"
        onBack={step === 2 ? () => setStep(1) : null}
      />

      {step === 1 && (
        <div className="flex-1 p-6 flex flex-col">
          {/* Instructions */}
          <div className="flex-1 flex flex-col items-center justify-center space-y-8">
            <div className="bg-accent-50 p-8 rounded-full border-4 border-accent-200">
              <Receipt size={64} className="text-accent-600" />
            </div>

            <div className="text-center space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">
                Quét hóa đơn mua sắm
              </h2>
              <p className="text-gray-600 max-w-sm">
                AI sẽ tự động nhận diện các món hàng và thêm vào danh sách
              </p>
            </div>

            {/* Tips */}
            <div className="w-full space-y-3">
              {[
                { icon: '📄', text: 'Chụp rõ nét toàn bộ hóa đơn' },
                { icon: '💡', text: 'Đảm bảo ánh sáng đủ sáng' },
                { icon: '📱', text: 'Giữ máy thẳng, tránh nghiêng' },
              ].map((tip, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-2xl">{tip.icon}</span>
                  <span className="text-gray-700">{tip.text}</span>
                </div>
              ))}
            </div>
          </div>

          <Button 
            variant="primary" 
            size="lg" 
            fullWidth
            icon={<Camera size={20} />}
            onClick={handleScan}
          >
            Chụp hóa đơn
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="flex-1 flex flex-col">
          {/* Summary */}
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Đã nhận diện</p>
                <p className="text-2xl font-bold text-gray-900">{items.length} món</p>
              </div>
              <Badge variant="success">
                <CheckCircle size={14} className="mr-1" />
                OCR thành công
              </Badge>
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {items.map((item) => (
              <Card key={item.id} className="relative">
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm text-gray-600">
                        {item.quantity} {item.unit}
                      </span>
                      <span className="text-sm text-primary-600 font-medium">
                        {item.price.toLocaleString('vi-VN')}đ
                      </span>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center active:bg-gray-200"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center active:bg-primary-200"
                    >
                      <Plus size={16} className="text-primary-600" />
                    </button>
                  </div>

                  {/* Delete */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </Card>
            ))}
          </div>

          {/* Footer */}
          <div className="p-4 bg-white border-t border-gray-200 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Tổng tiền:</span>
              <span className="text-xl font-bold text-gray-900">
                {items.reduce((sum, item) => sum + item.price, 0).toLocaleString('vi-VN')}đ
              </span>
            </div>
            <Button 
              variant="primary" 
              size="lg" 
              fullWidth
              onClick={handleConfirm}
            >
              Xác nhận nhập kho
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-8">
          <div className="bg-primary-50 p-8 rounded-full border-4 border-primary-200 animate-bounce">
            <CheckCircle size={64} className="text-primary-600" />
          </div>

          <div className="text-center space-y-3">
            <h2 className="text-2xl font-bold text-gray-900">
              Đã nhập kho thành công!
            </h2>
            <p className="text-gray-600">
              {items.length} món hàng đã được thêm vào kho
            </p>
          </div>

          {/* Progress */}
          <div className="w-full space-y-2">
            {items.slice(0, 3).map((item, idx) => (
              <div 
                key={idx}
                className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm animate-slide-in"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <CheckCircle size={20} className="text-primary-500" />
                <span className="text-gray-700">{item.name}</span>
              </div>
            ))}
            {items.length > 3 && (
              <p className="text-center text-sm text-gray-500 pt-2">
                +{items.length - 3} món khác
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ReceiptScanScreen;
