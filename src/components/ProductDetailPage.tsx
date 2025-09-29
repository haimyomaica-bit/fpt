import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Check, ShoppingCart, Phone, Users, Shield, Zap, Headphones } from 'lucide-react';
import { serviceCategories } from '../data/products';

const ProductDetailPage = () => {
  const { categoryId, productId } = useParams<{ categoryId: string; productId: string }>();
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'premium' | 'enterprise'>('premium');
  
  const category = serviceCategories.find(cat => cat.id === categoryId);
  const product = category?.products.find(prod => prod.id === productId);

  if (!category || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Sản phẩm không tồn tại</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-700">
            Quay về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'from-blue-500 to-blue-600',
      orange: 'from-orange-500 to-orange-600',
      green: 'from-green-500 to-green-600',
      purple: 'from-purple-500 to-purple-600',
      red: 'from-red-500 to-red-600'
    };
    return colorMap[color as keyof typeof colorMap] || 'from-blue-500 to-blue-600';
  };

  // Mock pricing plans
  const pricingPlans = {
    basic: {
      name: 'Cơ Bản',
      price: product.price,
      features: product.features.slice(0, 3)
    },
    premium: {
      name: 'Nâng Cao',
      price: product.price.replace(/\d+/, (match) => (parseInt(match) * 1.5).toString()),
      features: [...product.features, 'Hỗ trợ ưu tiên', 'Tặng 1 tháng cước']
    },
    enterprise: {
      name: 'Doanh Nghiệp',
      price: product.price.replace(/\d+/, (match) => (parseInt(match) * 2).toString()),
      features: [...product.features, 'SLA cam kết', 'Account manager', 'Hỗ trợ 24/7']
    }
  };

  const benefits = [
    { icon: <Zap className="w-6 h-6" />, title: 'Tốc độ cao', description: 'Hiệu suất vượt trội' },
    { icon: <Shield className="w-6 h-6" />, title: 'Bảo mật', description: 'An toàn tuyệt đối' },
    { icon: <Users className="w-6 h-6" />, title: 'Đa thiết bị', description: 'Kết nối không giới hạn' },
    { icon: <Headphones className="w-6 h-6" />, title: 'Hỗ trợ 24/7', description: 'Luôn sẵn sàng phục vụ' }
  ];

  const testimonials = [
    { name: 'Nguyễn Văn A', comment: 'Sản phẩm tuyệt vời, dịch vụ chuyên nghiệp.', rating: 5 },
    { name: 'Trần Thị B', comment: 'Giá cả hợp lý, chất lượng dịch vụ rất tốt.', rating: 5 },
    { name: 'Lê Văn C', comment: 'Hỗ trợ khách hàng nhiệt tình, chuyên nghiệp.', rating: 4 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className={`bg-gradient-to-r ${getColorClasses(category.color)} text-white py-16`}>
        <div className="max-w-7xl mx-auto px-4">
          <Link 
            to={`/category/${categoryId}`}
            className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Quay về {category.name}
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">{product.name}</h1>
              <p className="text-xl text-white/90 mb-8">{product.description}</p>
              
              <div className="flex items-center space-x-6 mb-8">
                <div className="text-3xl font-bold">{product.price}</div>
                {product.popular && (
                  <div className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center animate-pulse">
                    <Star className="w-4 h-4 mr-1" />
                    PHỔ BIẾN NHẤT
                  </div>
                )}
              </div>
              
              <div className="flex gap-4">
                <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors flex items-center">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Đăng ký ngay
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors flex items-center">
                  <Phone className="w-5 h-5 mr-2" />
                  Tư vấn
                </button>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-80 object-cover rounded-xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Features Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Tính năng nổi bật</h2>
            <div className="space-y-4">
              {product.features.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <Check className="w-6 h-6 text-green-600 mr-4 flex-shrink-0" />
                  <span className="text-gray-700 text-lg">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Lợi ích vượt trội</h3>
            <div className="grid grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="text-blue-600 mb-3">{benefit.icon}</div>
                  <h4 className="font-semibold text-gray-800 mb-2">{benefit.title}</h4>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing Plans */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Chọn gói phù hợp</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(pricingPlans).map(([key, plan]) => (
              <div 
                key={key}
                className={`bg-white border-2 rounded-xl p-8 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  selectedPlan === key 
                    ? 'border-blue-500 shadow-lg transform scale-105' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedPlan(key as any)}
              >
                {key === 'premium' && (
                  <div className="text-center mb-4">
                    <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                      Phổ biến nhất
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{plan.name}</h3>
                  <div className="text-3xl font-bold text-gray-800 mb-1">{plan.price}</div>
                </div>

                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="w-4 h-4 text-green-600 mr-3 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <button 
                  className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                    selectedPlan === key
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {selectedPlan === key ? 'Đã chọn' : 'Chọn gói này'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Testimonials */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Khách hàng nói gì</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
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
          <h2 className="text-3xl font-bold mb-4">Sẵn sàng trải nghiệm?</h2>
          <p className="text-lg mb-8 opacity-90">
            Đăng ký ngay để nhận ưu đãi đặc biệt và được tư vấn miễn phí từ chuyên gia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
              Đăng ký ngay
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors">
              Tư vấn miễn phí
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;