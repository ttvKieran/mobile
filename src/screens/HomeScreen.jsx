import React, { useState } from 'react';
import { AlertCircle, Clock, Users, ChefHat, Sparkles, TrendingUp } from 'lucide-react';
import { Card, Badge, Button, Chip } from '../components/UI';
import Header from '../components/Header';

const HomeScreen = ({ onNavigate }) => {
  const [selectedMeal, setSelectedMeal] = useState(null);

  const urgentAlert = {
    food: 'Thịt bò',
    expiryDays: 0,
    suggestedMeal: 'Bò xào lúc lắc',
    mealTime: 'trưa',
  };

  const availableIngredients = [
    'Thịt bò', 'Trứng', 'Bắp cải', 'Cà chua', 'Hành tây', 'Tỏi'
  ];

  const mealSuggestions = [
    {
      id: 1,
      name: 'Bò xào lúc lắc',
      image: '🥩',
      cookTime: 30,
      difficulty: 'Trung bình',
      calories: 450,
      ingredients: ['Thịt bò', 'Hành tây', 'Tỏi'],
      tags: ['Không đậu phộng', 'Giàu protein'],
      matchScore: 95,
    },
    {
      id: 2,
      name: 'Trứng chiên cà chua',
      image: '🍳',
      cookTime: 15,
      difficulty: 'Dễ',
      calories: 280,
      ingredients: ['Trứng', 'Cà chua', 'Hành lá'],
      tags: ['Nhanh', 'Eat Clean'],
      matchScore: 88,
    },
    {
      id: 3,
      name: 'Bắp cải xào thịt',
      image: '🥬',
      cookTime: 20,
      difficulty: 'Dễ',
      calories: 320,
      ingredients: ['Bắp cải', 'Thịt bò', 'Tỏi'],
      tags: ['Ít dầu mỡ', 'Rau củ'],
      matchScore: 85,
    },
  ];

  const stats = {
    caloriesConsumed: 1200,
    caloriesTarget: 1800,
    mealsToday: 2,
    expiringItems: 3,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pb-20">
      {/* Header with greeting */}
      <div className="bg-gradient-to-br from-primary-500 to-accent-500 text-white p-6 pt-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm opacity-90">Chào buổi sáng ☀️</p>
            <h1 className="text-2xl font-bold mt-1">Hôm nay ăn gì?</h1>
          </div>
          <button className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
            <Sparkles size={24} />
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/10 backdrop-blur rounded-2xl p-3">
            <p className="text-sm opacity-90">Bữa ăn hôm nay</p>
            <p className="text-2xl font-bold">{stats.mealsToday}/3</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-2xl p-3">
            <p className="text-sm opacity-90">Calo còn lại</p>
            <p className="text-2xl font-bold">{stats.caloriesTarget - stats.caloriesConsumed}</p>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-4 space-y-4">
        {/* Urgent Alert */}
        <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200">
          <div className="flex items-start gap-3">
            <div className="bg-red-100 p-2 rounded-xl">
              <AlertCircle className="text-red-600" size={24} />
            </div>
            <div className="flex-1">
              <p className="font-bold text-red-900 text-lg">
                {urgentAlert.food} hết hạn hôm nay!
              </p>
              <p className="text-red-700 mt-1">
                Nấu <strong>{urgentAlert.suggestedMeal}</strong> cho bữa {urgentAlert.mealTime} nhé?
              </p>
            </div>
          </div>
          <Button 
            variant="accent" 
            size="sm" 
            fullWidth
            className="mt-3"
            onClick={() => setSelectedMeal(1)}
          >
            Xem gợi ý
          </Button>
        </Card>

        {/* Available Ingredients */}
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Nguyên liệu đang có ({availableIngredients.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {availableIngredients.map((ingredient, idx) => (
              <Chip key={idx} selected={false}>
                {ingredient}
              </Chip>
            ))}
          </div>
        </div>

        {/* AI Suggestions */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <ChefHat size={20} className="text-primary-600" />
              AI gợi ý cho bạn
            </h3>
            <Badge variant="primary" className="text-xs">
              <TrendingUp size={12} className="mr-1" />
              95% phù hợp
            </Badge>
          </div>

          <div className="space-y-3">
            {mealSuggestions.map((meal) => (
              <Card 
                key={meal.id}
                className={`cursor-pointer hover:shadow-lg smooth-transition ${
                  selectedMeal === meal.id ? 'ring-2 ring-primary-500' : ''
                }`}
                onClick={() => setSelectedMeal(meal.id)}
              >
                <div className="flex gap-4">
                  {/* Image */}
                  <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl flex items-center justify-center text-5xl flex-shrink-0">
                    {meal.image}
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-lg mb-2">
                      {meal.name}
                    </h4>
                    
                    <div className="flex items-center gap-3 text-sm text-gray-600 mb-2">
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {meal.cookTime}p
                      </span>
                      <span>•</span>
                      <span>{meal.difficulty}</span>
                      <span>•</span>
                      <span>{meal.calories} kcal</span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {meal.tags.map((tag, idx) => (
                        <Badge key={idx} variant="success" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Ingredients */}
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500 mb-2">Nguyên liệu cần:</p>
                  <div className="flex flex-wrap gap-1">
                    {meal.ingredients.map((ing, idx) => (
                      <span 
                        key={idx}
                        className="inline-flex items-center px-2 py-1 bg-primary-50 text-primary-700 rounded-lg text-xs"
                      >
                        ✓ {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <Button variant="outline" size="sm">
                    Chi tiết
                  </Button>
                  <Button 
                    variant="primary" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate?.('plan');
                    }}
                  >
                    Lên lịch trưa nay
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Health Tip */}
        <Card className="bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-200">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <p className="font-semibold text-gray-900">Mẹo hôm nay</p>
              <p className="text-sm text-gray-700 mt-1">
                Bổ sung thêm rau xanh để cân bằng dinh dưỡng. Bạn nên ăn thêm 200g rau trong ngày.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default HomeScreen;
