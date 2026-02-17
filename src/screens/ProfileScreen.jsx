import React from 'react';
import { User, Settings, Bell, Shield, HelpCircle, LogOut, ChevronRight, Award, TrendingUp } from 'lucide-react';
import { Card, Badge, Button } from '../components/UI';
import Header from '../components/Header';

const ProfileScreen = ({ onViewSummary }) => {
  const user = {
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@gmail.com',
    avatar: '👨',
    level: 'Master Chef',
    points: 450,
    streak: 7,
    mealsCooked: 142,
    wasteReduction: 85,
  };

  const menuItems = [
    {
      section: 'Tài khoản',
      items: [
        { icon: User, label: 'Thông tin cá nhân', badge: null },
        { icon: Settings, label: 'Cài đặt', badge: null },
        { icon: Bell, label: 'Thông báo', badge: '3' },
        { icon: Shield, label: 'Quyền riêng tư', badge: null },
      ],
    },
    {
      section: 'Gia đình',
      items: [
        { icon: User, label: 'Nhà chung của tôi', badge: '4 thành viên' },
        { icon: User, label: 'Mời thêm thành viên', badge: null },
      ],
    },
    {
      section: 'Hỗ trợ',
      items: [
        { icon: HelpCircle, label: 'Trung tâm trợ giúp', badge: null },
        { icon: User, label: 'Liên hệ hỗ trợ', badge: null },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pb-20">
      <Header title="Cá nhân" />

      <div className="p-4 space-y-4">
        {/* Profile Header */}
        <Card className="bg-gradient-to-br from-primary-500 to-accent-500 text-white">
          <div className="flex items-start gap-4">
            <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-4xl border-4 border-white/30">
              {user.avatar}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
              <p className="text-sm opacity-90 mb-3">{user.email}</p>
              <Badge className="bg-white/20 backdrop-blur text-white border-white/30">
                <Award size={14} className="mr-1" />
                {user.level}
              </Badge>
            </div>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="text-center">
            <div className="text-3xl mb-2">🔥</div>
            <p className="text-2xl font-bold text-gray-900">{user.streak}</p>
            <p className="text-xs text-gray-600">Ngày liên tục</p>
          </Card>
          <Card className="text-center">
            <div className="text-3xl mb-2">🍳</div>
            <p className="text-2xl font-bold text-gray-900">{user.mealsCooked}</p>
            <p className="text-xs text-gray-600">Món đã nấu</p>
          </Card>
          <Card className="text-center">
            <div className="text-3xl mb-2">♻️</div>
            <p className="text-2xl font-bold text-primary-600">{user.wasteReduction}%</p>
            <p className="text-xs text-gray-600">Giảm lãng phí</p>
          </Card>
        </div>

        {/* Weekly Summary CTA */}
        <Card 
          className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 cursor-pointer hover:shadow-lg smooth-transition"
          onClick={onViewSummary}
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-2xl">
              📊
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">
                Tổng kết tuần
              </h3>
              <p className="text-sm text-gray-600">
                Xem báo cáo hoạt động của bạn
              </p>
            </div>
            <ChevronRight className="text-gray-400" />
          </div>
        </Card>

        {/* Points & Progress */}
        <Card className="bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Điểm tích lũy</p>
              <p className="text-3xl font-bold text-gray-900">{user.points}</p>
            </div>
            <TrendingUp className="text-primary-600" size={32} />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tiến độ đến cấp tiếp theo</span>
              <span className="font-semibold text-gray-900">50/500</span>
            </div>
            <div className="w-full bg-white rounded-full h-3 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-primary-500 to-accent-500 h-3 rounded-full"
                style={{ width: '10%' }}
              />
            </div>
          </div>
        </Card>

        {/* Menu Sections */}
        {menuItems.map((section, idx) => (
          <div key={idx}>
            <h3 className="text-sm font-semibold text-gray-700 mb-2 px-2">
              {section.section}
            </h3>
            <Card noPadding>
              {section.items.map((item, itemIdx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={itemIdx}
                    className={`w-full flex items-center gap-3 p-4 hover:bg-gray-50 smooth-transition ${
                      itemIdx !== section.items.length - 1 ? 'border-b border-gray-100' : ''
                    }`}
                  >
                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                      <Icon size={20} className="text-gray-600" />
                    </div>
                    <span className="flex-1 text-left font-medium text-gray-900">
                      {item.label}
                    </span>
                    {item.badge && (
                      <Badge variant="default" className="text-xs">
                        {item.badge}
                      </Badge>
                    )}
                    <ChevronRight size={20} className="text-gray-400" />
                  </button>
                );
              })}
            </Card>
          </div>
        ))}

        {/* Logout */}
        <Button
          variant="ghost"
          size="lg"
          fullWidth
          icon={<LogOut size={20} />}
          className="text-red-600 hover:bg-red-50"
        >
          Đăng xuất
        </Button>

        {/* Version */}
        <p className="text-center text-xs text-gray-400 pt-4">
          FreshAI v1.0.0 • Made with ❤️ in Vietnam
        </p>
      </div>
    </div>
  );
};

export default ProfileScreen;
