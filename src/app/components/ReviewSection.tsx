import { Star, Quote } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

export default function ReviewSection() {
  const reviews = [
    {
      name: 'สมชาย วงศ์ไทย',
      role: 'นักมวยมืออาชีพ',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      rating: 5,
      comment: 'สินค้าคุณภาพดีมาก ใช้งานได้จริง ผ้าระบายอากาศได้ดี ใส่สบาย เหมาะสำหรับการฝึกซ้อมหนัก ๆ แนะนำเลยครับ!',
    },
    {
      name: 'วรรณา ศรีสุข',
      role: 'เทรนเนอร์ฟิตเนส',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      rating: 5,
      comment: 'ประทับใจมากค่ะ ดีไซน์สวย ใส่แล้วดูดี วัสดุคุณภาพสูง บริการจัดส่งรวดเร็ว ราคาคุ้มค่ามาก จะกลับมาซื้ออีกแน่นอน',
    },
    {
      name: 'ธนพล มั่นคง',
      role: 'นักกีฬามวยไทย',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      rating: 5,
      comment: 'ถุงมือชกคุณภาพดีมาก ใช้มาหลายเดือนยังทนทาน น้ำหนักกำลังดี ช่วยป้องกันบาดเจ็บได้ดี ราคาสมเหตุสมผล',
    },
    {
      name: 'ปิยะนุช จันทร์สว่าง',
      role: 'ผู้รักการออกกำลังกาย',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      rating: 5,
      comment: 'รักเลยค่ะ เสื้อผ้าเนื้อดี ใส่สบาย ดีไซน์ทันสมัย เหมาะกับการออกกำลังกายทุกประเภท บริการดีเยี่ยมค่ะ',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">รีวิวจากลูกค้า</h2>
          <p className="text-lg text-muted-foreground">ความประทับใจจากผู้ใช้งานจริง</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-muted/30 to-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-border/50"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                <Quote className="w-12 h-12 text-primary" />
              </div>

              {/* Profile */}
              <div className="flex items-center gap-4 mb-4">
                <div className="relative">
                  <ImageWithFallback
                    src={review.image}
                    alt={review.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center border-2 border-white">
                    <span className="text-xs">✓</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{review.name}</h3>
                  <p className="text-sm text-muted-foreground">{review.role}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Comment */}
              <p className="text-sm text-foreground/80 leading-relaxed">{review.comment}</p>

              {/* Gradient Border on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Overall Rating */}
        <div className="mt-12 p-8 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl border border-primary/20">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="text-center">
              <div className="text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                4.9/5
              </div>
              <div className="flex justify-center gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground">จาก 10,000+ รีวิว</p>
            </div>
            <div className="h-20 w-px bg-border hidden md:block"></div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-foreground mb-2">ลูกค้าพึงพอใจมากกว่า 98%</h3>
              <p className="text-muted-foreground max-w-md">
                ความไว้วางใจจากนักกีฬาและผู้รักการออกกำลังกายทั่วประเทศ
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
