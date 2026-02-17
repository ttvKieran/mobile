import React, { useState } from 'react';
import { Calendar, Plus, ChevronLeft, ChevronRight, Clock, Users } from 'lucide-react';
import { Card, Badge, Button, Chip } from '../components/UI';
import Header from '../components/Header';

const PlanScreen = () => {
  const [currentWeek, setCurrentWeek] = useState(0);
  const [showMissingPopup, setShowMissingPopup] = useState(null);

  const daysOfWeek = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const today = new Date();
  
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(date.getDate() - today.getDay() + i + (currentWeek * 7));
    return {
      day: daysOfWeek[i],
      date: date.getDate(),
      month: date.getMonth() + 1,
      isToday: currentWeek === 0 && i === today.getDay(),
    };
  });

  const mealPlan = {
    1: { // Monday
      breakfast: null,
      lunch: { name: 'Bò xào lúc lắc', time: '12:00', status: 'scheduled' },
      dinner: { name: 'Cơm gà', time: '18:30', status: 'scheduled' },
    },
    2: { // Tuesday
      breakfast: { name: 'Trứng chiên', time: '07:00', status: 'completed' },
      lunch: null,
      dinner: { name: 'Canh bắp cải', time: '19:00', status: 'scheduled' },
    },
    3: { // Wednesday
      breakfast: null,
      lunch: null,
      dinner: null,
    },
  };

  const suggestedMeals = [
    { id: 1, name: 'Cá kho', time: 25, icon: '🐟' },
    { id: 2, name: 'Rau xào', time: 15, icon: '🥬' },
    { id: 3, name: 'Phở bò', time: 45, icon: '🍜' },
  ];

  const handleAddMeal = (dayIndex, mealType, meal) => {
    // Check for missing ingredients
    if (Math.random() > 0.5) {
      setShowMissingPopup({
        meal: meal.name,
        missing: ['Ớt chuông', 'Hành tây'],
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pb-20">
      <Header title="Kế hoạch tuần" />

      {/* Week Navigator */}
      <div className="p-4 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setCurrentWeek(currentWeek - 1)}
            className="p-2 hover:bg-gray-100 rounded-full smooth-transition"
          >
            <ChevronLeft size={20} />
          </button>
          <h3 className="font-semibold text-gray-900">
            {currentWeek === 0 ? 'Tuần này' : 
             currentWeek > 0 ? `${currentWeek} tuần sau` : 
             `${Math.abs(currentWeek)} tuần trước`}
          </h3>
          <button
            onClick={() => setCurrentWeek(currentWeek + 1)}
            className="p-2 hover:bg-gray-100 rounded-full smooth-transition"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((day, idx) => (
            <button
              key={idx}
              className={`flex flex-col items-center py-2 rounded-xl smooth-transition ${
                day.isToday 
                  ? 'bg-primary-500 text-white' 
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span className="text-xs font-medium">{day.day}</span>
              <span className="text-lg font-bold mt-1">{day.date}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="text-center p-3">
            <p className="text-xs text-gray-600">Đã lên lịch</p>
            <p className="text-xl font-bold text-primary-600">12</p>
          </Card>
          <Card className="text-center p-3">
            <p className="text-xs text-gray-600">Đã nấu</p>
            <p className="text-xl font-bold text-green-600">8</p>
          </Card>
          <Card className="text-center p-3">
            <p className="text-xs text-gray-600">Tiết kiệm</p>
            <p className="text-xl font-bold text-accent-600">250k</p>
          </Card>
        </div>

        {/* Today's Meals */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-3">
            Hôm nay - {weekDays[today.getDay()].date}/{weekDays[today.getDay()].month}
          </h3>

          <div className="space-y-3">
            {['breakfast', 'lunch', 'dinner'].map((mealType) => {
              const mealTypeNames = {
                breakfast: 'Sáng',
                lunch: 'Trưa',
                dinner: 'Tối',
              };

              const meal = mealPlan[today.getDay()]?.[mealType];

              return (
                <Card key={mealType} className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">
                          {mealType === 'breakfast' ? '🌅' : 
                           mealType === 'lunch' ? '☀️' : '🌙'}
                        </span>
                        <h4 className="font-semibold text-gray-900">
                          {mealTypeNames[mealType]}
                        </h4>
                      </div>

                      {meal ? (
                        <div>
                          <p className="font-medium text-gray-900">{meal.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge 
                              variant={meal.status === 'completed' ? 'success' : 'primary'}
                              className="text-xs"
                            >
                              <Clock size={12} className="mr-1" />
                              {meal.time}
                            </Badge>
                            {meal.status === 'completed' && (
                              <span className="text-xs text-green-600">✓ Đã hoàn thành</span>
                            )}
                          </div>
                        </div>
                      ) : (
                        <p className="text-gray-500 text-sm">Chưa có kế hoạch</p>
                      )}
                    </div>

                    <button 
                      className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center hover:bg-primary-100 smooth-transition"
                      onClick={() => {/* Add meal */}}
                    >
                      <Plus size={20} className="text-primary-600" />
                    </button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Suggested Meals */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
            <span>✨</span>
            AI gợi ý thêm
          </h3>

          <div className="space-y-2">
            {suggestedMeals.map((meal) => (
              <Card 
                key={meal.id}
                className="flex items-center gap-3 cursor-pointer hover:shadow-md smooth-transition"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-accent-100 rounded-xl flex items-center justify-center text-2xl">
                  {meal.icon}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{meal.name}</p>
                  <p className="text-xs text-gray-600">{meal.time} phút</p>
                </div>
                <button 
                  className="text-primary-600 hover:text-primary-700 font-medium text-sm"
                  onClick={() => handleAddMeal(today.getDay(), 'lunch', meal)}
                >
                  Thêm vào lịch
                </button>
              </Card>
            ))}
          </div>
        </div>

        {/* Weekly Goals */}
        <Card className="bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-200">
          <h4 className="font-semibold text-gray-900 mb-2">Mục tiêu tuần</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-700">Tự nấu ít nhất 5 bữa</span>
              <span className="font-semibold text-primary-600">3/5</span>
            </div>
            <div className="w-full bg-white rounded-full h-2">
              <div className="bg-primary-500 h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>
        </Card>
      </div>

      {/* Missing Ingredients Popup */}
      {showMissingPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50 animate-fade-in">
          <Card className="w-full max-w-mobile rounded-t-3xl p-6 animate-slide-up">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Thiếu nguyên liệu
            </h3>
            <p className="text-gray-600 mb-4">
              Món <strong>{showMissingPopup.meal}</strong> cần thêm:
            </p>
            <div className="space-y-2 mb-6">
              {showMissingPopup.missing.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between bg-gray-50 p-3 rounded-xl">
                  <span className="text-gray-900">{item}</span>
                  <Badge variant="warning">Thiếu</Badge>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Thêm vào danh sách mua sắm?
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="ghost" 
                onClick={() => setShowMissingPopup(null)}
              >
                Bỏ qua
              </Button>
              <Button 
                variant="primary"
                onClick={() => {
                  setShowMissingPopup(null);
                  // Add to shopping list
                }}
              >
                Thêm vào danh sách
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default PlanScreen;
