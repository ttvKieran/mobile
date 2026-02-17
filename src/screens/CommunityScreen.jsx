import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, TrendingUp, Users, Award } from 'lucide-react';
import { Card, Badge, Chip } from '../components/UI';
import Header from '../components/Header';

const CommunityScreen = () => {
  const [activeTab, setActiveTab] = useState('discover');

  const posts = [
    {
      id: 1,
      user: { name: 'Mai Anh', avatar: '👩', level: 'Chef Pro' },
      meal: 'Bò xào lúc lắc',
      rating: 5,
      image: '🥩',
      caption: 'Bữa trưa ngon lành! Công thức này quá tuyệt 😍',
      likes: 124,
      comments: 18,
      timeAgo: '2 giờ trước',
      tags: ['Giàu protein', 'Ít dầu mỡ'],
    },
    {
      id: 2,
      user: { name: 'Tuấn Kiệt', avatar: '👨', level: 'Beginner' },
      meal: 'Canh cải thìa',
      rating: 4,
      image: '🥬',
      caption: 'Lần đầu nấu canh, hơi nhạt nhưng ổn nha 😅',
      likes: 45,
      comments: 7,
      timeAgo: '5 giờ trước',
      tags: ['Eat Clean', 'Dễ làm'],
    },
    {
      id: 3,
      user: { name: 'Phương Linh', avatar: '👩‍🦰', level: 'Master Chef' },
      meal: 'Gà nướng mật ong',
      rating: 5,
      image: '🍗',
      caption: 'Bí quyết: ướp qua đêm và nướng lửa vừa 👌',
      likes: 256,
      comments: 34,
      timeAgo: '1 ngày trước',
      tags: ['Cuối tuần', 'Gia đình'],
    },
  ];

  const challenges = [
    { id: 1, title: 'Tuần không lãng phí', participants: 234, reward: '🏆', daysLeft: 3 },
    { id: 2, title: 'Ăn chay 7 ngày', participants: 156, reward: '🥗', daysLeft: 5 },
    { id: 3, title: 'Master Chef tháng 2', participants: 567, reward: '⭐', daysLeft: 10 },
  ];

  const topUsers = [
    { rank: 1, name: 'Phương Linh', points: 1250, avatar: '👩‍🦰', badge: '🥇' },
    { rank: 2, name: 'Minh Đức', points: 1180, avatar: '👨‍🍳', badge: '🥈' },
    { rank: 3, name: 'Thu Hà', points: 1050, avatar: '👩', badge: '🥉' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pb-20">
      <Header title="Cộng đồng" />

      {/* Tabs */}
      <div className="px-4 py-3 bg-white border-b border-gray-200 sticky top-14 z-10">
        <div className="flex gap-2">
          {[
            { id: 'discover', label: 'Khám phá', icon: '🔥' },
            { id: 'challenges', label: 'Thử thách', icon: '🏆' },
            { id: 'leaderboard', label: 'Bảng xếp hạng', icon: '👑' },
          ].map((tab) => (
            <Chip
              key={tab.id}
              selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="mr-1">{tab.icon}</span>
              {tab.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Discover Tab */}
      {activeTab === 'discover' && (
        <div className="p-4 space-y-4">
          {/* Stats Banner */}
          <Card className="bg-gradient-to-r from-primary-500 to-accent-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Cộng đồng FreshAI</p>
                <p className="text-3xl font-bold">15,234</p>
                <p className="text-sm opacity-90">thành viên tích cực</p>
              </div>
              <Users size={48} className="opacity-50" />
            </div>
          </Card>

          {/* Posts */}
          <div className="space-y-4">
            {posts.map((post) => (
              <Card key={post.id} noPadding>
                {/* Header */}
                <div className="p-4 flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-accent-100 rounded-full flex items-center justify-center text-2xl">
                    {post.user.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{post.user.name}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="primary" className="text-xs">
                        {post.user.level}
                      </Badge>
                      <span className="text-xs text-gray-500">{post.timeAgo}</span>
                    </div>
                  </div>
                </div>

                {/* Image/Meal */}
                <div className="bg-gradient-to-br from-primary-50 to-accent-50 aspect-square flex items-center justify-center">
                  <span className="text-9xl">{post.image}</span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-gray-900 text-lg">{post.meal}</h3>
                    <div className="flex">
                      {Array.from({ length: post.rating }).map((_, idx) => (
                        <span key={idx} className="text-amber-400 text-sm">★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-3">{post.caption}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag, idx) => (
                      <Badge key={idx} variant="default" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-6 pt-3 border-t border-gray-100">
                    <button className="flex items-center gap-2 text-gray-600 hover:text-red-500 smooth-transition">
                      <Heart size={20} />
                      <span className="font-medium">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-600 hover:text-primary-500 smooth-transition">
                      <MessageCircle size={20} />
                      <span className="font-medium">{post.comments}</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-600 hover:text-accent-500 smooth-transition ml-auto">
                      <Share2 size={20} />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Challenges Tab */}
      {activeTab === 'challenges' && (
        <div className="p-4 space-y-4">
          <Card className="bg-gradient-to-br from-accent-50 to-amber-50 border border-accent-200">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">🎯</span>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Thử thách tháng này</h3>
                <p className="text-sm text-gray-600">Tham gia để nhận phần thưởng!</p>
              </div>
            </div>
          </Card>

          {challenges.map((challenge) => (
            <Card key={challenge.id} className="hover:shadow-lg smooth-transition cursor-pointer">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0">
                  {challenge.reward}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-lg mb-2">
                    {challenge.title}
                  </h3>
                  <div className="flex items-center gap-3 text-sm text-gray-600 mb-3">
                    <span className="flex items-center gap-1">
                      <Users size={14} />
                      {challenge.participants} người tham gia
                    </span>
                    <span>•</span>
                    <span>Còn {challenge.daysLeft} ngày</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full"
                      style={{ width: `${(challenge.participants / 1000) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Leaderboard Tab */}
      {activeTab === 'leaderboard' && (
        <div className="p-4 space-y-4">
          {/* Your Rank */}
          <Card className="bg-gradient-to-br from-primary-500 to-accent-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Hạng của bạn</p>
                <p className="text-4xl font-bold">#24</p>
                <p className="text-sm opacity-90 mt-1">450 điểm</p>
              </div>
              <div className="text-6xl opacity-50">
                <TrendingUp size={48} />
              </div>
            </div>
          </Card>

          {/* Top 3 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
              <Award className="text-amber-500" size={24} />
              Top Chef tháng này
            </h3>
            <div className="space-y-4">
              {topUsers.map((user) => (
                <div 
                  key={user.rank}
                  className={`flex items-center gap-4 p-4 rounded-2xl ${
                    user.rank === 1 
                      ? 'bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-200' 
                      : 'bg-gray-50'
                  }`}
                >
                  <div className="text-3xl">{user.badge}</div>
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-accent-100 rounded-full flex items-center justify-center text-2xl">
                    {user.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-600">{user.points} điểm</p>
                  </div>
                  <div className={`text-2xl font-bold ${
                    user.rank === 1 ? 'text-amber-600' : 'text-gray-600'
                  }`}>
                    #{user.rank}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* How to earn points */}
          <Card className="bg-primary-50 border border-primary-200">
            <h4 className="font-semibold text-gray-900 mb-3">Cách kiếm điểm</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {[
                { action: 'Nấu và hoàn thành món ăn', points: 10 },
                { action: 'Chia sẻ món ăn lên cộng đồng', points: 15 },
                { action: 'Không lãng phí thực phẩm', points: 20 },
                { action: 'Hoàn thành thử thách', points: 50 },
              ].map((item, idx) => (
                <li key={idx} className="flex items-center justify-between">
                  <span>• {item.action}</span>
                  <Badge variant="primary" className="text-xs">+{item.points}</Badge>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CommunityScreen;
