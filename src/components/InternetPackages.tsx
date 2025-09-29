import React from 'react';
import { Link } from 'react-router-dom';
import { Wifi, Users, Router, ArrowRight, Star } from 'lucide-react';

const InternetPackages = () => {
  const [hoveredPackage, setHoveredPackage] = React.useState<number | null>(null);

  const packages = [
    {
      id: 'internet',
      category: "INTERNET",
      title: "CÁ NHÂN",
      bgColor: "bg-blue-600",
      image: "https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Gói cước Internet tốc độ cao cho cá nhân và gia đình",
      features: ["Tốc độ 50-200Mbps", "WiFi 6 miễn phí", "Hỗ trợ 24/7"],
      price: "Từ 200.000đ/tháng",
      popular: false
    },
    {
      id: 'entertainment',
      category: "TRUYỀN HÌNH",
      title: "GIẢI TRÍ",
      bgColor: "bg-gray-800",
      image: "https://images.pexels.com/photos/1201996/pexels-photo-1201996.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "130+ kênh truyền hình HD chất lượng cao",
      features: ["130+ kênh HD", "FPT Play Box", "Nội dung độc quyền"],
      price: "Từ 150.000đ/tháng",
      popular: true
    },
    {
      id: 'utilities',
      category: "BẢO MẬT",
      title: "AN TOÀN",
      bgColor: "bg-orange-500",
      image: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Giải pháp bảo mật toàn diện cho mạng gia đình",
      features: ["F-Safe bảo mật", "Chống virus", "Kiểm soát truy cập"],
      price: "Từ 50.000đ/tháng",
      popular: false
    },
    {
      id: 'enterprise',
      category: "INTERNET",
      title: "DOANH NGHIỆP",
      bgColor: "bg-blue-600",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Giải pháp Internet chuyên nghiệp cho doanh nghiệp",
      features: ["Tốc độ cao", "IP tĩnh", "SLA cam kết"],
      price: "Từ 500.000đ/tháng",
      popular: false
    },
    {
      id: 'utilities',
      category: "INTERNET",
      title: "GAME THỦ",
      bgColor: "bg-orange-500",
      image: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Mạng gaming tốc độ cao, độ trễ thấp",
      features: ["Ultra Fast", "Ping thấp", "Gaming VIP"],
      price: "Từ 300.000đ/tháng",
      popular: false
    },
    {
      id: 'internet',
      category: "INTERNET",
      title: "GIA ĐÌNH",
      bgColor: "bg-green-600",
      image: "https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=400",
      description: "Gói combo tiết kiệm cho cả gia đình",
      features: ["Internet + TV", "Nhiều thiết bị", "Giá ưu đãi"],
      price: "Từ 350.000đ/tháng",
      popular: false
    }
  ];

  return (
    <div className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8 md:mb-12 animate-fadeInUp">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Chào mừng đến với Mạng FPT</h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Nơi cung cấp đầy đủ, chính xác thông tin về các Sản phẩm – Dịch vụ của FPT Telecom. 
            Khám phá ngay các giải pháp công nghệ hàng đầu dành cho bạn.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 md:gap-6">
          {packages.map((pkg, index) => (
            <div 
              key={index} 
              className="relative group cursor-pointer animate-fadeInUp hover-lift"
              style={{animationDelay: `${index * 0.1}s`}}
              onMouseEnter={() => setHoveredPackage(index)}
              onMouseLeave={() => setHoveredPackage(null)}
            >
              <div className={`${pkg.bgColor} rounded-xl overflow-hidden h-64 md:h-80 relative transform transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl`}>
                {pkg.popular && (
                  <div className="absolute top-3 right-3 z-20">
                    <div className="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center animate-pulse">
                      <Star className="w-3 h-3 mr-1" />
                      HOT
                    </div>
                  </div>
                )}
                
                <img 
                  src={pkg.image} 
                  alt={pkg.title}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-all duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent group-hover:from-black/95 transition-all duration-500"></div>
                
                {/* Content */}
                <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-between text-white z-10">
                  <div>
                    <span className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold mb-2 group-hover:bg-white/30 transition-colors">
                      {pkg.category}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold group-hover:scale-105 transition-transform duration-300 mb-2">{pkg.title}</h3>
                    {hoveredPackage === index && (
                      <div className="space-y-1 animate-fadeIn">
                        {pkg.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="text-xs opacity-90 flex items-center">
                            <div className="w-1 h-1 bg-white rounded-full mr-2"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <p className="text-sm opacity-90 mb-3 group-hover:opacity-100 transition-opacity duration-300">
                      {pkg.description}
                    </p>
                    <div className="text-lg font-bold mb-3 text-yellow-400">
                      {pkg.price}
                    </div>
                    <Link 
                      to={`/category/${pkg.id}`}
                      className="w-full bg-blue-600 text-white px-4 py-2 md:px-5 md:py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center group"
                    >
                      KHÁM PHÁ NGAY 
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
                
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/20 to-transparent"></div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Call to action */}
        <div className="text-center mt-12 animate-fadeInUp" style={{animationDelay: '0.8s'}}>
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Không biết chọn gói nào phù hợp?</h3>
            <p className="text-gray-600 mb-6">Để lại thông tin để được tư vấn miễn phí từ chuyên gia FPT</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                Tư vấn miễn phí
              </button>
              <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                Xem tất cả dịch vụ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InternetPackages;