import { Link } from 'react-router';
import { User, ShoppingBag, MapPin, Heart, Settings, LogOut, Package, Clock, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { motion } from 'motion/react';

const orders = [
  {
    id: '#ORD-001',
    date: '2026-03-20',
    total: 2490,
    status: 'delivered',
    items: [
      {
        name: 'ชุดมวยไทยพรีเมียม',
        image: 'https://images.unsplash.com/photo-1517438322307-e67111335449?w=200',
        quantity: 1,
      },
    ],
  },
  {
    id: '#ORD-002',
    date: '2026-03-22',
    total: 1540,
    status: 'shipping',
    items: [
      {
        name: 'เสื้อโปโลกีฬา',
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=200',
        quantity: 1,
      },
      {
        name: 'กางเกงขาสั้นวิ่ง',
        image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=200',
        quantity: 1,
      },
    ],
  },
  {
    id: '#ORD-003',
    date: '2026-03-24',
    total: 3490,
    status: 'processing',
    items: [
      {
        name: 'ถุงมวยหนังแท้',
        image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=200',
        quantity: 1,
      },
    ],
  },
];

const statusConfig = {
  processing: { label: 'กำลังเตรียมสินค้า', icon: Clock, color: 'text-yellow-600 bg-yellow-50' },
  shipping: { label: 'กำลังจัดส่ง', icon: Package, color: 'text-blue-600 bg-blue-50' },
  delivered: { label: 'จัดส่งสำเร็จ', icon: CheckCircle, color: 'text-green-600 bg-green-50' },
};

export default function ProfilePage() {
  return (
    <div className="bg-background min-h-screen pb-16">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-primary to-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-5xl">
              👤
            </div>
            <div>
              <h1 className="text-3xl mb-1">สมชาย ใจดี</h1>
              <p className="opacity-90">somchai@email.com</p>
              <p className="opacity-90">090-123-4567</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-24">
              <nav className="space-y-2">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-primary text-white transition">
                  <ShoppingBag className="w-5 h-5" />
                  <span>คำสั่งซื้อของฉัน</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted transition">
                  <Heart className="w-5 h-5" />
                  <span>รายการโปรด</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted transition">
                  <MapPin className="w-5 h-5" />
                  <span>ที่อยู่จัดส่ง</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted transition">
                  <User className="w-5 h-5" />
                  <span>ข้อมูลส่วนตัว</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted transition">
                  <Settings className="w-5 h-5" />
                  <span>ตั้งค่า</span>
                </button>
                <Link
                  to="/"
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 text-red-600 transition"
                >
                  <LogOut className="w-5 h-5" />
                  <span>ออกจากระบบ</span>
                </Link>
              </nav>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <h2 className="text-2xl mb-6">คำสั่งซื้อของฉัน</h2>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground">กำลังเตรียมสินค้า</span>
                  <Clock className="w-6 h-6 text-yellow-600" />
                </div>
                <p className="text-3xl text-yellow-600">1</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground">กำลังจัดส่ง</span>
                  <Package className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-3xl text-blue-600">1</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground">จัดส่งสำเร็จ</span>
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-3xl text-green-600">1</p>
              </div>
            </div>

            {/* Orders */}
            <div className="space-y-4">
              {orders.map((order) => {
                const StatusIcon = statusConfig[order.status].icon;
                return (
                  <div key={order.id} className="bg-white rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
                      <div>
                        <h3 className="text-lg mb-1">{order.id}</h3>
                        <p className="text-sm text-muted-foreground">{order.date}</p>
                      </div>
                      <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${statusConfig[order.status].color}`}>
                        <StatusIcon className="w-5 h-5" />
                        <span>{statusConfig[order.status].label}</span>
                      </div>
                    </div>

                    <div className="space-y-3 mb-4">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <p className="mb-1">{item.name}</p>
                            <p className="text-sm text-muted-foreground">จำนวน: {item.quantity}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">ยอดรวม</p>
                        <p className="text-2xl text-primary">฿{order.total.toLocaleString()}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-6 py-2 border-2 border-primary text-primary rounded-xl hover:bg-primary hover:text-white transition">
                          ดูรายละเอียด
                        </button>
                        {order.status === 'delivered' && (
                          <button className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:shadow-lg transition">
                            ซื้ออีกครั้ง
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
