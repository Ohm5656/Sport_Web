import ProductCard from './ProductCard';
import { Link } from 'react-router';
import { ScrollReveal } from './ScrollReveal';

export default function ProductGrid() {
  const products = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=500&h=500&fit=crop',
      name: 'เสื้อมวยไทย Premium ลายไทยสีทอง',
      price: 1290,
      originalPrice: 1890,
      badge: 'SALE' as const,
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500&h=500&fit=crop',
      name: 'กางเกงมวยไทย Satin Grade A',
      price: 890,
      badge: 'NEW' as const,
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=500&h=500&fit=crop',
      name: 'ถุงมือชกมวย Professional Series',
      price: 2490,
      originalPrice: 2990,
      badge: 'SALE' as const,
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=500&fit=crop',
      name: 'เสื้อฟิตเนส Breathable Fabric',
      price: 690,
      badge: 'NEW' as const,
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?w=500&h=500&fit=crop',
      name: 'นวมเตะ Heavy Duty Training Pad',
      price: 3290,
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500&h=500&fit=crop',
      name: 'กางเกง Training Shorts Pro',
      price: 790,
      originalPrice: 990,
      badge: 'SALE' as const,
    },
    {
      id: 7,
      image: 'https://images.unsplash.com/photo-1520262454473-a1a82276a574?w=500&h=500&fit=crop',
      name: 'ผ้าพันมือมวยไทย 4.5 เมตร',
      price: 290,
      badge: 'NEW' as const,
    },
    {
      id: 8,
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500&h=500&fit=crop',
      name: 'เสื้อ Tank Top Performance Wear',
      price: 590,
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">สินค้าแนะนำ</h2>
          <p className="text-lg text-muted-foreground">คัดสรรสินค้าคุณภาพพรีเมียมสำหรับคุณ</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <ProductCard {...product} />
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/category/muaythai"
            className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-full shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300"
          >
            ดูสินค้าทั้งหมด
          </Link>
        </div>
      </div>
    </section>
  );
}
