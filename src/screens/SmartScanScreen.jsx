import React, { useState, useEffect } from 'react';
import { Camera, X, Zap, CheckCircle, Loader2 } from 'lucide-react';
import { Button, Badge, Card } from '../components/UI';

const SmartScanScreen = ({ onComplete, onClose }) => {
  const [scanning, setScanning] = useState(false);
  const [detected, setDetected] = useState(null);

  const startScan = () => {
    setScanning(true);
    // Simulate AI detection
    setTimeout(() => {
      setDetected({
        name: 'Cà chua bi',
        quantity: '500g',
        confidence: 95,
        expiry: '7 ngày',
        category: 'Rau củ',
      });
      setScanning(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {/* Camera View */}
      <div className="relative h-screen w-full">
        {/* Mock camera feed */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800">
          <div className="absolute inset-0 opacity-30">
            <div className="w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(34,197,94,0.3),transparent_50%)]"></div>
          </div>
        </div>

        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-10">
          <button 
            onClick={onClose}
            className="p-2 bg-black/50 backdrop-blur rounded-full text-white"
          >
            <X size={24} />
          </button>
          <Badge variant="primary" className="bg-black/50 backdrop-blur text-white border border-white/20">
            <Zap size={14} className="mr-1" />
            AI Scanner
          </Badge>
          <div className="w-10" />
        </div>

        {/* Scanning Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Scanning Frame */}
            <div className="w-72 h-72 relative">
              {/* Corner borders */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-primary-500 rounded-tl-3xl"></div>
              <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-primary-500 rounded-tr-3xl"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-primary-500 rounded-bl-3xl"></div>
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-primary-500 rounded-br-3xl"></div>
              
              {/* Scanning line */}
              {scanning && (
                <div className="absolute inset-0 overflow-hidden">
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent animate-scan"></div>
                </div>
              )}
            </div>

            {/* Instructions */}
            {!scanning && !detected && (
              <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 text-center">
                <p className="text-white text-sm font-medium">
                  Đặt thực phẩm vào khung hình
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Status Text */}
        <div className="absolute bottom-32 left-0 right-0 text-center">
          {scanning && (
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="text-primary-500 animate-spin" size={32} />
              <p className="text-white font-semibold text-lg">
                Đang phân tích thực phẩm...
              </p>
              <p className="text-gray-400 text-sm">
                AI đang nhận diện hình ảnh
              </p>
            </div>
          )}
          
          {detected && (
            <Card className="mx-4 p-4 animate-slide-up">
              <div className="flex items-start gap-3">
                <div className="bg-primary-50 p-2 rounded-xl">
                  <CheckCircle className="text-primary-600" size={24} />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-bold text-gray-900 text-lg">{detected.name}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge variant="primary">{detected.quantity}</Badge>
                    <Badge variant="default">{detected.category}</Badge>
                    <Badge variant="success">{detected.confidence}% chính xác</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    HSD khuyến nghị: {detected.expiry}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                <Button variant="ghost" size="sm" onClick={startScan}>
                  Quét lại
                </Button>
                <Button variant="primary" size="sm" onClick={onComplete}>
                  Xác nhận
                </Button>
              </div>
            </Card>
          )}
        </div>

        {/* Scan Button */}
        {!scanning && !detected && (
          <div className="absolute bottom-8 left-0 right-0 flex justify-center">
            <button
              onClick={startScan}
              className="w-20 h-20 bg-white rounded-full shadow-2xl flex items-center justify-center active:scale-95 smooth-transition"
            >
              <Camera size={36} className="text-primary-600" />
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(0); }
          100% { transform: translateY(288px); }
        }
        .animate-scan {
          animation: scan 2s ease-in-out infinite;
        }
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default SmartScanScreen;
