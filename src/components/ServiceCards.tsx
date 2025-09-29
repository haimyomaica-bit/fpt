import React from 'react';
import { UserPlus, Newspaper, Headphones, ArrowRight } from 'lucide-react';
import ServiceDetails from './ServiceDetails';

const ServiceCards = () => {
  const [selectedService, setSelectedService] = React.useState<any>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const serviceData = {
    register: {
      id: 'register',
      title: 'Đăng ký Internet FPT',
      category: 'Dịch vụ lắp đặt',
      description: 'Dịch vụ đăng ký và lắp đặt Internet FPT với tốc độ cao, ổn định và giá cả hợp lý. Chúng tôi cam kết lắp đặt nhanh chóng trong 24h và hỗ trợ khách hàng 24/7.',
      features: [
        'Lắp đặt miễn phí tại nhà',
        'Tốc độ từ 50Mbps đến 1Gbps',
        'Modem WiFi 6 miễn phí',
        'Hỗ trợ kỹ thuật 24/7',
        'Cam kết tốc độ ổn định'
      ],
      pricing: {
        basic: {
          price: '200.000đ',
          features: ['50Mbps', 'Modem WiFi cơ bản', 'Hỗ trợ kỹ thuật', 'Lắp đặt miễn phí']
        },
        premium: {
          price: '350.000đ',
          features: ['200Mbps', 'Modem WiFi 6', 'Hỗ trợ ưu tiên', 'Bảo hành mở rộng', 'Tặng 1 tháng cước']
        },
        enterprise: {
          price: '500.000đ',
          features: ['500Mbps', 'Modem WiFi 6 Pro', 'Hỗ trợ 24/7', 'IP tĩnh', 'SLA 99.9%']
        }
      },
      benefits: [
        'Tốc độ cao ổn định',
        'Bảo mật an toàn',
        'Hỗ trợ đa thiết bị',
        'Dịch vụ chuyên nghiệp'
      ],
      testimonials: [
        { name: 'Nguyễn Văn A', comment: 'Dịch vụ tuyệt vời, lắp đặt nhanh chóng và tốc độ ổn định.', rating: 5 },
        { name: 'Trần Thị B', comment: 'Giá cả hợp lý, chất lượng dịch vụ rất tốt.', rating: 5 },
        { name: 'Lê Văn C', comment: 'Hỗ trợ khách hàng nhiệt tình, chuyên nghiệp.', rating: 4 }
      ]
    },
    news: {
      id: 'news',
      title: 'Tin tức & Khuyến mãi FPT',
      category: 'Thông tin & Ưu đãi',
      description: 'Cập nhật những tin tức mới nhất về sản phẩm, dịch vụ và các chương trình khuyến mãi hấp dẫn từ FPT Telecom.',
      features: [
        'Tin tức công nghệ mới nhất',
        'Khuyến mãi độc quyền',
        'Thông báo bảo trì hệ thống',
        'Hướng dẫn sử dụng dịch vụ',
        'Cập nhật chính sách mới'
      ],
      pricing: {
        basic: {
          price: 'Miễn phí',
          features: ['Tin tức cơ bản', 'Khuyến mãi công khai', 'Email thông báo']
        },
        premium: {
          price: 'Miễn phí',
          features: ['Tin tức độc quyền', 'Khuyến mãi VIP', 'SMS thông báo', 'Ưu tiên hỗ trợ']
        },
        enterprise: {
          price: 'Miễn phí',
          features: ['Tin tức doanh nghiệp', 'Khuyến mãi B2B', 'Tư vấn chuyên biệt', 'Account manager']
        }
      },
      benefits: [
        'Cập nhật nhanh chóng',
        'Thông tin chính xác',
        'Ưu đãi độc quyền',
        'Hỗ trợ tận tình'
      ],
      testimonials: [
        { name: 'Phạm Văn D', comment: 'Luôn cập nhật tin tức mới nhất, rất hữu ích.', rating: 5 },
        { name: 'Hoàng Thị E', comment: 'Các chương trình khuyến mãi rất hấp dẫn.', rating: 4 },
        { name: 'Vũ Văn F', comment: 'Thông tin chính xác và cập nhật thường xuyên.', rating: 5 }
      ]
    },
    support: {
      id: 'support',
      title: 'Hỗ trợ khách hàng 24/7',
      category: 'Dịch vụ chăm sóc',
      description: 'Đội ngũ hỗ trợ khách hàng chuyên nghiệp, sẵn sàng giải đáp mọi thắc mắc và hỗ trợ kỹ thuật 24/7 qua nhiều kênh khác nhau.',
      features: [
        'Hỗ trợ 24/7 qua hotline',
        'Chat trực tuyến',
        'Hỗ trợ qua email',
        'Kỹ thuật viên tận nhà',
        'Hướng dẫn từ xa'
      ],
      pricing: {
        basic: {
          price: 'Miễn phí',
          features: ['Hotline cơ bản', 'Email hỗ trợ', 'FAQ online']
        },
        premium: {
          price: 'Miễn phí',
          features: ['Hotline ưu tiên', 'Chat trực tuyến', 'Hỗ trợ từ xa', 'Kỹ thuật viên tận nhà']
        },
        enterprise: {
          price: 'Miễn phí',
          features: ['Hotline riêng', 'Account manager', 'SLA cam kết', 'Hỗ trợ 24/7']
        }
      },
      benefits: [
        'Phản hồi nhanh chóng',
        'Đội ngũ chuyên nghiệp',
        'Giải pháp hiệu quả',
        'Hỗ trợ đa kênh'
      ],
      testimonials: [
        { name: 'Đỗ Văn G', comment: 'Hỗ trợ rất nhanh và chuyên nghiệp.', rating: 5 },
        { name: 'Bùi Thị H', comment: 'Kỹ thuật viên nhiệt tình, giải quyết vấn đề hiệu quả.', rating: 5 },
        { name: 'Lý Văn I', comment: 'Tổng đài luôn sẵn sàng hỗ trợ, rất hài lòng.', rating: 4 }
      ]
    }
  };

  const handleServiceClick = (serviceKey: keyof typeof serviceData) => {
    setSelectedService(serviceData[serviceKey]);
    setIsModalOpen(true);
  };

  const services = [
    {
      key: 'register' as const,
      icon: <UserPlus className="w-8 h-8" />,
      title: "Đăng ký",
      subtitle: "Ưu tiên lắp đặt nhanh",
      bgColor: "bg-green-600",
      textColor: "text-white",
      bgImage: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      key: 'news' as const,
      icon: <Newspaper className="w-8 h-8" />,
      title: "Tin tức sản phẩm",
      subtitle: "Cập nhật các tin tức, khuyến mãi",
      bgColor: "bg-orange-500",
      textColor: "text-white",
      bgImage: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      key: 'support' as const,
      icon: <Headphones className="w-8 h-8" />,
      title: "Hỗ trợ",
      subtitle: "Tổng đài hỗ trợ 247",
      bgColor: "bg-blue-600",
      textColor: "text-white",
      bgImage: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 -mt-24 md:-mt-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`relative ${service.bgColor} ${service.textColor} p-6 md:p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 cursor-pointer group overflow-hidden`}
              style={{animationDelay: `${index * 0.1}s`}}
              onClick={() => handleServiceClick(service.key)}
            >
              {/* Background Image */}
              <div className="absolute inset-0 opacity-20">
                <img 
                  src={service.bgImage} 
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Content */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center space-x-4 md:space-x-5">
                  <div className="bg-white/25 backdrop-blur-sm p-3 md:p-4 rounded-full group-hover:bg-white/35 transition-all duration-300 group-hover:scale-110 transform shadow-lg">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold group-hover:scale-105 transition-transform duration-300 mb-1">{service.title}</h3>
                    <p className="text-sm md:text-base opacity-90">{service.subtitle}</p>
                  </div>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowRight className="w-6 h-6" />
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/10 rounded-full"></div>
              <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-white/5 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
      
      <ServiceDetails 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        service={selectedService}
      />
    </>
  );
};

export default ServiceCards;