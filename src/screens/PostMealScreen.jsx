import React, { useState } from 'react';
import { Star, Camera, Share2, CheckCircle } from 'lucide-react';
import { Button, Card } from '../components/UI';

const PostMealScreen = ({ mealName = 'Bò xào lúc lắc', onComplete }) => {
  const [rating, setRating] = useState(0);
  const [hasLeftover, setHasLeftover] = useState(null);
  const [leftoverAmount, setLeftoverAmount] = useState(50);
  const [photo, setPhoto] = useState(null);
  const [step, setStep] = useState(1);

  const handleRate = () => {
    if (rating > 0) {
      setStep(2);
    }
  };

  const handleLeftover = (hasIt) => {
    setHasLeftover(hasIt);
    if (hasIt) {
      setStep(3);
    } else {
      completeFlow();
    }
  };

  const completeFlow = () => {
    setStep(4);
    // Simulate calorie tracking
    setTimeout(() => {
      onComplete?.();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end justify-center z-50">
      <Card className="w-full max-w-mobile rounded-t-3xl p-6 animate-slide-up">
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Món ăn thế nào?
              </h2>
              <p className="text-gray-600">
                Đánh giá "{mealName}" của bạn
              </p>
            </div>

            {/* Star Rating */}
            <div className="flex justify-center gap-3 py-6">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="smooth-transition hover:scale-110 active:scale-95"
                >
                  <Star
                    size={48}
                    className={`${
                      star <= rating
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>

            {rating > 0 && (
              <div className="text-center">
                <p className="text-lg font-semibold text-gray-900">
                  {rating === 5 && '🤩 Xuất sắc!'}
                  {rating === 4 && '😊 Rất ngon!'}
                  {rating === 3 && '🙂 Tốt!'}
                  {rating === 2 && '😐 Tạm được'}
                  {rating === 1 && '😕 Cần cải thiện'}
                </p>
              </div>
            )}

            {/* Photo Upload */}
            <button className="w-full border-2 border-dashed border-gray-300 rounded-2xl p-6 hover:border-primary-500 hover:bg-primary-50 smooth-transition">
              <Camera size={32} className="text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Thêm ảnh món ăn</p>
            </button>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="ghost"
                size="lg"
                onClick={onComplete}
              >
                Bỏ qua
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={handleRate}
                disabled={rating === 0}
              >
                Tiếp tục
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Còn thừa không?
              </h2>
              <p className="text-gray-600">
                Giúp chúng tôi theo dõi lượng thực phẩm thừa
              </p>
            </div>

            <div className="flex justify-center">
              <div className="text-6xl">🍽️</div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                size="lg"
                onClick={() => handleLeftover(false)}
              >
                Không
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={() => handleLeftover(true)}
              >
                Có
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Dư bao nhiêu?
              </h2>
              <p className="text-gray-600">
                Chúng tôi sẽ lưu vào kho và nhắc bạn ăn hết
              </p>
            </div>

            {/* Slider */}
            <div className="py-8">
              <div className="text-center mb-6">
                <div className="inline-flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-primary-600">
                    {leftoverAmount}%
                  </span>
                  <span className="text-gray-600">thức ăn</span>
                </div>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                step="10"
                value={leftoverAmount}
                onChange={(e) => setLeftoverAmount(Number(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-full appearance-none cursor-pointer accent-primary-500"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>Một chút</span>
                <span>Một nửa</span>
                <span>Gần hết</span>
              </div>
            </div>

            {/* Info */}
            <Card className="bg-primary-50 border border-primary-200">
              <p className="text-sm text-gray-700">
                📦 Chúng tôi sẽ tạo item mới: <strong>"{mealName} (Đã nấu)"</strong>
              </p>
              <p className="text-sm text-gray-600 mt-1">
                HSD: 1 ngày (bảo quản trong tủ lạnh)
              </p>
            </Card>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={completeFlow}
            >
              Lưu vào kho
            </Button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 text-center py-4">
            <div className="flex justify-center">
              <div className="bg-primary-50 p-6 rounded-full border-4 border-primary-200 animate-bounce">
                <CheckCircle size={64} className="text-primary-600" />
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Đã ghi nhận! 🎉
              </h2>
              <p className="text-gray-600">
                Thông tin dinh dưỡng đã được cập nhật
              </p>
            </div>

            {/* Calorie Progress */}
            <Card className="bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-200 text-left">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm text-gray-600">Calo hôm nay</p>
                  <p className="text-2xl font-bold text-gray-900">
                    1,800 / 2,000 kcal
                  </p>
                </div>
                <div className="bg-accent-100 p-3 rounded-xl">
                  <span className="text-3xl">🔥</span>
                </div>
              </div>
              <div className="w-full bg-white rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-primary-500 to-accent-500 h-full smooth-transition"
                  style={{ width: '90%' }}
                />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Bạn đã nạp <strong>600 kcal</strong>. Còn <strong>200 kcal</strong> cho hôm nay.
              </p>
            </Card>

            {/* Share */}
            <Button
              variant="outline"
              size="lg"
              fullWidth
              icon={<Share2 size={20} />}
              onClick={() => {/* Share to community */}}
            >
              Chia sẻ lên Cộng đồng
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};

export default PostMealScreen;
