import { Award, Shield, Truck, Heart } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

export default function AboutSection() {
  const features = [
    {
      icon: Award,
      title: 'คุณภาพพรีเมียม',
      description: 'สินค้าคุณภาพสูง ได้มาตรฐานสากล',
    },
    {
      icon: Shield,
      title: 'รับประกันคุณภาพ',
      description: 'รับประกันสินค้า 100%',
    },
    {
      icon: Truck,
      title: 'จัดส่งรวดเร็ว',
      description: 'ส่งฟรีทั่วประเทศ ยอดซื้อ 1,500+',
    },
    {
      icon: Heart,
      title: 'บริการใส่ใจ',
      description: 'ทีมงานพร้อมดูแลตลอด 24/7',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-muted/30 via-white to-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1555597673-b21d5c935865?w=700&h=700&fit=crop"
                alt="Muay Thai Story"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent"></div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-2xl">
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  15+
                </div>
                <div className="text-sm text-muted-foreground">ปีของความเชี่ยวชาญ</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-full">
              <span className="text-primary font-medium">เกี่ยวกับเรา</span>
            </div>

            <h2 className="text-4xl font-bold text-foreground leading-tight">
              แบรนด์อุปกรณ์กีฬา
              <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                มวยไทยอันดับ 1
              </span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              เราคือผู้เชี่ยวชาญด้านอุปกรณ์กีฬามวยไทยและฟิตเนส ที่มีประสบการณ์มากกว่า 15 ปี
              ในการคัดสรรและผลิตสินค้าคุณภาพสูงสำหรับนักกีฬามืออาชีพและผู้รักการออกกำลังกาย
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              ทุกชิ้นงานของเราผ่านการคัดสรรวัตถุดิบอย่างพิถีพิถัน
              เพื่อให้คุณได้รับประสบการณ์การใช้งานที่ดีที่สุด ทั้งในเรื่องความทนทาน
              ความสวยงาม และความสบายในการสวมใส่
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
