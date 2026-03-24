import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { motion } from 'motion/react';

const categoryData = {
  men: { name: 'ผู้ชาย', icon: '👨' },
  women: { name: 'ผู้หญิง', icon: '👩' },
  kids: { name: 'เด็ก', icon: '👶' },
  muaythai: { name: 'อุปกรณ์มวยไทย', icon: '🥊' },
  promotion: { name: 'โปรโมชั่น', icon: '🏷️' },
  new: { name: 'สินค้าใหม่', icon: '✨' },
};

const products = [
  {
    id: 1,
    name: 'ชุดมวยไทยพรีเมียม - สีน้ำเงิน',
    price: 2490,
    originalPrice: 3200,
    image: 'https://images.unsplash.com/photo-1517438322307-e67111335449?w=500',
    badge: 'SALE',
    rating: 4.8,
  },
  {
    id: 2,
    name: 'เสื้อโปโลกีฬา - Modern Fit',
    price: 890,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
    badge: 'NEW',
    rating: 4.9,
  },
  {
    id: 3,
    name: 'กางเกงขาสั้นวิ่ง - Dry Fit',
    price: 650,
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500',
    rating: 4.7,
  },
  {
    id: 4,
    name: 'เสื้อกล้ามฟิตเนส - Premium',
    price: 590,
    originalPrice: 790,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500',
    badge: 'SALE',
    rating: 4.6,
  },
  {
    id: 5,
    name: 'ชุดออกกำลังกาย Set',
    price: 1690,
    image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=500',
    badge: 'NEW',
    rating: 4.9,
  },
  {
    id: 6,
    name: 'รองเท้าวิ่ง - Ultra Light',
    price: 2990,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    rating: 4.8,
  },
  {
    id: 7,
    name: 'ถุงมวยหนังแท้ - Pro Series',
    price: 3490,
    originalPrice: 4200,
    image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=500',
    badge: 'SALE',
    rating: 5.0,
  },
  {
    id: 8,
    name: 'ผ้าพันมือมวยไทย',
    price: 390,
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=500',
    rating: 4.5,
  },
];

export default function CategoryPage() {
  const { slug } = useParams();
  const [sortBy, setSortBy] = useState('popular');
  const [showFilter, setShowFilter] = useState(false);

  const category = categoryData[slug as keyof typeof categoryData] || categoryData.muaythai;

  return (
    <div className="bg-background min-h-screen pb-16">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Link to="/" className="flex items-center gap-2 mb-4 hover:opacity-80 transition">
            <ArrowLeft className="w-5 h-5" />
            <span>กลับหน้าหลัก</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-5xl">{category.icon}</span>
            <h1 className="text-4xl">{category.name}</h1>
          </div>
          <p className="mt-2 opacity-90">พบ {products.length} สินค้า</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="sticky top-16 z-10 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-primary hover:text-white transition"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span>ตัวกรอง</span>
          </button>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 rounded-lg border border-border bg-white focus:border-primary focus:outline-none"
          >
            <option value="popular">ยอดนิยม</option>
            <option value="newest">ใหม่ล่าสุด</option>
            <option value="price-low">ราคา: ต่ำ → สูง</option>
            <option value="price-high">ราคา: สูง → ต่ำ</option>
            <option value="rating">คะแนนสูงสุด</option>
          </select>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilter && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-white border-b border-border"
        >
          <div className="max-w-7xl mx-auto px-4 py-6 grid md:grid-cols-4 gap-6">
            <div>
              <h3 className="mb-3">ราคา</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>ต่ำกว่า 500 บาท</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>500 - 1,000 บาท</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>1,000 - 2,000 บาท</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>มากกว่า 2,000 บาท</span>
                </label>
              </div>
            </div>
            <div>
              <h3 className="mb-3">ไซส์</h3>
              <div className="space-y-2">
                {['S', 'M', 'L', 'XL', '2XL'].map((size) => (
                  <label key={size} className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span>{size}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-3">สี</h3>
              <div className="flex gap-2 flex-wrap">
                {['#2B88D9', '#EF4444', '#000000', '#FFFFFF', '#22C55E', '#F59E0B'].map((color) => (
                  <button
                    key={color}
                    className="w-10 h-10 rounded-full border-2 border-border hover:border-primary transition"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-3">แบรนด์</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>Thai Fighter</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>Muay Pro</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span>Sport Elite</span>
                </label>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
