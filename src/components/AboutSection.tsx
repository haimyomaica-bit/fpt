import React from 'react';
import { MapPin } from 'lucide-react';

const AboutSection = () => {
  const locations = [
    { name: "Lạng Sơn", speed: "300Gbps", position: { top: "15%", left: "85%" } },
    { name: "Hà Nội", speed: "400Gbps", position: { top: "25%", left: "50%" } },
    { name: "Hải Phòng", speed: "80Gbps", position: { top: "30%", left: "65%" } },
    { name: "Vinh", speed: "20Gbps", position: { top: "45%", left: "45%" } },
    { name: "Huế", speed: "40Gbps", position: { top: "55%", left: "50%" } },
    { name: "Đà Nẵng", speed: "20Gbps", position: { top: "60%", left: "55%" } },
    { name: "Quy Nhon", speed: "20Gbps", position: { top: "65%", left: "60%" } },
    { name: "Kon Tum", speed: "20Gbps", position: { top: "70%", left: "45%" } },
    { name: "Gia Lai", speed: "20Gbps", position: { top: "75%", left: "50%" } },
    { name: "Nha Trang", speed: "10Gbps", position: { top: "80%", left: "65%" } },
    { name: "Đắk Lắk", speed: "20Gbps", position: { top: "85%", left: "55%" } },
    { name: "Mộc Bài", speed: "10Gbps", position: { top: "90%", left: "25%" } }
  ];

  return (
    <div className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Left Content */}
          <div className="animate-fadeInLeft">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 md:mb-8">Giới thiệu về Mạng FPT</h2>
            
            {/* Company image */}
            <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
              <img 
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="FPT Telecom Office"
                className="w-full h-48 object-cover"
              />
            </div>
            
            <div className="space-y-6 text-gray-600 text-base md:text-lg leading-relaxed">
              <p>
                Mạng FPT – Công ty Cổ phần Viễn thông FPT Telecom là một trong những nhà cung 
                cấp dịch vụ Viễn thông hàng đầu tại Việt Nam và Khu Vực. Nổi bật với các sản phẩm 
                dịch vụ chủ đạo như Internet FPT, Truyền hình FPT, FPT Play, FPT Camera đã làm 
                nên thương hiệu trong suốt gần 30 năm qua. Với hạ tầng cáp quang công nghệ hiện 
                đại, đội ngũ nhân viên chuyên nghiệp, hệ thống văn phòng của hãng trải dài trên 
              <p>
                Với hạ tầng cáp quang công nghệ hiện đại, đội ngũ nhân viên chuyên nghiệp, hệ thống 
                văn phòng của hãng trải dài trên khắp cả nước FPT Telecom luôn cam kết mang tới cho 
                khách hàng những trải nghiệm tốt, giá trị lâu dài cho khách hàng.
              </p>
                khắp cả nước FPT Telecom luôn cam kết mang tới cho khách hàng những trải 
                nghiệm tốt, giá trị lâu dài cho khách hàng.
              </p>
            </div>

            {/* Stats section */}
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-600">30+</div>
                <div className="text-sm text-gray-600">Năm kinh nghiệm</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-green-600">59</div>
                <div className="text-sm text-gray-600">Tỉnh thành</div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-orange-600">10M+</div>
                <div className="text-sm text-gray-600">Khách hàng</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-purple-600">24/7</div>
                <div className="text-sm text-gray-600">Hỗ trợ</div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">Khu vực đã có hạ tầng mạng FPT</h3>
              <p className="text-gray-600 mb-6 text-base md:text-lg leading-relaxed">
                Mạng FPT hiện đã có hạ tầng, văn phòng đại diện trên khắp 59 tỉnh thành, phủ trên 
                cả nước. Mỗi khu vực được nhà mạng FPT thiết kế các gói cước có giá thành khác 
                nhau cùng với nhiều chính sách khuyến mãi riêng biệt, để nắm bắt chính xác về gói 
                cước, ưu đãi tại nơi mình ở hãy xem ngay bảng giá lắp mạng FPT tại các khu vực 
                dưới đây:
              </p>
              <div className="bg-blue-50 p-6 rounded-lg">
                <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                <strong>FPT Miền Bắc:</strong> Hà Nội, Bắc Ninh, Bắc Giang, Cao Bằng, Điện Biên, Hà Nam, Hải 
                Dương, Hải Phòng, Hòa Bình, Hưng Yên, Lạng Sơn, Nam Định, Ninh Bình, Phú 
                Thọ, Quảng Ninh, Sơn La, Thái Bình, Thái Nguyên, Tuyên Quang, Vĩnh Phúc, Yên 
                Bái.
                </p>
              </div>
            </div>
          </div>

          {/* Right Content - Vietnam Map */}
          <div className="relative animate-fadeInRight">
            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-6 md:p-10 h-80 md:h-[500px] relative overflow-hidden shadow-xl">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-green-500 rounded-full translate-y-12 -translate-x-12"></div>
              </div>
              
              {/* Vietnam Map Outline */}
              <div className="relative z-10 h-full flex items-center justify-center">
                <div className="relative w-56 h-72 md:w-72 md:h-96">
                  {/* Simplified Vietnam map shape */}
                  <svg viewBox="0 0 200 300" className="w-full h-full text-blue-200 fill-current drop-shadow-lg">
                    <path d="M100 20 L120 40 L140 60 L130 80 L120 100 L110 120 L100 140 L90 160 L80 180 L70 200 L60 220 L70 240 L80 260 L90 280 L80 290 L70 280 L60 270 L50 250 L40 230 L30 210 L40 190 L50 170 L60 150 L70 130 L80 110 L90 90 L100 70 L110 50 L100 20 Z" />
                  </svg>
                  
                  {/* Location markers */}
                  {locations.map((location, index) => (
                    <div
                      key={index}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                      style={{ top: location.position.top, left: location.position.left }}
                    >
                      <div className="relative">
                        <div className="bg-red-600 text-white rounded-full p-2 md:p-3 text-xs font-bold min-w-max hover:bg-red-700 transition-all duration-300 transform hover:scale-125 shadow-lg animate-pulse">
                          <MapPin className="w-3 h-3 md:w-4 md:h-4 inline mr-1" />
                          <span className="hidden md:inline">{location.name}</span>
                          <span className="md:hidden">{location.name.slice(0, 3)}</span>
                        </div>
                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-gray-800 text-white px-3 py-2 rounded-lg text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap z-20">
                          {location.name} - {location.speed}
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Legend */}
              <div className="absolute bottom-4 md:bottom-6 right-4 md:right-6 bg-white/90 backdrop-blur-sm p-3 md:p-4 rounded-lg shadow-lg">
                <div className="text-sm md:text-base font-bold text-gray-800 mb-2">VIỆT NAM</div>
                <div className="text-xs text-gray-600">Mạng lưới FPT</div>
                <div className="flex items-center mt-2">
                  <div className="w-3 h-3 bg-red-600 rounded-full mr-2"></div>
                  <span className="text-xs text-gray-600">Điểm phủ sóng</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;