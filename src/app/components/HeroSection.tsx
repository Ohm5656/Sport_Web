import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from './ImageWithFallback';
import { motion } from 'motion/react';

export default function HeroSection() {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-muted to-secondary/20">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 text-center lg:text-left"
        >
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-full">
            <span className="text-primary">New Collection 2026</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
            Premium Muay Thai
            <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              & Sportswear
            </span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0">
            เสื้อผ้าและอุปกรณ์กีฬาคุณภาพสูง สำหรับนักกีฬามวยไทยและผู้ที่รักการออกกำลังกาย
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              to="/category/muaythai"
              className="group px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-full shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>เลือกซื้อสินค้า</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              to="/category/new"
              className="px-8 py-4 bg-white/80 backdrop-blur-sm text-foreground border border-border rounded-full hover:bg-white hover:border-primary/30 transition-all duration-300 text-center"
            >
              ดูคอลเลคชั่น
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 justify-center lg:justify-start pt-8">
            <div>
              <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">10K+</div>
              <div className="text-sm text-muted-foreground">ลูกค้าพึงพอใจ</div>
            </div>
            <div>
              <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">500+</div>
              <div className="text-sm text-muted-foreground">สินค้าคุณภาพ</div>
            </div>
            <div>
              <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">5★</div>
              <div className="text-sm text-muted-foreground">รีวิวจากลูกค้า</div>
            </div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&h=900&fit=crop"
              alt="Muay Thai Athlete"
              className="w-full h-[500px] object-cover"
            />
            {/* Glassmorphism Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
          </div>

          {/* Floating Card */}
          <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">ส่งฟรีทั่วประเทศ</div>
                <div className="text-lg font-bold text-foreground">สำหรับยอดซื้อ 1,500 บาทขึ้นไป</div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
                <span className="text-2xl">🚚</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
