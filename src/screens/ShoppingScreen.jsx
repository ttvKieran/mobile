import React, { useState } from 'react';
import { ShoppingCart, Check, Plus, WifiOff, CheckCircle, MapPin } from 'lucide-react';
import { Card, Badge, Button, Input } from '../components/UI';
import Header from '../components/Header';

const ShoppingScreen = () => {
  const [items, setItems] = useState([
    { id: 1, name: 'Ớt chuông', quantity: '2 quả', category: 'Rau củ', checked: false, addedFrom: 'Kế hoạch' },
    { id: 2, name: 'Hành tây', quantity: '500g', category: 'Rau củ', checked: false, addedFrom: 'Kế hoạch' },
    { id: 3, name: 'Sữa tươi', quantity: '1 hộp', category: 'Sữa', checked: true, addedFrom: 'Tự động' },
    { id: 4, name: 'Thịt gà', quantity: '500g', category: 'Protein', checked: false, addedFrom: 'Thủ công' },
    { id: 5, name: 'Gạo', quantity: '2kg', category: 'Ngũ cốc', checked: false, addedFrom: 'Tự động' },
  ]);
  const [newItem, setNewItem] = useState('');
  const [isOffline, setIsOffline] = useState(false);

  const toggleItem = (id) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newChecked = !item.checked;
        // Simulate auto-adding to storage
        if (newChecked) {
          setTimeout(() => {
            // Show notification: "Đã thêm vào kho"
          }, 500);
        }
        return { ...item, checked: newChecked };
      }
      return item;
    }));
  };

  const addItem = () => {
    if (newItem.trim()) {
      setItems([
        {
          id: Date.now(),
          name: newItem,
          quantity: '1',
          category: 'Khác',
          checked: false,
          addedFrom: 'Thủ công',
        },
        ...items,
      ]);
      setNewItem('');
    }
  };

  const checkedCount = items.filter(item => item.checked).length;
  const totalCount = items.length;
  const progress = totalCount > 0 ? (checkedCount / totalCount) * 100 : 0;

  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pb-20">
      <Header title="Mua sắm" />

      {/* Offline indicator */}
      {isOffline && (
        <div className="mx-4 mt-4">
          <Card className="bg-amber-50 border border-amber-200">
            <div className="flex items-center gap-2">
              <WifiOff size={20} className="text-amber-600" />
              <span className="text-sm text-amber-800">
                Đang lưu ngoại tuyến...
              </span>
            </div>
          </Card>
        </div>
      )}

      {/* Progress */}
      <div className="p-4">
        <Card className="bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-200">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm text-gray-600">Tiến độ mua sắm</p>
              <p className="text-2xl font-bold text-gray-900">
                {checkedCount}/{totalCount}
              </p>
            </div>
            {progress === 100 && (
              <div className="bg-green-100 p-3 rounded-full">
                <CheckCircle className="text-green-600" size={32} />
              </div>
            )}
          </div>
          <div className="w-full bg-white rounded-full h-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-primary-500 to-accent-500 h-full smooth-transition"
              style={{ width: `${progress}%` }}
            />
          </div>
        </Card>
      </div>

      {/* Add new item */}
      <div className="px-4 pb-4">
        <div className="flex gap-2">
          <Input
            placeholder="Thêm món hàng..."
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addItem()}
            icon={<ShoppingCart size={20} />}
          />
          <button
            onClick={addItem}
            className="w-12 h-12 bg-primary-500 text-white rounded-2xl flex items-center justify-center hover:bg-primary-600 active:scale-95 smooth-transition"
          >
            <Plus size={24} />
          </button>
        </div>
      </div>

      {/* Nearby stores suggestion */}
      <div className="px-4 pb-4">
        <Card className="bg-blue-50 border border-blue-200">
          <div className="flex items-start gap-3">
            <MapPin size={20} className="text-blue-600 mt-1" />
            <div>
              <p className="font-semibold text-blue-900">Siêu thị gần bạn</p>
              <p className="text-sm text-blue-700 mt-1">
                VinMart - 1.2km • Mở cửa đến 22:00
              </p>
              <button className="text-sm text-blue-600 font-medium mt-2 hover:underline">
                Xem chỉ đường →
              </button>
            </div>
          </div>
        </Card>
      </div>

      {/* Shopping List */}
      <div className="px-4 space-y-4">
        {Object.entries(groupedItems).map(([category, categoryItems]) => (
          <div key={category}>
            <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              {category}
              <Badge variant="default" className="text-xs">
                {categoryItems.length}
              </Badge>
            </h3>
            <div className="space-y-2">
              {categoryItems.map((item) => (
                <Card 
                  key={item.id}
                  className={`cursor-pointer smooth-transition ${
                    item.checked 
                      ? 'bg-gray-50 opacity-60' 
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => toggleItem(item.id)}
                >
                  <div className="flex items-center gap-3">
                    {/* Checkbox */}
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center smooth-transition ${
                      item.checked 
                        ? 'bg-primary-500 border-primary-500' 
                        : 'border-gray-300'
                    }`}>
                      {item.checked && (
                        <Check size={16} className="text-white" strokeWidth={3} />
                      )}
                    </div>

                    {/* Item info */}
                    <div className="flex-1">
                      <p className={`font-medium ${
                        item.checked 
                          ? 'text-gray-500 line-through' 
                          : 'text-gray-900'
                      }`}>
                        {item.name}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-gray-600">
                          {item.quantity}
                        </span>
                        <Badge variant="default" className="text-xs">
                          {item.addedFrom}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      {progress === 100 && (
        <div className="fixed bottom-20 left-0 right-0 p-4 max-w-mobile mx-auto">
          <Card className="bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-2xl">
            <div className="text-center mb-4">
              <p className="font-bold text-lg">Đã hoàn thành! 🎉</p>
              <p className="text-sm opacity-90">Tất cả món hàng đã được thêm vào kho</p>
            </div>
            <Button variant="primary" fullWidth className="bg-white text-primary-600 hover:bg-gray-50">
              Xem kho của bạn
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ShoppingScreen;
