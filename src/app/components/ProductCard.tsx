import { ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from './ImageWithFallback';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  id: number;
  image: string;
  name: string;
  price: number;
  originalPrice?: number;
  badge?: 'NEW' | 'SALE';
}

export default function ProductCard({ id, image, name, price, originalPrice, badge }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id, name, price, image });
  };

  return (
    <Link to={`/product/${id}`} className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-2 block">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Badge */}
        {badge && (
          <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white ${
            badge === 'NEW' ? 'bg-gradient-to-r from-primary to-secondary' : 'bg-gradient-to-r from-red-500 to-orange-500'
          }`}>
            {badge}
          </div>
        )}

        {/* Like Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200"
        >
          <Heart
            className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-foreground/60'}`}
          />
        </button>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-semibold text-foreground mb-2 line-clamp-2 min-h-[3rem]">
          {name}
        </h3>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            ฿{price.toLocaleString()}
          </span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ฿{originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 group-hover:scale-105"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>เพิ่มลงตะกร้า</span>
        </button>
      </div>
    </Link>
  );
}
