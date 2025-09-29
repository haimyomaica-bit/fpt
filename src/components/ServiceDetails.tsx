import React, { useState } from 'react';
import { X, Check, Star, Users, Zap, Shield, Headphones } from 'lucide-react';

interface ServiceDetailsProps {
  isOpen: boolean;
  onClose: () => void;
  service: {
    id: string;
    title: string;
    category: string;
    description: string;
    features: string[];
    pricing: {
      basic: { price: string; features: string[] };
      premium: { price: string; features: string[] };
      enterprise: { price: string; features: string[] };
    };
    benefits: string[];
    testimonials: { name: string; comment: string; rating: number }[];
  } | null;
}

const ServiceDetails: React.FC<ServiceDetailsProps> = ({ isOpen, onClose, service }) => {
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'premium' | 'enterprise'>('premium');

  if (!isOpen || !service) return null;

  const plans = [
    { key: 'basic' as const, name: 'Cơ Bản', color: 'blue' },
    { key: 'premium' as const, name: 'Nâng Cao', color: 'orange', popular: true },
    { key: 'enterprise' as const, name: 'Doanh Nghiệp', color: 'purple' }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto animate-fadeIn">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-2xl">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">{service.title}</h2>
            <p className="text-gray-600 mt-1">{service.category}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Service Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Tổng quan dịch vụ</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">{service.description}</p>
              
              <div className="space-y-3">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <Check className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-xl p-6">
              <h4 className="text-xl font-bold text-gray-800 mb-4">Lợi ích nổi bật</h4>
              <div className="grid grid-cols-2 gap-4">
                {service.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      {index === 0 && <Zap className="w-4 h-4 text-white" />}
                      {index === 1 && <Shield className="w-4 h-4 text-white" />}
                      {index === 2 && <Users className="w-4 h-4 text-white" />}
                      {index === 3 && <Headphones className="w-4 h-4 text-white" />}
                    </div>
                    <span className="text-gray-700 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing Plans */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">Chọn gói phù hợp với bạn</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <div 
                  key={plan.key}
                  className={`relative bg-white border-2 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                    selectedPlan === plan.key 
                      ? `border-${plan.color}-500 shadow-lg` 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedPlan(plan.key)}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                        Phổ biến nhất
                      </span>
                    </div>
                  )}
                  
                  <div className="text-center mb-6">
                    <h4 className="text-xl font-bold text-gray-800 mb-2">{plan.name}</h4>
                    <div className="text-3xl font-bold text-gray-800 mb-1">
                      {service.pricing[plan.key].price}
                    </div>
                    <span className="text-gray-600">/tháng</span>
                  </div>

                  <div className="space-y-3 mb-6">
                    {service.pricing[plan.key].features.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <Check className="w-4 h-4 text-green-600 mr-3 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button 
                    className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                      selectedPlan === plan.key
                        ? `bg-${plan.color}-600 text-white hover:bg-${plan.color}-700`
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {selectedPlan === plan.key ? 'Đã chọn' : 'Chọn gói này'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Testimonials */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">Khách hàng nói gì về chúng tôi</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="ml-3">
                      <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                      <div className="flex items-center">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">"{testimonial.comment}"</p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-blue-600 to-orange-600 rounded-xl p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">Sẵn sàng bắt đầu?</h3>
            <p className="text-lg mb-6 opacity-90">
              Đăng ký ngay để nhận ưu đãi đặc biệt và được tư vấn miễn phí
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Đăng ký ngay
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Tư vấn miễn phí
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;