import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Share2, TrendingUp, TrendingDown } from 'lucide-react';
import { Button, Card, Badge } from '../components/UI';

const WeeklySummaryScreen = ({ onClose, onPlanNext }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: 'Tuần qua của bạn',
      emoji: '📊',
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-6xl mb-6">🍳</p>
            <h2 className="text-4xl font-bold text-white mb-4">
              Tuần qua bạn đã nấu
            </h2>
            <p className="text-7xl font-black text-white">
              5 bữa
            </p>
          </div>
          
          <Card className="bg-white/10 backdrop-blur border-white/20 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Món yêu thích nhất</p>
                <p className="text-2xl font-bold">Bò xào lúc lắc</p>
              </div>
              <div className="flex gap-1">
                {[1,2,3,4,5].map(i => (
                  <span key={i} className="text-amber-400 text-2xl">★</span>
                ))}
              </div>
            </div>
          </Card>
        </div>
      ),
    },
    {
      id: 2,
      title: 'Dinh dưỡng',
      emoji: '🥗',
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-6xl mb-6">🥬</p>
            <h2 className="text-3xl font-bold text-white mb-4">
              Bạn đã tiêu thụ
            </h2>
            <p className="text-6xl font-black text-white mb-2">
              2.5kg
            </p>
            <p className="text-2xl text-white/80">rau xanh</p>
          </div>

          <Card className="bg-white/10 backdrop-blur border-white/20 text-white">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <TrendingUp size={20} />
              Cân bằng dinh dưỡng
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Protein', value: 85, color: 'bg-red-400' },
                { label: 'Rau củ', value: 95, color: 'bg-green-400' },
                { label: 'Tinh bột', value: 70, color: 'bg-amber-400' },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{item.label}</span>
                    <span className="font-semibold">{item.value}%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div 
                      className={`${item.color} h-2 rounded-full smooth-transition`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <Badge className="bg-green-400 text-white border-0 mt-4">
              ✓ Cân bằng tốt
            </Badge>
          </Card>
        </div>
      ),
    },
    {
      id: 3,
      title: 'Phân tích lãng phí',
      emoji: '♻️',
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-6xl mb-6">🗑️</p>
            <h2 className="text-3xl font-bold text-white mb-4">
              Bạn đã bỏ đi
            </h2>
            <p className="text-6xl font-black text-white mb-2">
              2 bó
            </p>
            <p className="text-2xl text-white/80">cải thìa</p>
          </div>

          <Card className="bg-red-400/20 backdrop-blur border-red-400/30 text-white">
            <div className="flex items-start gap-3">
              <TrendingDown className="flex-shrink-0 mt-1" size={24} />
              <div>
                <p className="font-semibold mb-2">AI gợi ý:</p>
                <p className="text-sm opacity-90">
                  Tuần tới hãy mua ít hơn <strong>30% rau cải</strong>. 
                  Hoặc lên lịch nấu trong 2 ngày đầu sau khi mua.
                </p>
              </div>
            </div>
          </Card>

          <Card className="bg-white/10 backdrop-blur border-white/20 text-white">
            <h3 className="font-semibold mb-3">Thực phẩm dễ bỏ</h3>
            <div className="space-y-2">
              {[
                { name: 'Cải thìa', times: 2 },
                { name: 'Cà chua', times: 1 },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm">
                  <span>{item.name}</span>
                  <Badge className="bg-white/20 border-white/30 text-white">
                    {item.times} lần
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      ),
    },
    {
      id: 4,
      title: 'Tài chính',
      emoji: '💰',
      content: (
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-6xl mb-6">💵</p>
            <h2 className="text-3xl font-bold text-white mb-4">
              Chi phí tự nấu
            </h2>
            <p className="text-6xl font-black text-white mb-2">
              500k
            </p>
          </div>

          <Card className="bg-green-400/20 backdrop-blur border-green-400/30 text-white">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm opacity-90">Tiết kiệm so với ăn ngoài</p>
                <p className="text-4xl font-bold">~300k</p>
              </div>
              <div className="bg-green-400 p-3 rounded-full">
                <TrendingDown size={32} />
              </div>
            </div>
            <p className="text-sm opacity-90">
              Bạn đã tiết kiệm được <strong>37.5%</strong> chi phí!
            </p>
          </Card>

          <Card className="bg-white/10 backdrop-blur border-white/20 text-white">
            <h3 className="font-semibold mb-3">Chi tiết chi phí</h3>
            <div className="space-y-3">
              {[
                { label: 'Mua sắm', amount: '450k', percent: 90 },
                { label: 'Gas/Điện', amount: '50k', percent: 10 },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{item.label}</span>
                    <span className="font-semibold">{item.amount}</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div 
                      className="bg-accent-400 h-2 rounded-full"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      ),
    },
  ];

  const slide = slides[currentSlide];
  const isLastSlide = currentSlide === slides.length - 1;

  const handleNext = () => {
    if (!isLastSlide) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onPlanNext?.();
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary-600 via-accent-600 to-purple-600 z-50">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-4 pt-8 flex items-center justify-between z-10">
        <button
          onClick={onClose}
          className="p-2 bg-white/10 backdrop-blur rounded-full text-white hover:bg-white/20 smooth-transition"
        >
          <X size={24} />
        </button>
        
        {/* Progress dots */}
        <div className="flex gap-2">
          {slides.map((_, idx) => (
            <div
              key={idx}
              className={`h-1 rounded-full smooth-transition ${
                idx === currentSlide 
                  ? 'w-8 bg-white' 
                  : 'w-6 bg-white/30'
              }`}
            />
          ))}
        </div>

        <button
          className="p-2 bg-white/10 backdrop-blur rounded-full text-white hover:bg-white/20 smooth-transition"
        >
          <Share2 size={24} />
        </button>
      </div>

      {/* Content */}
      <div className="h-screen flex items-center justify-center p-6 pt-24 pb-32">
        <div className="w-full max-w-md animate-fade-in">
          {slide.content}
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-0 left-0 right-0 p-6 safe-area-bottom">
        <div className="max-w-md mx-auto">
          {isLastSlide ? (
            <div className="space-y-3">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                className="bg-white text-primary-600 hover:bg-gray-100"
                onClick={() => onPlanNext?.()}
              >
                Lên kế hoạch tuần mới
              </Button>
              <Button
                variant="ghost"
                size="lg"
                fullWidth
                className="text-white border-white/30 hover:bg-white/10"
                onClick={onClose}
              >
                Đóng
              </Button>
            </div>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
                disabled={currentSlide === 0}
                className="w-14 h-14 bg-white/10 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white/20 smooth-transition disabled:opacity-30"
              >
                <ChevronLeft size={28} />
              </button>
              <button
                onClick={handleNext}
                className="flex-1 h-14 bg-white text-primary-600 rounded-full flex items-center justify-center font-semibold hover:bg-gray-100 smooth-transition"
              >
                Tiếp tục
                <ChevronRight size={24} className="ml-2" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeeklySummaryScreen;
