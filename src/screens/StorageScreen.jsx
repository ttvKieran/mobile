import React, { useState } from 'react';
import { Package, Search, Plus, Clock, AlertCircle, Milk, Beef, Carrot } from 'lucide-react';
import { Card, Badge, Chip, Input } from '../components/UI';
import Header from '../components/Header';

const StorageScreen = ({ onScan }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'Tất cả', icon: '📦' },
    { id: 'protein', label: 'Protein', icon: '🥩' },
    { id: 'vegetable', label: 'Rau củ', icon: '🥬' },
    { id: 'dairy', label: 'Sữa & Trứng', icon: '🥛' },
    { id: 'fruit', label: 'Hoa quả', icon: '🍎' },
    { id: 'grain', label: 'Ngũ cốc', icon: '🌾' },
  ];

  const storageItems = [
    {
      id: 1,
      name: 'Thịt bò',
      category: 'protein',
      quantity: '500g',
      expiryDays: 0,
      location: 'Ngăn đông',
      addedDate: '15/02/2026',
      isOldest: true,
    },
    {
      id: 2,
      name: 'Trứng gà',
      category: 'dairy',
      quantity: '10 quả',
      expiryDays: 5,
      location: 'Ngăn mát',
      addedDate: '12/02/2026',
    },
    {
      id: 3,
      name: 'Bắp cải',
      category: 'vegetable',
      quantity: '1 bắp',
      expiryDays: 3,
      location: 'Ngăn rau',
      addedDate: '14/02/2026',
    },
    {
      id: 4,
      name: 'Sữa tươi',
      category: 'dairy',
      quantity: '1 hộp',
      expiryDays: 2,
      location: 'Ngăn mát',
      addedDate: '15/02/2026',
    },
    {
      id: 5,
      name: 'Cà chua',
      category: 'vegetable',
      quantity: '6 quả',
      expiryDays: 4,
      location: 'Ngăn rau',
      addedDate: '13/02/2026',
    },
    {
      id: 6,
      name: 'Ức gà',
      category: 'protein',
      quantity: '300g',
      expiryDays: 1,
      location: 'Ngăn đông',
      addedDate: '16/02/2026',
    },
  ];

  const getExpiryColor = (days) => {
    if (days === 0) return 'danger';
    if (days <= 2) return 'warning';
    return 'success';
  };

  const getExpiryText = (days) => {
    if (days === 0) return 'Hết hạn hôm nay';
    if (days === 1) return 'Còn 1 ngày';
    return `Còn ${days} ngày`;
  };

  const filteredItems = storageItems.filter(item => {
    const matchCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const stats = {
    total: storageItems.length,
    expiringSoon: storageItems.filter(item => item.expiryDays <= 2).length,
    categories: [...new Set(storageItems.map(item => item.category))].length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex flex-col pb-20">
      <Header title="Kho" />

      {/* Stats */}
      <div className="p-4 grid grid-cols-3 gap-3">
        <Card className="text-center">
          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
          <p className="text-xs text-gray-600 mt-1">Tổng món</p>
        </Card>
        <Card className="text-center">
          <p className="text-2xl font-bold text-red-600">{stats.expiringSoon}</p>
          <p className="text-xs text-gray-600 mt-1">Sắp hết hạn</p>
        </Card>
        <Card className="text-center">
          <p className="text-2xl font-bold text-primary-600">{stats.categories}</p>
          <p className="text-xs text-gray-600 mt-1">Danh mục</p>
        </Card>
      </div>

      {/* Search */}
      <div className="px-4 py-2">
        <Input
          placeholder="Tìm kiếm thực phẩm..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          icon={<Search size={20} />}
        />
      </div>

      {/* Categories */}
      <div className="px-4 py-3 overflow-x-auto">
        <div className="flex gap-2">
          {categories.map((cat) => (
            <Chip
              key={cat.id}
              selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span className="mr-1">{cat.icon}</span>
              {cat.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Warning Banner */}
      {stats.expiringSoon > 0 && (
        <div className="mx-4 mb-4">
          <Card className="bg-red-50 border border-red-200">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
              <div className="flex-1">
                <p className="font-semibold text-red-900">
                  {stats.expiringSoon} món sắp hết hạn!
                </p>
                <p className="text-sm text-red-700 mt-1">
                  Hãy nấu ngay để tránh lãng phí nhé
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Items List */}
      <div className="flex-1 px-4 space-y-3 pb-4">
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Package size={64} className="text-gray-300 mb-4" />
            <p className="text-gray-600 font-medium">
              {searchQuery ? 'Không tìm thấy kết quả' : 'Chưa có thực phẩm nào'}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Thêm thực phẩm bằng cách quét hoặc nhập thủ công
            </p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <Card key={item.id} className="relative overflow-hidden">
              {item.isOldest && (
                <div className="absolute top-2 right-2">
                  <Badge variant="warning" className="text-xs">
                    Lô cũ nhất
                  </Badge>
                </div>
              )}
              
              <div className="flex items-start gap-3">
                {/* Icon based on category */}
                <div className={`p-3 rounded-xl ${
                  item.category === 'protein' ? 'bg-red-50' :
                  item.category === 'vegetable' ? 'bg-green-50' :
                  item.category === 'dairy' ? 'bg-blue-50' : 'bg-gray-50'
                }`}>
                  {item.category === 'protein' && <Beef size={24} className="text-red-500" />}
                  {item.category === 'vegetable' && <Carrot size={24} className="text-green-500" />}
                  {item.category === 'dairy' && <Milk size={24} className="text-blue-500" />}
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{item.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-gray-600">{item.quantity}</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-sm text-gray-500">{item.location}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant={getExpiryColor(item.expiryDays)} className="text-xs">
                      <Clock size={12} className="mr-1" />
                      {getExpiryText(item.expiryDays)}
                    </Badge>
                    <span className="text-xs text-gray-400">
                      Thêm: {item.addedDate}
                    </span>
                  </div>
                </div>
              </div>

              {/* Expiry Progress Bar */}
              <div className="mt-3 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${
                    item.expiryDays === 0 ? 'bg-red-500' :
                    item.expiryDays <= 2 ? 'bg-amber-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${Math.max(10, (item.expiryDays / 7) * 100)}%` }}
                />
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Floating Add Button */}
      <button
        onClick={onScan}
        className="fixed bottom-24 right-4 w-14 h-14 bg-gradient-to-br from-primary-500 to-accent-500 text-white rounded-full shadow-2xl flex items-center justify-center active:scale-95 smooth-transition z-10"
      >
        <Plus size={28} strokeWidth={2.5} />
      </button>
    </div>
  );
};

export default StorageScreen;
