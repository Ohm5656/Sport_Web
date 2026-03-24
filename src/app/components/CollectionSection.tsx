import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { useState } from 'react';

interface Collection {
  title: string;
  subtitle: string;
  products: Array<{
    image: string;
    name: string;
    price: number;
  }>;
}

export default function CollectionSection() {
  const collections: Collection[] = [
    {
      title: 'Muay Thai Collection',
      subtitle: 'คอลเลคชั่นมวยไทยสุดพิเศษ',
      products: [
        {
          image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=400&fit=crop',
          name: 'ชุดมวยไทยแชมป์เปี้ยน',
          price: 2490,
        },
        {
          image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=400&h=400&fit=crop',
          name: 'ถุงมือมวยไทยหนังแท้',
          price: 3290,
        },
        {
          image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=400&h=400&fit=crop',
          name: 'เสื้อมวยไทยลายทอง',
          price: 1490,
        },
        {
          image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=400&fit=crop',
          name: 'กางเกงมวยไทยซาติน',
          price: 990,
        },
      ],
    },
    {
      title: 'Sport Training Collection',
      subtitle: 'อุปกรณ์เทรนนิ่งคุณภาพสูง',
      products: [
        {
          image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=400&fit=crop',
          name: 'เสื้อฟิตเนส Pro Series',
          price: 790,
        },
        {
          image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=400&fit=crop',
          name: 'กางเกง Training Shorts',
          price: 690,
        },
        {
          image: 'https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?w=400&h=400&fit=crop',
          name: 'นวมเตะมวยไทย',
          price: 2990,
        },
        {
          image: 'https://images.unsplash.com/photo-1520262454473-a1a82276a574?w=400&h=400&fit=crop',
          name: 'ผ้าพันมือ Pro Grade',
          price: 390,
        },
      ],
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {collections.map((collection, collectionIndex) => (
          <CollectionRow key={collectionIndex} collection={collection} />
        ))}
      </div>
    </section>
  );
}

function CollectionRow({ collection }: { collection: Collection }) {
  const [scrollPosition, setScrollPosition] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    const container = document.getElementById(`collection-${collection.title}`);
    if (container) {
      const scrollAmount = 400;
      const newPosition = direction === 'left'
        ? scrollPosition - scrollAmount
        : scrollPosition + scrollAmount;
      container.scrollTo({ left: newPosition, behavior: 'smooth' });
      setScrollPosition(newPosition);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">{collection.title}</h2>
          <p className="text-muted-foreground">{collection.subtitle}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            className="w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-200"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-200"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        id={`collection-${collection.title}`}
        className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
      >
        {collection.products.map((product, index) => (
          <div
            key={index}
            className="group flex-shrink-0 w-80 bg-muted/30 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="relative aspect-square overflow-hidden">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="p-6">
              <h3 className="font-semibold text-foreground mb-2">{product.name}</h3>
              <p className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                ฿{product.price.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <button className="text-primary hover:text-secondary font-medium transition-colors duration-200">
          ดูทั้งหมด →
        </button>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
