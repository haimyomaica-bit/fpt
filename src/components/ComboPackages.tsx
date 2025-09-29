import React from 'react';
import { Play, Plus } from 'lucide-react';

const ComboPackages = () => {
  const combos = [
    {
      name: "COMBO GIGA",
      speed: "300",
      unit: "Mbps",
      downloadUpload: "DOWNLOAD | UPLOAD",
      channels: "130",
      channelText: "KÊNH TRUYỀN HÌNH TRONG VÀ NGOÀI NƯỚC",
      devices: ["FPT Play Box", "Modem Wi-Fi 6"],
      bgColor: "bg-orange-500"
    },
    {
      name: "COMBO SKY",
      speed: "1",
      unit: "Gbps",
      downloadUpload: "DOWNLOAD | 300 Mbps UPLOAD",
      channels: "130",
      channelText: "KÊNH TRUYỀN HÌNH TRONG VÀ NGOÀI NƯỚC",
      devices: ["FPT Play Box", "Modem Wi-Fi 6"],
      bgColor: "bg-orange-500"
    },
    {
      name: "COMBO META",
      speed: "1",
      unit: "Gbps",
      downloadUpload: "DOWNLOAD | UPLOAD",
      channels: "130",
      channelText: "KÊNH TRUYỀN HÌNH TRONG VÀ NGOÀI NƯỚC",
      devices: ["FPT Play Box", "Modem Wi-Fi 6"],
      bgColor: "bg-orange-500"
    }
  ];

  return (
    <div className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8 md:mb-12 animate-fadeInUp">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Combo Internet & Truyền Hình FPT</h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Đăng ký gói cước Combo Internet & Truyền Hình với giá cước siêu hời. Được sử dụng mạng FPT tốc độ cao 300Mbps ~ 1000Mbps đi kèm đầu thu FPT PLAY BOX 650 siêu chất lượng.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {combos.map((combo, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 animate-fadeInUp hover-lift"
              style={{animationDelay: `${index * 0.2}s`}}
            >
              {/* Header */}
              <div className={`${combo.bgColor} text-white p-6 md:p-8 relative overflow-hidden`}>
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -translate-y-16 translate-x-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full translate-y-12 -translate-x-12"></div>
                </div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl md:text-3xl font-bold mb-6">{combo.name}</h3>
                  <div className="flex items-baseline mb-2">
                    <span className="text-4xl md:text-5xl font-bold">{combo.speed}</span>
                    <span className="text-lg md:text-xl ml-2">{combo.unit}</span>
                  </div>
                  <p className="text-sm md:text-base opacity-90 mb-8 font-medium">{combo.downloadUpload}</p>

                  {/* TV Channels */}
                  <div className="flex items-center mb-8 animate-slideInLeft">
                    <div className="bg-white text-orange-500 rounded-full p-3 mr-4 hover:scale-110 transition-transform shadow-lg">
                      <Play className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="text-xl md:text-2xl font-bold">{combo.channels}</div>
                      <div className="text-sm opacity-90 max-w-40">{combo.channelText}</div>
                    </div>
                  </div>

                  {/* Devices */}
                  <div className="flex items-center justify-between animate-slideInRight">
                    <div className="flex items-center space-x-4">
                      {/* FPT Play Box */}
                      <div className="bg-white/20 backdrop-blur-sm p-3 md:p-4 rounded-lg hover:bg-white/30 transition-colors shadow-lg">
                        <div className="w-14 h-10 md:w-18 md:h-12 bg-gray-800 rounded flex items-center justify-center">
                          <span className="text-white text-sm font-bold">FPT</span>
                        </div>
                      </div>
                      
                      <Plus className="w-5 h-5 md:w-7 md:h-7" />
                      
                      {/* Modem */}
                      <div className="bg-white/20 backdrop-blur-sm p-3 md:p-4 rounded-lg hover:bg-white/30 transition-colors shadow-lg">
                        <img 
                          src="https://images.pexels.com/photos/159304/network-cable-ethernet-computer-159304.jpeg?auto=compress&cs=tinysrgb&w=100"
                          alt="Modem"
                          className="w-14 h-10 md:w-18 md:h-12 object-cover rounded"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 bg-gray-50">
                <h4 className="text-xl md:text-2xl font-bold text-center mb-6 text-gray-800">{combo.name}</h4>
                
                {/* Price highlight */}
                <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-lg p-4 mb-6 text-center">
                  <span className="text-sm text-gray-600">Giá combo chỉ từ</span>
                  <div className="text-2xl md:text-3xl font-bold text-red-600 mt-1">
                    {index === 0 ? '350.000' : index === 1 ? '450.000' : '550.000'} đ
                  </div>
                  <span className="text-sm text-gray-600">/tháng</span>
                </div>
                
                <button className="w-full bg-blue-600 text-white py-3 md:py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 mb-3 shadow-lg text-lg">
                  Đăng ký ngay
                </button>
                <button className="w-full bg-orange-500 text-white py-3 md:py-4 rounded-lg font-semibold hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg text-lg">
                  Tư vấn miễn phí
                </button>
              </div>
            </div>
          ))}
        </div>
      
        {/* Benefits section */}
        <div className="mt-16 animate-fadeInUp" style={{animationDelay: '1s'}}>
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-6xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">Ưu điểm vượt trội của Combo FPT</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💰</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Tiết kiệm chi phí</h4>
                <p className="text-gray-600 text-sm">Giá combo rẻ hơn đăng ký riêng lẻ</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📺</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Giải trí đa dạng</h4>
                <p className="text-gray-600 text-sm">130+ kênh truyền hình chất lượng cao</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⚡</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Tốc độ cao</h4>
                <p className="text-gray-600 text-sm">Internet tốc độ lên đến 1Gbps</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎁</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Quà tặng hấp dẫn</h4>
                <p className="text-gray-600 text-sm">Miễn phí lắp đặt và nhiều ưu đãi</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComboPackages;