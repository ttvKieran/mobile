import React, { useState } from 'react';
import { ChefHat, Clock, Flame, MessageCircle, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button, Card, Badge } from '../components/UI';

const CookingModeScreen = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [userMessage, setUserMessage] = useState('');

  const recipe = {
    name: 'Bò xào lúc lắc',
    totalTime: 30,
    servings: 2,
    calories: 450,
    steps: [
      {
        id: 1,
        title: 'Chuẩn bị nguyên liệu',
        description: 'Thịt bò thái miếng vuông vừa ăn (2cm). Hành tây thái múi cau.',
        time: 5,
        image: '🥩',
      },
      {
        id: 2,
        title: 'Ướp thịt',
        description: 'Trộn thịt bò với 1 thìa dầu hào, 1/2 thìa tiêu, 1 thìa tỏi băm. Ướp 15 phút.',
        time: 15,
        image: '🥄',
      },
      {
        id: 3,
        title: 'Xào thịt',
        description: 'Đun nóng chảo với dầu ăn. Cho thịt vào xào trên lửa lớn đến khi săn mặt ngoài.',
        time: 5,
        image: '🔥',
      },
      {
        id: 4,
        title: 'Hoàn thành',
        description: 'Cho hành tây vào đảo đều. Nêm nếm lại gia vị. Tắt bếp và dọn ra đĩa.',
        time: 5,
        image: '✨',
      },
    ],
  };

  const step = recipe.steps[currentStep];
  const isLastStep = currentStep === recipe.steps.length - 1;

  const handleNext = () => {
    if (!isLastStep) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete?.();
    }
  };

  const handleAskAI = () => {
    setShowChat(true);
  };

  const sendMessage = () => {
    if (userMessage.trim()) {
      setChatMessages([
        ...chatMessages,
        { type: 'user', text: userMessage },
        { 
          type: 'ai', 
          text: 'Bạn có thể pha xì dầu với chút đường và bột năng để thay thế. Tỉ lệ: 2 thìa xì dầu + 1/2 thìa đường + 1/2 thìa bột năng + 2 thìa nước.' 
        },
      ]);
      setUserMessage('');
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900 z-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 to-accent-600 text-white p-4 pt-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold">{recipe.name}</h1>
          <Badge className="bg-white/20 backdrop-blur text-white border-white/30">
            <ChefHat size={14} className="mr-1" />
            Chế độ nấu ăn
          </Badge>
        </div>
        
        {/* Progress */}
        <div className="flex items-center gap-3 mb-3">
          <div className="flex-1">
            <div className="flex justify-between text-sm mb-1">
              <span>Bước {currentStep + 1}/{recipe.steps.length}</span>
              <span>{step.time} phút</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className="bg-white h-2 rounded-full smooth-transition"
                style={{ width: `${((currentStep + 1) / recipe.steps.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Quick info */}
        <div className="flex items-center gap-4 text-sm opacity-90">
          <span className="flex items-center gap-1">
            <Clock size={14} />
            {recipe.totalTime}p
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Flame size={14} />
            {recipe.calories} kcal
          </span>
          <span>•</span>
          <span>{recipe.servings} người</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="h-[calc(100vh-200px)] overflow-y-auto bg-white">
        <div className="p-6 space-y-6">
          {/* Step Image */}
          <div className="flex justify-center">
            <div className="w-40 h-40 bg-gradient-to-br from-primary-100 to-accent-100 rounded-3xl flex items-center justify-center">
              <span className="text-8xl">{step.image}</span>
            </div>
          </div>

          {/* Step Info */}
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold text-gray-900">
              {step.title}
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed max-w-md mx-auto">
              {step.description}
            </p>
          </div>

          {/* Timer */}
          <Card className="bg-gradient-to-br from-primary-50 to-accent-50 border-2 border-primary-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-primary-500 p-3 rounded-xl">
                  <Clock size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Thời gian ước tính</p>
                  <p className="text-2xl font-bold text-gray-900">{step.time} phút</p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                Đặt hẹn giờ
              </Button>
            </div>
          </Card>

          {/* AI Assistant Button */}
          <button
            onClick={handleAskAI}
            className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full shadow-2xl flex items-center justify-center mx-auto hover:scale-110 smooth-transition"
          >
            <MessageCircle size={28} />
          </button>
          <p className="text-center text-sm text-gray-600">
            Nhấn để hỏi AI trợ lý
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 safe-area-bottom">
        <div className="flex gap-3">
          <Button
            variant="ghost"
            size="lg"
            onClick={() => currentStep > 0 && setCurrentStep(currentStep - 1)}
            disabled={currentStep === 0}
            icon={<ArrowLeft size={20} />}
            className="flex-shrink-0"
          >
            Trước
          </Button>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleNext}
            icon={isLastStep ? <CheckCircle size={20} /> : <ArrowRight size={20} />}
          >
            {isLastStep ? 'Hoàn thành món ăn' : 'Bước tiếp theo'}
          </Button>
        </div>
      </div>

      {/* AI Chat Popup */}
      {showChat && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-end z-50">
          <Card className="w-full rounded-t-3xl p-6 max-h-[70vh] flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="text-2xl">🤖</span>
                AI Trợ lý
              </h3>
              <button
                onClick={() => setShowChat(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-3 mb-4">
              {chatMessages.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600">
                    Hỏi tôi bất cứ điều gì về công thức này!
                  </p>
                  <div className="mt-4 space-y-2">
                    <button 
                      className="block w-full text-left bg-gray-50 p-3 rounded-xl text-sm hover:bg-gray-100 smooth-transition"
                      onClick={() => setUserMessage('Hết dầu hào rồi, thay bằng gì?')}
                    >
                      "Hết dầu hào rồi, thay bằng gì?"
                    </button>
                    <button 
                      className="block w-full text-left bg-gray-50 p-3 rounded-xl text-sm hover:bg-gray-100 smooth-transition"
                      onClick={() => setUserMessage('Làm thế nào để thịt mềm hơn?')}
                    >
                      "Làm thế nào để thịt mềm hơn?"
                    </button>
                  </div>
                </div>
              ) : (
                chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl ${
                        msg.type === 'user'
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Hỏi AI..."
                className="flex-1 px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button
                onClick={sendMessage}
                className="w-12 h-12 bg-primary-500 text-white rounded-2xl flex items-center justify-center hover:bg-primary-600 active:scale-95 smooth-transition"
              >
                ➤
              </button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CookingModeScreen;
