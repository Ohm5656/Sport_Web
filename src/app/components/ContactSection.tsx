import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Send } from 'lucide-react';
import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'โทรศัพท์',
      content: '02-XXX-XXXX',
      link: 'tel:02XXXXXXX',
    },
    {
      icon: Mail,
      title: 'อีเมล',
      content: 'info@muaythaipro.com',
      link: 'mailto:info@muaythaipro.com',
    },
    {
      icon: MapPin,
      title: 'ที่อยู่',
      content: '123 ถนนสุขุมวิท กรุงเทพฯ 10110',
      link: '#',
    },
  ];

  const socialMedia = [
    { icon: Facebook, link: '#', color: 'hover:bg-blue-600' },
    { icon: Instagram, link: '#', color: 'hover:bg-pink-600' },
    { icon: Twitter, link: '#', color: 'hover:bg-sky-500' },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-muted/30 via-white to-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">ติดต่อเรา</h2>
          <p className="text-lg text-muted-foreground">มีคำถามหรือต้องการสอบถามข้อมูล? ติดต่อเราได้เลย</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-border/50">
            <h3 className="text-2xl font-bold text-foreground mb-6">ส่งข้อความถึงเรา</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  ชื่อ-นามสกุล
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-input-background focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                  placeholder="กรุณากรอกชื่อ-นามสกุล"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  อีเมล
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-input-background focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                  placeholder="example@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  ข้อความ
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-input-background focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200 resize-none"
                  placeholder="พิมพ์ข้อความของคุณที่นี่..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-medium flex items-center justify-center gap-2 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-[1.02] transition-all duration-300"
              >
                <Send className="w-5 h-5" />
                <span>ส่งข้อความ</span>
              </button>
            </form>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-6">
            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <a
                    key={index}
                    href={info.link}
                    className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-border/50"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{info.title}</h4>
                      <p className="text-muted-foreground">{info.content}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-border/50">
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                  <p className="text-foreground font-medium">แผนที่ตำแหน่งร้าน</p>
                  <p className="text-sm text-muted-foreground mt-2">123 ถนนสุขุมวิท กรุงเทพฯ</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-border/50">
              <h4 className="font-semibold text-foreground mb-4 text-center">ติดตามเราได้ที่</h4>
              <div className="flex justify-center gap-4">
                {socialMedia.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.link}
                      className={`w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                    >
                      <Icon className="w-6 h-6" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
