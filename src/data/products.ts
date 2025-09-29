import { ServiceCategory } from '../types';

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'internet',
    name: 'Internet Cáp Quang',
    description: 'Dịch vụ Internet tốc độ cao với công nghệ cáp quang hiện đại',
    icon: '🌐',
    color: 'blue',
    products: [
      {
        id: 'fpt-basic',
        name: 'Gói Cước FPT Basic',
        description: 'Gói Internet cơ bản phù hợp cho gia đình nhỏ',
        price: '200.000đ/tháng',
        features: ['50Mbps download/upload', 'Modem WiFi miễn phí', 'Hỗ trợ 24/7', 'Lắp đặt miễn phí'],
        image: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'internet'
      },
      {
        id: 'fpt-premium',
        name: 'Gói Cước FPT Premium',
        description: 'Gói Internet cao cấp cho gia đình đông người',
        price: '350.000đ/tháng',
        features: ['200Mbps download/upload', 'Modem WiFi 6', 'Hỗ trợ ưu tiên', 'Tặng 1 tháng cước'],
        image: 'https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'internet',
        popular: true
      },
      {
        id: 'fpt-enterprise',
        name: 'Gói Cước Doanh Nghiệp',
        description: 'Giải pháp Internet chuyên nghiệp cho doanh nghiệp',
        price: '500.000đ/tháng',
        features: ['500Mbps download/upload', 'IP tĩnh', 'SLA 99.9%', 'Hỗ trợ kỹ thuật riêng'],
        image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'internet'
      },
      {
        id: 'combo-internet-tv',
        name: 'Internet + Truyền Hình',
        description: 'Combo tiết kiệm Internet và Truyền hình',
        price: '450.000đ/tháng',
        features: ['300Mbps Internet', '130+ kênh HD', 'FPT Play Box', 'Tiết kiệm 20%'],
        image: 'https://images.pexels.com/photos/1201996/pexels-photo-1201996.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'internet'
      }
    ]
  },
  {
    id: 'entertainment',
    name: 'FPT Play Giải Trí',
    description: 'Dịch vụ giải trí đa phương tiện với nội dung phong phú',
    icon: '📺',
    color: 'orange',
    products: [
      {
        id: 'fpt-tv',
        name: 'Truyền Hình FPT',
        description: '130+ kênh truyền hình HD chất lượng cao',
        price: '150.000đ/tháng',
        features: ['130+ kênh HD', 'Kênh quốc tế', 'Chương trình độc quyền', 'Xem lại 7 ngày'],
        image: 'https://images.pexels.com/photos/1201996/pexels-photo-1201996.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'entertainment'
      },
      {
        id: 'fpt-play-max',
        name: 'Gói Max',
        description: 'Phim bom tấn Hollywood và nội dung cao cấp',
        price: '200.000đ/tháng',
        features: ['Phim Hollywood mới nhất', 'Nội dung 4K', 'Không quảng cáo', 'Xem offline'],
        image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'entertainment',
        popular: true
      },
      {
        id: 'fpt-play-vip',
        name: 'Gói Vip',
        description: 'Nội dung độc quyền và giải trí cao cấp',
        price: '300.000đ/tháng',
        features: ['Nội dung độc quyền', 'Live sports', 'Phim Việt hot', 'Đa thiết bị'],
        image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'entertainment'
      },
      {
        id: 'fpt-play-izi',
        name: 'Gói IZI',
        description: 'Giải trí gia đình với nội dung phù hợp mọi lứa tuổi',
        price: '100.000đ/tháng',
        features: ['Nội dung gia đình', 'Phim thiếu nhi', 'Chương trình giáo dục', 'Kiểm soát nội dung'],
        image: 'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'entertainment'
      }
    ]
  },
  {
    id: 'smarthome',
    name: 'Smart Home',
    description: 'Giải pháp nhà thông minh hiện đại và tiện ích',
    icon: '🏠',
    color: 'green',
    products: [
      {
        id: 'fpt-camera',
        name: 'FPT Camera',
        description: 'Hệ thống camera giám sát an ninh 24/7',
        price: '500.000đ/bộ',
        features: ['Camera 2MP Full HD', 'Xem từ xa qua app', 'Lưu trữ cloud', 'Cảnh báo chuyển động'],
        image: 'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'smarthome'
      },
      {
        id: 'fpt-play-box',
        name: 'FPT Play Box',
        description: 'Android TV Box 4K với nhiều tính năng giải trí',
        price: '1.500.000đ/bộ',
        features: ['Android TV 4K', 'Kho ứng dụng phong phú', 'Điều khiển giọng nói', 'Kết nối WiFi 6'],
        image: 'https://images.pexels.com/photos/1201996/pexels-photo-1201996.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'smarthome',
        popular: true
      },
      {
        id: 'foxpay',
        name: 'Foxpay',
        description: 'Giải pháp thanh toán thông minh và tiện lợi',
        price: 'Miễn phí',
        features: ['Thanh toán không tiếp xúc', 'Tích điểm thưởng', 'Bảo mật cao', 'Dễ sử dụng'],
        image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'smarthome'
      },
      {
        id: 'fpt-ihome',
        name: 'FPT iHome',
        description: 'Hệ thống nhà thông minh tích hợp',
        price: '2.000.000đ/bộ',
        features: ['Điều khiển tập trung', 'Tự động hóa', 'Tiết kiệm năng lượng', 'Bảo mật cao'],
        image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'smarthome'
      }
    ]
  },
  {
    id: 'utilities',
    name: 'Tiện Ích',
    description: 'Các dịch vụ tiện ích bổ sung cho trải nghiệm hoàn hảo',
    icon: '⚡',
    color: 'purple',
    products: [
      {
        id: 'sim-fpt',
        name: 'Sim FPT',
        description: 'Sim 4G/5G không giới hạn với tốc độ cao',
        price: '150.000đ/tháng',
        features: ['4G/5G không giới hạn', 'Gọi nội mạng miễn phí', 'SMS không giới hạn', 'Roaming quốc tế'],
        image: 'https://images.pexels.com/photos/163065/mobile-phone-android-apps-phone-163065.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'utilities'
      },
      {
        id: 'f-safe-go',
        name: 'F-Safe Go',
        description: 'Giải pháp bảo mật toàn diện cho thiết bị',
        price: '50.000đ/tháng',
        features: ['Chống virus', 'Tường lửa', 'Kiểm soát truy cập', 'Bảo vệ trẻ em'],
        image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'utilities',
        popular: true
      },
      {
        id: 'ultra-fast',
        name: 'Ultra Fast',
        description: 'Dịch vụ tăng tốc gaming và streaming',
        price: '100.000đ/tháng',
        features: ['Tăng tốc gaming', 'Giảm ping', 'Ưu tiên băng thông', 'Tối ưu streaming'],
        image: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'utilities'
      },
      {
        id: 'f-game',
        name: 'F-Game',
        description: 'Nền tảng game online mượt mà',
        price: '200.000đ/tháng',
        features: ['Game online mượt mà', 'Server riêng', 'Ping thấp', 'Hỗ trợ 24/7'],
        image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'utilities'
      }
    ]
  },
  {
    id: 'enterprise',
    name: 'Dịch Vụ Doanh Nghiệp',
    description: 'Giải pháp công nghệ chuyên nghiệp cho doanh nghiệp',
    icon: '🏢',
    color: 'red',
    products: [
      {
        id: 'sms-brandname',
        name: 'SMS Brandname',
        description: 'Dịch vụ tin nhắn thương hiệu chuyên nghiệp',
        price: '500đ/tin nhắn',
        features: ['Tin nhắn thương hiệu', 'Tỷ lệ gửi cao', 'Báo cáo chi tiết', 'API tích hợp'],
        image: 'https://images.pexels.com/photos/163065/mobile-phone-android-apps-phone-163065.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'enterprise'
      },
      {
        id: 'fixed-phone',
        name: 'Điện Thoại Cố Định',
        description: 'Tổng đài doanh nghiệp chuyên nghiệp',
        price: '300.000đ/tháng',
        features: ['Tổng đài đa năng', 'Ghi âm cuộc gọi', 'Báo cáo thống kê', 'Tích hợp CRM'],
        image: 'https://images.pexels.com/photos/33999/communication-vintage-technology-phone.jpg?auto=compress&cs=tinysrgb&w=400',
        category: 'enterprise'
      },
      {
        id: 'number-rental',
        name: 'Thuê Đầu Số',
        description: 'Dịch vụ thuê số điện thoại riêng cho doanh nghiệp',
        price: '1.000.000đ/tháng',
        features: ['Số điện thoại riêng', 'Tùy chỉnh số đẹp', 'Chuyển hướng cuộc gọi', 'Báo cáo chi tiết'],
        image: 'https://images.pexels.com/photos/163065/mobile-phone-android-apps-phone-163065.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'enterprise'
      },
      {
        id: 'zalo-zns',
        name: 'Zalo ZNS',
        description: 'Dịch vụ tin nhắn Zalo cho doanh nghiệp',
        price: '800đ/tin nhắn',
        features: ['Tin nhắn Zalo', 'Template đa dạng', 'Tỷ lệ đọc cao', 'Tích hợp dễ dàng'],
        image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'enterprise',
        popular: true
      },
      {
        id: 'econtract',
        name: 'FPT EContract',
        description: 'Giải pháp hợp đồng điện tử an toàn',
        price: '50.000đ/hợp đồng',
        features: ['Ký số hợp pháp', 'Lưu trữ an toàn', 'Tích hợp API', 'Báo cáo thống kê'],
        image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'enterprise'
      },
      {
        id: 'leased-line',
        name: 'Leased Line',
        description: 'Đường truyền riêng tốc độ cao cho doanh nghiệp',
        price: '2.000.000đ/tháng',
        features: ['Đường truyền riêng', 'Băng thông cam kết', 'SLA 99.9%', 'Hỗ trợ 24/7'],
        image: 'https://images.pexels.com/photos/159304/network-cable-ethernet-computer-159304.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'enterprise'
      }
    ]
  }
];