import { Link } from 'react-router';
import { Home, Search } from 'lucide-react';
import { motion } from 'motion/react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="mb-8">
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-9xl mb-4"
          >
            🥊
          </motion.div>
          <h1 className="text-8xl mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            404
          </h1>
          <h2 className="text-3xl mb-2">ไม่พบหน้าที่ค้นหา</h2>
          <p className="text-muted-foreground text-lg">
            ขออภัย เราไม่พบหน้าที่คุณกำลังมองหา
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <Link
            to="/"
            className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:shadow-lg hover:scale-105 transition"
          >
            <Home className="w-5 h-5" />
            <span>กลับหน้าหลัก</span>
          </Link>
          <Link
            to="/category/muaythai"
            className="flex items-center gap-2 px-8 py-4 border-2 border-primary text-primary rounded-xl hover:bg-primary hover:text-white transition"
          >
            <Search className="w-5 h-5" />
            <span>ดูสินค้า</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
