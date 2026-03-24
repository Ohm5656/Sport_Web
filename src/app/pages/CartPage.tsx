import { Link, useNavigate } from 'react-router';
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { motion } from 'motion/react';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="bg-background min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-center px-4">
          <ShoppingBag className="w-24 h-24 mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-2xl mb-2">ตะกร้าสินค้าว่างเปล่า</h2>
          <p className="text-muted-foreground mb-6">เพิ่มสินค้าเข้าตะกร้าเพื่อทำการสั่งซื้อ</p>
          <Link
            to="/"
            className="inline-block px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:shadow-lg transition"
          >
            เลือกซื้อสินค้า
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen pb-24">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-16 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-foreground hover:text-primary transition">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <h1 className="text-2xl">ตะกร้าสินค้า</h1>
          </div>
          <span className="text-muted-foreground">({items.length} รายการ)</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={`${item.id}-${item.size}-${item.color}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white rounded-2xl p-4 shadow-lg flex gap-4"
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-xl object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg mb-1 truncate">{item.name}</h3>
                  <div className="flex gap-2 text-sm text-muted-foreground mb-2">
                    {item.size && <span>ไซส์: {item.size}</span>}
                    {item.color && <span>สี: {item.color}</span>}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl text-primary">฿{item.price.toLocaleString()}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-lg bg-muted hover:bg-primary hover:text-white transition flex items-center justify-center"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-lg bg-muted hover:bg-primary hover:text-white transition flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-2 w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-28">
              <h2 className="text-xl mb-6">สรุปคำสั่งซื้อ</h2>
              <div className="space-y-3 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ยอดรวม</span>
                  <span>฿{getTotalPrice().toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ค่าจัดส่ง</span>
                  <span className="text-green-600">ฟรี</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ส่วนลด</span>
                  <span className="text-red-600">-฿0</span>
                </div>
              </div>
              <div className="flex justify-between text-xl mb-6">
                <span>ยอดรวมทั้งสิ้น</span>
                <span className="text-primary">฿{getTotalPrice().toLocaleString()}</span>
              </div>
              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:shadow-lg hover:scale-105 transition"
              >
                ดำเนินการชำระเงิน
              </button>
              <Link to="/" className="block text-center mt-4 text-primary hover:underline">
                เลือกซื้อสินค้าเพิ่ม
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
