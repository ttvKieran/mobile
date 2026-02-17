import React, { useState } from 'react';
import { Sparkles, ChevronRight } from 'lucide-react';
import { Button, Chip, Card, ProgressBar } from '../components/UI';
import Header from '../components/Header';

const PersonalizationScreen = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState({
    allergies: [],
    diet: [],
    taste: [],
    skill: null,
  });

  const steps = [
    {
      id: 'allergies',
      title: 'Bạn có dị ứng gì không?',
      subtitle: 'Chọn tất cả các mục phù hợp',
      multiSelect: true,
      options: [
        { id: 'shrimp', label: 'Tôm', icon: '🦐' },
        { id: 'peanut', label: 'Đậu phộng', icon: '🥜' },
        { id: 'gluten', label: 'Gluten', icon: '🌾' },
        { id: 'milk', label: 'Sữa', icon: '🥛' },
        { id: 'egg', label: 'Trứng', icon: '🥚' },
        { id: 'none', label: 'Không có', icon: '✅' },
      ],
    },
    {
      id: 'diet',
      title: 'Chế độ ăn uống của bạn',
      subtitle: 'Chọn chế độ ăn bạn đang theo',
      multiSelect: true,
      options: [
        { id: 'keto', label: 'Keto', icon: '🥑' },
        { id: 'dash', label: 'DASH', icon: '🥗' },
        { id: 'vegetarian', label: 'Ăn chay', icon: '🥕' },
        { id: 'clean', label: 'Eat Clean', icon: '🥬' },
        { id: 'lowcarb', label: 'Ít tinh bột', icon: '🍗' },
        { id: 'normal', label: 'Bình thường', icon: '🍽️' },
      ],
    },
    {
      id: 'taste',
      title: 'Khẩu vị của bạn',
      subtitle: 'AI sẽ gợi ý món phù hợp hơn',
      multiSelect: true,
      options: [
        { id: 'spicy', label: 'Thích ăn cay', icon: '🌶️' },
        { id: 'noonion', label: 'Không ăn hành', icon: '🧅' },
        { id: 'lowfat', label: 'Ít dầu mỡ', icon: '💧' },
        { id: 'sweet', label: 'Thích vị ngọt', icon: '🍯' },
        { id: 'sour', label: 'Thích vị chua', icon: '🍋' },
        { id: 'umami', label: 'Đậm đà', icon: '🍜' },
      ],
    },
    {
      id: 'skill',
      title: 'Trình độ nấu ăn của bạn',
      subtitle: 'Chọn mức độ phù hợp nhất',
      multiSelect: false,
      options: [
        { id: 'beginner', label: 'Người mới', icon: '👶', desc: 'Món đơn giản, ít nguyên liệu' },
        { id: 'intermediate', label: 'Biết nấu cơ bản', icon: '👨‍🍳', desc: 'Các món gia đình phổ biến' },
        { id: 'advanced', label: 'Master Chef', icon: '⭐', desc: 'Món phức tạp, kỹ thuật cao' },
      ],
    },
  ];

  const step = steps[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  const handleSelect = (optionId) => {
    const stepId = step.id;
    
    if (step.multiSelect) {
      const current = selections[stepId] || [];
      if (current.includes(optionId)) {
        setSelections({
          ...selections,
          [stepId]: current.filter(id => id !== optionId),
        });
      } else {
        setSelections({
          ...selections,
          [stepId]: [...current, optionId],
        });
      }
    } else {
      setSelections({
        ...selections,
        [stepId]: optionId,
      });
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete?.(selections);
    }
  };

  const isStepComplete = () => {
    const stepId = step.id;
    if (step.multiSelect) {
      return (selections[stepId] || []).length > 0;
    }
    return selections[stepId] !== null && selections[stepId] !== undefined;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 flex flex-col">
      <Header 
        title="Cá nhân hóa AI"
        onBack={currentStep > 0 ? () => setCurrentStep(currentStep - 1) : null}
      />

      {/* Progress */}
      <div className="px-6 py-4">
        <ProgressBar progress={progress} showLabel={false} />
        <p className="text-sm text-gray-600 mt-2 text-center">
          Bước {currentStep + 1} / {steps.length}
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 space-y-6">
        {/* Icon & Title */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 p-4 rounded-2xl shadow-lg">
              <Sparkles size={32} className="text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">
            {step.title}
          </h2>
          <p className="text-gray-600">
            {step.subtitle}
          </p>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {step.options.map((option) => {
            const isSelected = step.multiSelect
              ? (selections[step.id] || []).includes(option.id)
              : selections[step.id] === option.id;

            return option.desc ? (
              <Card
                key={option.id}
                onClick={() => handleSelect(option.id)}
                className={`cursor-pointer smooth-transition ${
                  isSelected 
                    ? 'ring-2 ring-primary-500 bg-primary-50' 
                    : 'hover:shadow-md'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{option.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{option.label}</h3>
                    <p className="text-sm text-gray-600">{option.desc}</p>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </Card>
            ) : (
              <div key={option.id} className="inline-block mr-2 mb-2">
                <Chip
                  selected={isSelected}
                  onClick={() => handleSelect(option.id)}
                >
                  <span className="mr-1">{option.icon}</span>
                  {option.label}
                </Chip>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="p-6 bg-white border-t border-gray-200">
        <Button 
          variant="primary" 
          size="lg" 
          fullWidth
          onClick={handleNext}
          disabled={!isStepComplete()}
          icon={currentStep === steps.length - 1 ? null : <ChevronRight size={20} />}
        >
          {currentStep === steps.length - 1 ? 'Hoàn tất' : 'Tiếp tục'}
        </Button>
      </div>
    </div>
  );
};

export default PersonalizationScreen;
