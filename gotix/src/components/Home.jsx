import React, { useState, useEffect } from 'react';
import { Search, Calendar, MapPin, Star, TrendingUp, Film, Bus, Music, ChevronRight, Clock, Heart, User, LogIn } from 'lucide-react';
import Login from './Login';
import Register from './Register';
import { useNavigate } from 'react-router-dom';

export default function GoTixHome() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Check if user is logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const categories = [
    { id: 'all', name: 'Tất cả', icon: TrendingUp },
    { id: 'movie', name: 'Phim', icon: Film },
    { id: 'transport', name: 'Xe khách', icon: Bus },
    { id: 'concert', name: 'Sự kiện', icon: Music }
  ];

  const featuredEvents = [
    {
      id: 1,
      title: 'Oppenheimer',
      category: 'movie',
      image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=500&fit=crop',
      price: '80.000đ',
      rating: 4.8,
      location: 'CGV Vincom',
      time: 'Hôm nay, 19:30'
    },
    {
      id: 2,
      title: 'Hà Nội - Sapa',
      category: 'transport',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=500&fit=crop',
      price: '350.000đ',
      rating: 4.6,
      location: 'Bến xe Mỹ Đình',
      time: 'Mai, 06:00'
    },
    {
      id: 3,
      title: 'Sơn Tùng M-TP Concert',
      category: 'concert',
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=500&fit=crop',
      price: '1.200.000đ',
      rating: 4.9,
      location: 'Mỹ Đình Stadium',
      time: '15/02, 20:00'
    },
    {
      id: 4,
      title: 'Mai',
      category: 'movie',
      image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&h=500&fit=crop',
      price: '75.000đ',
      rating: 4.7,
      location: 'Lotte Cinema',
      time: 'Hôm nay, 21:00'
    }
  ];

  const popularRoutes = [
    { from: 'Hà Nội', to: 'Đà Nẵng', price: '420.000đ' },
    { from: 'TP.HCM', to: 'Đà Lạt', price: '280.000đ' },
    { from: 'Hà Nội', to: 'Hải Phòng', price: '150.000đ' }
  ];

  const filteredEvents = activeTab === 'all' 
    ? featuredEvents 
    : featuredEvents.filter(event => event.category === activeTab);

  const handleLoginClick = () => {
    setShowLoginModal(true);
  };

  const handleRegisterClick = () => {
    setShowRegisterModal(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.reload();
  };

  const handleLoginRedirect = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-2 rounded-xl">
              <Film className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              GoTix
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <Heart className="w-5 h-5 text-gray-600" />
            </button>
            {!user ? (
              <button 
                onClick={handleLoginRedirect}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition flex items-center space-x-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Đăng nhập</span>
              </button>
            ) : (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="bg-indigo-100 p-2 rounded-full">
                    <User className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div className="hidden md:block">
                    <p className="text-sm font-medium text-gray-900">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </div>
                <button 
                  onClick={handleLogout}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-600 transition"
                >
                  Đăng xuất
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 pt-8 pb-12">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Đặt vé nhanh chóng, trải nghiệm tuyệt vời
          </h2>
          <p className="text-gray-600 text-lg">
            Phim, xe khách, sự kiện - Tất cả trong một ứng dụng
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <div className="flex items-center space-x-3 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Tìm phim, tuyến xe, sự kiện..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition">
              Tìm kiếm
            </button>
          </div>
          
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2 flex-1">
              <MapPin className="w-4 h-4 text-gray-400" />
              <span className="text-gray-600">Qui Nhon, Gia Lai</span>
            </div>
            <div className="flex items-center space-x-2 flex-1">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className="text-gray-600">Hôm nay</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 mb-8">
        <div className="flex space-x-3 overflow-x-auto pb-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium whitespace-nowrap transition ${
                  activeTab === cat.id
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Events */}
      <section className="max-w-7xl mx-auto px-4 mb-12">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-900">Nổi bật</h3>
          <button className="text-indigo-600 font-medium flex items-center space-x-1 hover:space-x-2 transition-all">
            <span>Xem tất cả</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-semibold">{event.rating}</span>
                </div>
              </div>
              
              <div className="p-4">
                <h4 className="font-bold text-lg mb-2 text-gray-900 line-clamp-1">
                  {event.title}
                </h4>
                
                <div className="space-y-2 mb-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="line-clamp-1">{event.location}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{event.time}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-xl font-bold text-indigo-600">
                    {event.price}
                  </span>
                  <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
                    Đặt vé
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Routes */}
      {activeTab === 'all' || activeTab === 'transport' ? (
        <section className="max-w-7xl mx-auto px-4 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Tuyến xe phổ biến</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {popularRoutes.map((route, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition cursor-pointer border border-gray-100"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="bg-indigo-100 p-2 rounded-lg">
                      <Bus className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{route.from}</div>
                      <div className="text-sm text-gray-500">→ {route.to}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">Từ</div>
                    <div className="font-bold text-indigo-600">{route.price}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-xl">
                  <Film className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">GoTix</h3>
              </div>
              <p className="text-gray-400 text-sm">
                Nền tảng đặt vé trực tuyến hàng đầu Việt Nam
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Dịch vụ</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="hover:text-white cursor-pointer transition">Vé phim</li>
                <li className="hover:text-white cursor-pointer transition">Vé xe khách</li>
                <li className="hover:text-white cursor-pointer transition">Vé sự kiện</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Hỗ trợ</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="hover:text-white cursor-pointer transition">Liên hệ</li>
                <li className="hover:text-white cursor-pointer transition">Câu hỏi thường gặp</li>
                <li className="hover:text-white cursor-pointer transition">Điều khoản</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Tải ứng dụng</h4>
              <div className="space-y-2">
                <button className="w-full bg-white text-gray-900 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
                  App Store
                </button>
                <button className="w-full bg-white text-gray-900 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
                  Google Play
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            © 2024 GoTix. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      {showLoginModal && (
        <Login 
          onClose={() => setShowLoginModal(false)}
          onSwitchToRegister={() => {
            setShowLoginModal(false);
            setShowRegisterModal(true);
          }}
        />
      )}

      {/* Register Modal */}
      {showRegisterModal && (
        <Register 
          onClose={() => setShowRegisterModal(false)}
          onSwitchToLogin={() => {
            setShowRegisterModal(false);
            setShowLoginModal(true);
          }}
        />
      )}
    </div>
  );
}