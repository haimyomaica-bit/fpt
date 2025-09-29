import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Wifi, Play, Router } from 'lucide-react';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "TẶNG MESH NET CÁNG",
      subtitle: "Nhận thêm",
      features: ["01 MESH WI-FI 6", "03 THÁNG ULTRA FAST"],
      description: "Áp dụng khi đăng ký dịch vụ Internet gói Fx",
      period: "Từ ngày 23/05/2025 đến 31/08/2025",
      bgColor: "from-orange-400 to-orange-600",
      bgImage: "https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=1200"
    },
    {
      title: "INTERNET SIÊU TỐC",
      subtitle: "Tốc độ lên đến",
      features: ["1 GBPS DOWNLOAD", "WIFI 6 MIỄN PHÍ"],
      description: "Trải nghiệm internet không giới hạn",
      period: "Khuyến mãi đặc biệt tháng 12/2024",
      bgColor: "from-blue-500 to-blue-700",
      bgImage: "https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=1200"
    },
    {
      title: "COMBO TRUYỀN HÌNH",
      subtitle: "Giải trí không giới hạn",
      features: ["130+ KÊNH HD", "FPT PLAY BOX 4K"],
      description: "Kết hợp Internet + Truyền hình siêu tiết kiệm",
      period: "Ưu đãi lắp đặt miễn phí",
      bgColor: "from-purple-500 to-purple-700",
      bgImage: "https://images.pexels.com/photos/1201996/pexels-photo-1201996.jpeg?auto=compress&cs=tinysrgb&w=1200"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-[600px] md:h-[500px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={slides[currentSlide].bgImage} 
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${slides[currentSlide].bgColor} opacity-85`}></div>
      </div>
      
      <div className="relative z-10 h-full">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center">
          <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8">
            {/* Left Content */}
            <div className="text-white flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start mb-4 animate-slideInLeft">
                <Wifi className="w-6 h-6 md:w-8 md:h-8 mr-3" />
                <h1 className="text-2xl md:text-4xl font-bold">{slides[currentSlide].title}</h1>
              </div>
              <div className="mb-6 animate-slideInLeft" style={{animationDelay: '0.2s'}}>
                <p className="text-lg md:text-xl mb-4">{slides[currentSlide].subtitle}</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                  {slides[currentSlide].features.map((feature, index) => (
                    <span key={index} className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium hover:bg-white/30 transition-colors">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-sm animate-slideInLeft" style={{animationDelay: '0.4s'}}>
                <p>• {slides[currentSlide].description}</p>
                <p>• {slides[currentSlide].period}</p>
              </div>
              <button className="mt-6 bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 animate-slideInLeft" style={{animationDelay: '0.6s'}}>
                <Play className="w-5 h-5 inline mr-2" />
                Xem chi tiết
              </button>
            </div>

            {/* Right Content - Router Image */}
            <div className="flex-1 flex justify-center items-center animate-slideInRight">
              <div className="relative transform hover:scale-105 transition-transform duration-500">
                <div className="w-56 h-40 md:w-72 md:h-56 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-2xl p-4">
                  <img 
                    src="https://images.pexels.com/photos/159304/network-cable-ethernet-computer-159304.jpeg?auto=compress&cs=tinysrgb&w=300"
                    alt="FPT Router"
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>
                <div className="absolute -top-3 -left-3 md:-top-4 md:-left-4 bg-red-600 text-white px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold animate-bounce shadow-lg">
                  MIỄN PHÍ
                </div>
                <div className="absolute -bottom-3 -right-3 md:-bottom-4 md:-right-4 bg-blue-600 text-white px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold animate-pulse shadow-lg">
                  WIFI 6
                </div>
                {/* Floating network icons */}
                <div className="absolute -top-6 right-8 animate-bounce" style={{animationDelay: '0.5s'}}>
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                    <Wifi className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="absolute -bottom-6 left-8 animate-bounce" style={{animationDelay: '1s'}}>
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                    <Router className="w-3 h-3 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 bg-black/30 backdrop-blur-sm text-white p-3 rounded-full hover:bg-black/50 transition-all duration-300 hover:scale-110 z-20"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 bg-black/30 backdrop-blur-sm text-white p-3 rounded-full hover:bg-black/50 transition-all duration-300 hover:scale-110 z-20"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full cursor-pointer hover:scale-125 transition-all duration-300 ${
              index === currentSlide ? 'bg-white shadow-lg' : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;