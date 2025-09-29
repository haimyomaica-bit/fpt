import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';

const FloatingButtons = () => {
  return (
    <div className="fixed left-2 md:left-4 bottom-4 z-50 space-y-3">
      {/* Chat Button */}
      <button className="bg-blue-500 hover:bg-blue-600 text-white p-3 md:p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 animate-bounce">
        <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
      </button>
      
      {/* Phone Button */}
      <button className="bg-red-500 hover:bg-red-600 text-white p-3 md:p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 animate-pulse">
        <Phone className="w-5 h-5 md:w-6 md:h-6" />
      </button>
    </div>
  );
};

export default FloatingButtons;