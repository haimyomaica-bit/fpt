import React from 'react';

const InternetPlans = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Gói Cước Internet FPT
          </h2>
          <p className="text-lg text-gray-600">
            Lựa chọn gói cước phù hợp với nhu cầu của bạn
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-center mb-4">Gói Cơ Bản</h3>
            <div className="text-center mb-6">
              <span className="text-3xl font-bold text-blue-600">50 Mbps</span>
            </div>
            <p className="text-gray-600 text-center">
              Phù hợp cho gia đình nhỏ, sử dụng cơ bản
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-center mb-4">Gói Nâng Cao</h3>
            <div className="text-center mb-6">
              <span className="text-3xl font-bold text-blue-600">100 Mbps</span>
            </div>
            <p className="text-gray-600 text-center">
              Phù hợp cho gia đình đông người, làm việc từ xa
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-center mb-4">Gói Cao Cấp</h3>
            <div className="text-center mb-6">
              <span className="text-3xl font-bold text-blue-600">200 Mbps</span>
            </div>
            <p className="text-gray-600 text-center">
              Phù hợp cho doanh nghiệp, streaming 4K
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InternetPlans;