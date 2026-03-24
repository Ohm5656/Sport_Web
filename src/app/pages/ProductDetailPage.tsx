import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft, Heart, Share2, ShoppingCart, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

const productData = {
  1: {
    id: 1,
    name: 'ชุดมวยไทยพรีเมียม - สีน้ำเงิน',
    price: 2490,
    originalPrice: 3200,
    rating: 4.8,
    reviews: 156,
    images: [
      'https://images.unsplash.com/photo-1517438322307-e67111335449?w=800',
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
    ],
    description: 'ชุดมวยไทยคุณภาพพรีเมียม ผลิตจากผ้าไมโครไฟเบอร์เกรดเอ ระบายอากาศได้ดี ไม่อับชื้น เหมาะสำหรับการฝึกซ้อมและการแข่งขัน',
    features: [
      'ผ้าไมโครไฟเบอร์เกรดเอ ระบายอากาศดีเยี่ยม',
      'เย็บตะเข็บแข็งแรง ทนทาน',
      'ดีไซน์สวยงาม เข้ารูป',
      'ผลิตในประเทศไทย',
    ],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: ['น้ำเงิน', 'แดง', 'ดำ', 'ขาว'],
    stock: 15,
  },
  2: {
    id: 2,
    name: 'เสื้อโปโลกีฬา - Modern Fit',
    price: 890,
    originalPrice: 0,
    rating: 4.9,
    reviews: 89,
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800',
      'https://images.unsplash.com/photo-1598032895397-7d2e1d01c2f3?w=800',
    ],
    description: 'เสื้อโปโลกีฬาผ้าเนื้อดี ระบายอากาศได้ดี ไม่อับชื้น เหมาะสำหรับการออกกำลังกาย',
    features: [
      'ผ้า Dry-Fit ระบายอากาศดี',
      'ดูดซับเหงื่อได้ดีเยี่ยม',
      'ไม่ยับง่าย เก็บรักษาง่าย',
      'สีไม่ตก ไม่ซีด',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['น้ำเงิน', 'เทา', 'ดำ'],
    stock: 28,
  },
};

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);

  const product = productData[Number(id) as keyof typeof productData] || productData[1];

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('กรุณาเลือกไซส์และสี');
      return;
    }
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size: selectedSize,
        color: selectedColor,
      });
    }
    alert('เพิ่มสินค้าในตะกร้าแล้ว!');
  };

  return (
    <div className="bg-background min-h-screen pb-16">
      {/* Back Button */}
      <div className="bg-white border-b border-border sticky top-16 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-foreground hover:text-primary transition">
            <ArrowLeft className="w-5 h-5" />
            <span>กลับ</span>
          </Link>
          <div className="flex gap-3">
            <button
              onClick={() => setLiked(!liked)}
              className={`p-2 rounded-full ${liked ? 'bg-red-50 text-red-500' : 'bg-muted text-foreground'} transition`}
            >
              <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
            </button>
            <button className="p-2 rounded-full bg-muted text-foreground hover:bg-primary hover:text-white transition">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg mb-4">
              <ImageWithFallback
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full aspect-square object-cover"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`flex-shrink-0 rounded-xl overflow-hidden border-2 transition ${
                    selectedImage === idx ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <ImageWithFallback src={img} alt={`${product.name} ${idx + 1}`} className="w-20 h-20 object-cover" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h1 className="text-3xl mb-2">{product.name}</h1>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-lg">{product.rating}</span>
                </div>
                <span className="text-muted-foreground">({product.reviews} รีวิว)</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl text-primary">฿{product.price.toLocaleString()}</span>
                {product.originalPrice > 0 && (
                  <span className="text-xl text-muted-foreground line-through">
                    ฿{product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="mb-3">เลือกไซส์</h3>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-2 rounded-lg border-2 transition ${
                      selectedSize === size
                        ? 'border-primary bg-primary text-white'
                        : 'border-border hover:border-primary'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="mb-3">เลือกสี</h3>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-6 py-2 rounded-lg border-2 transition ${
                      selectedColor === color
                        ? 'border-primary bg-primary text-white'
                        : 'border-border hover:border-primary'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="mb-3">จำนวน</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg bg-muted hover:bg-primary hover:text-white transition flex items-center justify-center"
                >
                  -
                </button>
                <span className="text-xl w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-10 h-10 rounded-lg bg-muted hover:bg-primary hover:text-white transition flex items-center justify-center"
                >
                  +
                </button>
                <span className="text-muted-foreground text-sm">คงเหลือ {product.stock} ชิ้น</span>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:scale-105 transition"
            >
              <ShoppingCart className="w-5 h-5" />
              เพิ่มในตะกร้า
            </button>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="text-center">
                <Truck className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="text-sm">ส่งฟรี</p>
              </div>
              <div className="text-center">
                <Shield className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="text-sm">รับประกัน 1 ปี</p>
              </div>
              <div className="text-center">
                <RotateCcw className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="text-sm">เปลี่ยน-คืน 7 วัน</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 bg-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-2xl mb-4">รายละเอียดสินค้า</h2>
          <p className="text-muted-foreground mb-6">{product.description}</p>
          <h3 className="text-xl mb-3">คุณสมบัติเด่น</h3>
          <ul className="space-y-2">
            {product.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
