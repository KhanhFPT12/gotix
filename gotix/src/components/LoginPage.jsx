import React, { useState } from 'react';
import { Bus, Mail, Lock, Ticket, MapPin, Calendar, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ForgotPassword from './ForgotPassword'; // Import the new component

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false); // State to control forgot password modal
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = isRegister ? 'register' : 'login';
      const response = await fetch(`http://localhost:5000/api/v1/auth/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          email, 
          password,
          firstName: isRegister ? 'Người dùng' : undefined,
          lastName: isRegister ? 'GoTix' : undefined
        }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('token', data.data.token);
        localStorage.setItem('user', JSON.stringify(data.data));
        navigate('/'); // Redirect to home
      } else {
        setError(data.message || 'Đăng nhập thất bại');
      }
    } catch (err) {
      setError('Lỗi kết nối. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-60 h-60 bg-indigo-200 rounded-full opacity-15 blur-2xl"></div>
      </div>

      {/* Main Container */}
      <div className="relative w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between bg-white rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Left Side - Branding & Illustration */}
        <div className="w-full lg:w-1/2 bg-gradient-to-br from-blue-600 to-indigo-700 p-12 text-white">
          <div className="max-w-md mx-auto">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-10">
              <div className="bg-white/20 p-3 rounded-2xl">
                <Ticket className="w-8 h-8" />
              </div>
              <h1 className="text-3xl font-bold">GoTix</h1>
            </div>

            {/* Welcome Text */}
            <div className="mb-12">
              <h2 className="text-4xl font-bold mb-4">
                {isRegister ? 'Tham gia cộng đồng' : 'Chào mừng trở lại!'}
              </h2>
              <p className="text-blue-100 text-lg">
                {isRegister 
                  ? 'Tạo tài khoản để bắt đầu đặt vé' 
                  : 'Đăng nhập để truy cập vé và đặt chỗ'
                }
              </p>
            </div>

            {/* Features */}
            <div className="space-y-6 mb-12">
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-2 rounded-xl">
                  <Bus className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Vé xe khách</h3>
                  <p className="text-blue-100 text-sm">Đặt vé xe liên tỉnh</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-2 rounded-xl">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Theo dõi dễ dàng</h3>
                  <p className="text-blue-100 text-sm">Theo dõi vị trí thời gian thực</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-2 rounded-xl">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Đặt chỗ nhanh</h3>
                  <p className="text-blue-100 text-sm">Đặt chỗ nhanh chóng và an toàn</p>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-24 h-24 bg-white/10 rounded-full"></div>
              <div className="absolute -bottom-8 -right-8 w-16 h-16 bg-white/10 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 p-12">
          <div className="max-w-md mx-auto">
            {/* Form Header */}
            <div className="text-center mb-10">
              <div className="bg-gradient-to-r from-blue-100 to-indigo-100 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Lock className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {isRegister ? 'Tạo tài khoản' : 'Đăng nhập'}
              </h2>
              <p className="text-gray-600">
                {isRegister 
                  ? 'Tham gia hàng nghìn người dùng' 
                  : 'Truy cập tài khoản GoTix'
                }
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {isRegister && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      Họ
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        id="firstName"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                        placeholder="Nguyễn"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Tên
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        id="lastName"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                        placeholder="Văn A"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Địa chỉ email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="nguyenvana@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Mật khẩu
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="••••••••"
                    required
                    minLength="6"
                  />
                </div>
              </div>

              {isRegister && (
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                    Xác nhận mật khẩu
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="password"
                      id="confirmPassword"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>
              )}

              {!isRegister && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)} // Show forgot password modal
                    className="text-blue-600 text-sm font-medium hover:underline transition"
                  >
                    Quên mật khẩu?
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Đang xử lý...
                  </div>
                ) : (
                  isRegister ? 'Tạo tài khoản' : 'Đăng nhập'
                )}
              </button>
            </form>

            {/* Toggle Button */}
            <div className="mt-8 text-center">
              <p className="text-gray-600">
                {isRegister ? 'Đã có tài khoản?' : "Chưa có tài khoản?"}
                <button
                  onClick={() => setIsRegister(!isRegister)}
                  className="ml-2 text-blue-600 font-semibold hover:underline transition"
                >
                  {isRegister ? 'Đăng nhập' : 'Đăng ký'}
                </button>
              </p>
            </div>

            {/* Footer */}
            <div className="mt-10 pt-6 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-500">
                Bằng việc tiếp tục, bạn đồng ý với Điều khoản dịch vụ và Chính sách bảo mật của GoTix
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <ForgotPassword 
          onClose={() => setShowForgotPassword(false)}
          onBackToLogin={() => {
            setShowForgotPassword(false);
            setIsRegister(false); // Make sure we're on login page when returning
          }}
        />
      )}
    </div>
  );
};

export default LoginPage;