import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Phone, ChevronDown, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);

  const handleDropdownToggle = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const handleMouseEnter = (dropdown: string) => {
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = (dropdown: string) => {
    // Add a small delay to prevent dropdown from closing too quickly
    setTimeout(() => {
      if (activeDropdown === dropdown) {
        setActiveDropdown(null);
      }
    }, 150);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-black text-white py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <span>Mạng FPT - Công ty Cổ phần Viễn thông FPT</span>
          <div className="flex items-center gap-4">
            <div className="flex items-center">
              <input 
                type="text" 
                placeholder="Nhập dịch vụ cần tìm..." 
                className="px-3 py-1 text-black rounded-l text-sm w-48 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-red-600 px-3 py-1 rounded-r hover:bg-red-700 transition-colors">
                <Search className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="w-4 h-4" />
              <span>0967 876 998</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center hover:scale-105 transition-transform duration-300">
                <div className="bg-blue-600 text-white px-2 py-1 rounded-l font-bold text-xl">F</div>
                <div className="bg-orange-500 text-white px-2 py-1 font-bold text-xl">P</div>
                <div className="bg-green-600 text-white px-2 py-1 rounded-r font-bold text-xl">T</div>
                <span className="ml-2 text-blue-600 font-semibold text-xl hidden sm:inline">Telecom</span>
              </Link>
            </div>

            {/* Mobile Search */}
            <div className="flex items-center md:hidden">
              <div className="flex items-center mr-4">
                <input 
                  type="text" 
                  placeholder="Tìm kiếm..." 
                  className="px-2 py-1 text-black border rounded-l text-sm w-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="bg-red-600 px-2 py-1 rounded-r hover:bg-red-700 transition-colors">
                  <Search className="w-4 h-4 text-white" />
                </button>
              </div>
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium">Trang chủ</Link>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium">Giới thiệu</a>
              
              {/* Sản Phẩm Dịch Vụ Dropdown */}
              <div 
                className="relative group"
                onMouseEnter={() => handleMouseEnter('services')}
                onMouseLeave={() => handleMouseLeave('services')}
              >
                <button className="text-gray-700 hover:text-blue-600 flex items-center transition-colors duration-300 font-medium">
                  Sản Phẩm Dịch Vụ <ChevronDown className="w-4 h-4 ml-1" />
                </button>
                {activeDropdown === 'services' && (
                  <div 
                    className="absolute top-full left-0 mt-2 w-[900px] bg-white rounded-lg shadow-xl border z-50 animate-fadeIn"
                    onMouseEnter={() => handleMouseEnter('services')}
                    onMouseLeave={() => handleMouseLeave('services')}
                  >
                    <div className="grid grid-cols-5 gap-6 p-8">
                      {/* Internet Cáp Quang */}
                      <div className="space-y-3">
                        <div className="flex items-center text-blue-600 font-semibold text-base mb-4">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg mr-3 flex items-center justify-center">
                            <span className="text-white text-sm font-bold">🌐</span>
                          </div>
                          Internet Cáp Quang
                        </div>
                        <div className="space-y-3 text-sm text-gray-600">
                          <Link to="/category/internet" className="block hover:text-blue-600 transition-colors p-2 rounded hover:bg-blue-50">
                            <div className="font-medium">Gói Cước FPT</div>
                            <div className="text-xs text-gray-500">Từ 50Mbps - 1Gbps</div>
                          </Link>
                          <a href="#" className="block hover:text-blue-600 transition-colors p-2 rounded hover:bg-blue-50">
                            <div className="font-medium">Ưu Đãi Lắp Mạng FPT</div>
                            <div className="text-xs text-gray-500">Miễn phí lắp đặt</div>
                          </a>
                          <Link to="/category/internet" className="block hover:text-blue-600 transition-colors p-2 rounded hover:bg-blue-50">
                            <div className="font-medium">Gói Cước Doanh Nghiệp</div>
                            <div className="text-xs text-gray-500">Giải pháp chuyên nghiệp</div>
                          </Link>
                          <a href="#" className="block hover:text-blue-600 transition-colors p-2 rounded hover:bg-blue-50">
                            <div className="font-medium">Internet + Truyền Hình</div>
                            <div className="text-xs text-gray-500">Combo tiết kiệm</div>
                          </a>
                        </div>
                      </div>

                      {/* FPT Play Giải Trí */}
                      <div className="space-y-3">
                        <div className="flex items-center text-orange-600 font-semibold text-base mb-4">
                          <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg mr-3 flex items-center justify-center">
                            <span className="text-white text-sm font-bold">📺</span>
                          </div>
                          FPT Play Giải Trí
                        </div>
                        <div className="space-y-3 text-sm text-gray-600">
                          <Link to="/category/entertainment" className="block hover:text-orange-600 transition-colors p-2 rounded hover:bg-orange-50">
                            <div className="font-medium">Truyền Hình FPT</div>
                            <div className="text-xs text-gray-500">130+ kênh HD</div>
                          </Link>
                          <a href="#" className="block hover:text-orange-600 transition-colors p-2 rounded hover:bg-orange-50">
                            <div className="font-medium">Gói Max</div>
                            <div className="text-xs text-gray-500">Phim bom tấn Hollywood</div>
                          </a>
                          <a href="#" className="block hover:text-orange-600 transition-colors p-2 rounded hover:bg-orange-50">
                            <div className="font-medium">Gói Vip</div>
                            <div className="text-xs text-gray-500">Nội dung độc quyền</div>
                          </a>
                          <a href="#" className="block hover:text-orange-600 transition-colors p-2 rounded hover:bg-orange-50">
                            <div className="font-medium">Gói IZI</div>
                            <div className="text-xs text-gray-500">Giải trí gia đình</div>
                          </a>
                        </div>
                      </div>

                      {/* Smart Home */}
                      <div className="space-y-3">
                        <div className="flex items-center text-green-600 font-semibold text-base mb-4">
                          <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-lg mr-3 flex items-center justify-center">
                            <span className="text-white text-sm font-bold">🏠</span>
                          </div>
                          Smart Home
                        </div>
                        <div className="space-y-3 text-sm text-gray-600">
                          <Link to="/category/smarthome" className="block hover:text-green-600 transition-colors p-2 rounded hover:bg-green-50">
                            <div className="font-medium">FPT Camera</div>
                            <div className="text-xs text-gray-500">Giám sát an ninh 24/7</div>
                          </Link>
                          <a href="#" className="block hover:text-green-600 transition-colors p-2 rounded hover:bg-green-50">
                            <div className="font-medium">FPT Play Box</div>
                            <div className="text-xs text-gray-500">Android TV 4K</div>
                          </a>
                          <a href="#" className="block hover:text-green-600 transition-colors p-2 rounded hover:bg-green-50">
                            <div className="font-medium">Foxpay</div>
                            <div className="text-xs text-gray-500">Thanh toán thông minh</div>
                          </a>
                          <a href="#" className="block hover:text-green-600 transition-colors p-2 rounded hover:bg-green-50">
                            <div className="font-medium">FPT Ihome</div>
                            <div className="text-xs text-gray-500">Nhà thông minh</div>
                          </a>
                        </div>
                      </div>

                      {/* Tiện Ích */}
                      <div className="space-y-3">
                        <div className="flex items-center text-purple-600 font-semibold text-base mb-4">
                          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg mr-3 flex items-center justify-center">
                            <span className="text-white text-sm font-bold">⚡</span>
                          </div>
                          Tiện Ích
                        </div>
                        <div className="space-y-3 text-sm text-gray-600">
                          <Link to="/category/utilities" className="block hover:text-purple-600 transition-colors p-2 rounded hover:bg-purple-50">
                            <div className="font-medium">Sim FPT</div>
                            <div className="text-xs text-gray-500">4G/5G không giới hạn</div>
                          </Link>
                          <a href="#" className="block hover:text-purple-600 transition-colors p-2 rounded hover:bg-purple-50">
                            <div className="font-medium">F-Safe Go</div>
                            <div className="text-xs text-gray-500">Bảo mật toàn diện</div>
                          </a>
                          <a href="#" className="block hover:text-purple-600 transition-colors p-2 rounded hover:bg-purple-50">
                            <div className="font-medium">Ultra Fast</div>
                            <div className="text-xs text-gray-500">Tăng tốc gaming</div>
                          </a>
                          <a href="#" className="block hover:text-purple-600 transition-colors p-2 rounded hover:bg-purple-50">
                            <div className="font-medium">F-Game</div>
                            <div className="text-xs text-gray-500">Game online mượt mà</div>
                          </a>
                        </div>
                      </div>

                      {/* Dịch Vụ Doanh Nghiệp */}
                      <div className="space-y-3">
                        <div className="flex items-center text-red-600 font-semibold text-base mb-4">
                          <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-red-600 rounded-lg mr-3 flex items-center justify-center">
                            <span className="text-white text-sm font-bold">🏢</span>
                          </div>
                          Dịch Vụ Doanh Nghiệp
                        </div>
                        <div className="space-y-3 text-sm text-gray-600">
                          <Link to="/category/enterprise" className="block hover:text-red-600 transition-colors p-2 rounded hover:bg-red-50">
                            <div className="font-medium">SMS Brandname</div>
                            <div className="text-xs text-gray-500">Tin nhắn thương hiệu</div>
                          </Link>
                          <a href="#" className="block hover:text-red-600 transition-colors p-2 rounded hover:bg-red-50">
                            <div className="font-medium">Điện Thoại Cố Định</div>
                            <div className="text-xs text-gray-500">Tổng đài doanh nghiệp</div>
                          </a>
                          <a href="#" className="block hover:text-red-600 transition-colors p-2 rounded hover:bg-red-50">
                            <div className="font-medium">Thuê Đầu Số</div>
                            <div className="text-xs text-gray-500">Số điện thoại riêng</div>
                          </a>
                          <a href="#" className="block hover:text-red-600 transition-colors p-2 rounded hover:bg-red-50">
                            <div className="font-medium">Zalo ZNS</div>
                            <div className="text-xs text-gray-500">Tin nhắn Zalo</div>
                          </a>
                          <a href="#" className="block hover:text-red-600 transition-colors p-2 rounded hover:bg-red-50">
                            <div className="font-medium">FPT EContract</div>
                            <div className="text-xs text-gray-500">Hợp đồng điện tử</div>
                          </a>
                          <a href="#" className="block hover:text-red-600 transition-colors p-2 rounded hover:bg-red-50">
                            <div className="font-medium">Leased Line</div>
                            <div className="text-xs text-gray-500">Đường truyền riêng</div>
                          </a>
                        </div>
                      </div>
                    </div>
                    
                    {/* Bottom section with featured promotions */}
                    <div className="border-t border-gray-100 p-6 bg-gradient-to-r from-blue-50 to-orange-50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                            🔥 HOT
                          </div>
                          <span className="text-gray-700 font-medium">Khuyến mãi đặc biệt tháng 12</span>
                        </div>
                        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                          Xem tất cả →
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Lắp Mạng FPT Dropdown */}
              <div 
                className="relative group"
                onMouseEnter={() => handleMouseEnter('installation')}
                onMouseLeave={() => handleMouseLeave('installation')}
              >
                <button className="text-gray-700 hover:text-blue-600 flex items-center transition-colors duration-300 font-medium">
                  Lắp Mạng FPT <ChevronDown className="w-4 h-4 ml-1" />
                </button>
                {activeDropdown === 'installation' && (
                  <div 
                    className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border z-50 animate-fadeIn"
                    onMouseEnter={() => handleMouseEnter('installation')}
                    onMouseLeave={() => handleMouseLeave('installation')}
                  >
                    <div className="p-4">
                      <div className="space-y-2">
                        <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded transition-colors">Lắp Mạng FPT Hà Nội</a>
                        <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded transition-colors">Lắp Mạng FPT HCM</a>
                        <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded transition-colors">Lắp Mạng FPT Hải Phòng</a>
                        <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded transition-colors">Lắp Mạng FPT Quảng Ninh</a>
                        <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded transition-colors">Lắp Mạng FPT Đà Nẵng</a>
                        <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded transition-colors">Lắp Mạng FPT Bắc Giang</a>
                        <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded transition-colors">Lắp Mạng FPT Bắc Ninh</a>
                        <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded transition-colors">Lắp Mạng FPT Hải Dương</a>
                        <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded transition-colors">Lắp Mạng FPT Bình Dương</a>
                        <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded transition-colors">Lắp Mạng FPT Đồng Nai</a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Hỗ trợ Dropdown */}
              <div 
                className="relative group"
                onMouseEnter={() => handleMouseEnter('support')}
                onMouseLeave={() => handleMouseLeave('support')}
              >
                <button className="text-gray-700 hover:text-blue-600 flex items-center transition-colors duration-300 font-medium">
                  Hỗ trợ <ChevronDown className="w-4 h-4 ml-1" />
                </button>
                {activeDropdown === 'support' && (
                  <div 
                    className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border z-50 animate-fadeIn"
                    onMouseEnter={() => handleMouseEnter('support')}
                    onMouseLeave={() => handleMouseLeave('support')}
                  >
                    <div className="grid grid-cols-4 gap-4 p-6">
                      {/* Thông Tin */}
                      <div className="space-y-3">
                        <div className="flex items-center text-blue-600 font-semibold text-sm">
                          <div className="w-4 h-4 bg-blue-600 rounded-full mr-2"></div>
                          Thông Tin
                        </div>
                        <div className="space-y-2 text-xs text-gray-600">
                          <a href="#" className="block hover:text-blue-600 transition-colors">Chính Sách Thủ Tục</a>
                          <a href="#" className="block hover:text-blue-600 transition-colors">Quản Lý Chất Lượng</a>
                          <a href="#" className="block hover:text-blue-600 transition-colors">Điều Khoản Bảo Mật</a>
                        </div>
                      </div>

                      {/* Kỹ Thuật */}
                      <div className="space-y-3">
                        <div className="flex items-center text-orange-600 font-semibold text-sm">
                          <div className="w-4 h-4 bg-orange-600 rounded-full mr-2"></div>
                          Kỹ Thuật
                        </div>
                        <div className="space-y-2 text-xs text-gray-600">
                          <a href="#" className="block hover:text-blue-600 transition-colors">Cách Kiểm Tra Gói Cước</a>
                          <a href="#" className="block hover:text-blue-600 transition-colors">Cách Gia Hạn Cước</a>
                          <a href="#" className="block hover:text-blue-600 transition-colors">Cách Tra Cứu Mã Khách Hàng</a>
                          <a href="#" className="block hover:text-blue-600 transition-colors">Cách Tải Hoá Đơn</a>
                        </div>
                      </div>

                      {/* Liên Hệ */}
                      <div className="space-y-3">
                        <div className="flex items-center text-green-600 font-semibold text-sm">
                          <div className="w-4 h-4 bg-green-600 rounded-full mr-2"></div>
                          Liên Hệ
                        </div>
                        <div className="space-y-2 text-xs text-gray-600">
                          <a href="#" className="block hover:text-blue-600 transition-colors">Tổng Đài Tư Vấn</a>
                          <a href="#" className="block hover:text-blue-600 transition-colors">Tổng Đài CSKH</a>
                          <a href="#" className="block hover:text-blue-600 transition-colors">Kênh Zalo OA</a>
                        </div>
                      </div>

                      {/* Cửa Hàng & Truyền Thông */}
                      <div className="space-y-3">
                        <div className="space-y-2 text-xs text-gray-600">
                          <div className="text-purple-600 font-semibold">Cửa Hàng</div>
                          <a href="#" className="block hover:text-blue-600 transition-colors">Phòng Giao Dịch</a>
                          <div className="text-red-600 font-semibold mt-3">Truyền Thông</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium">Tin tức</a>
              <a href="#" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 font-medium">Đăng ký</a>
            </nav>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-200 animate-fadeIn">
              <nav className="flex flex-col space-y-3 pt-4">
                <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium py-2">Trang chủ</Link>
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium py-2">Giới thiệu</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium py-2">Sản Phẩm Dịch Vụ</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium py-2">Lắp Mạng FPT</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium py-2">Hỗ trợ</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium py-2">Tin tức</a>
                <a href="#" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 font-medium text-center">Đăng ký</a>
                <div className="flex items-center gap-2 pt-2">
                  <Phone className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-600 font-semibold">0967 876 998</span>
                </div>
              </nav>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Header;