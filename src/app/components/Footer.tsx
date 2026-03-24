import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    products: [
      { name: 'อุปกรณ์มวยไทย', href: '#' },
      { name: 'เสื้อผ้ากีฬา', href: '#' },
      { name: 'อุปกรณ์ฟิตเนส', href: '#' },
      { name: 'สินค้าใหม่', href: '#' },
    ],
    company: [
      { name: 'เกี่ยวกับเรา', href: '#' },
      { name: 'ติดต่อเรา', href: '#' },
      { name: 'ร่วมงานกับเรา', href: '#' },
      { name: 'บล็อก', href: '#' },
    ],
    support: [
      { name: 'คำถามที่พบบ่อย', href: '#' },
      { name: 'นโยบายการจัดส่ง', href: '#' },
      { name: 'นโยบายการคืนสินค้า', href: '#' },
      { name: 'เงื่อนไขการใช้งาน', href: '#' },
    ],
  };

  const paymentMethods = ['💳 Visa', '💳 Mastercard', '📱 PromptPay', '🏪 COD'];

  return (
    <footer className="bg-gradient-to-br from-foreground via-foreground/95 to-primary/20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              MUAY THAI PRO
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              แบรนด์อุปกรณ์กีฬามวยไทยและฟิตเนสอันดับ 1 ของไทย
              คุณภาพพรีเมียม ราคาเป็นธรรม
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-gradient-to-r hover:from-primary hover:to-secondary rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h3 className="font-semibold mb-4 text-white">สินค้า</h3>
            <ul className="space-y-2">
              {footerLinks.products.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-semibold mb-4 text-white">บริษัท</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="font-semibold mb-4 text-white">ช่วยเหลือ</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 text-sm">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-white/50 text-xs">โทรศัพท์</div>
                <div className="text-white">02-XXX-XXXX</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-white/50 text-xs">อีเมล</div>
                <div className="text-white">info@muaythaipro.com</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-white/50 text-xs">ที่อยู่</div>
                <div className="text-white">กรุงเทพฯ 10110</div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="text-center mb-4">
            <h4 className="text-sm font-semibold text-white mb-3">ช่องทางการชำระเงิน</h4>
            <div className="flex flex-wrap justify-center gap-4">
              {paymentMethods.map((method, index) => (
                <div
                  key={index}
                  className="px-4 py-2 bg-white/10 rounded-lg text-sm backdrop-blur-sm"
                >
                  {method}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
            <div>
              © 2026 Muay Thai Pro. All rights reserved.
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors duration-200">
                นโยบายความเป็นส่วนตัว
              </a>
              <a href="#" className="hover:text-primary transition-colors duration-200">
                เงื่อนไขการใช้งาน
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
