import { Users, User, Baby, Target, Tag, Sparkles } from 'lucide-react';
import { Link } from 'react-router';
import { ScrollReveal } from './ScrollReveal';

export default function CategoryScroll() {
  const categories = [
    { icon: User, name: 'ผู้ชาย', slug: 'men', color: 'from-blue-400 to-blue-600' },
    { icon: Users, name: 'ผู้หญิง', slug: 'women', color: 'from-pink-400 to-pink-600' },
    { icon: Baby, name: 'เด็ก', slug: 'kids', color: 'from-yellow-400 to-yellow-600' },
    { icon: Target, name: 'อุปกรณ์มวยไทย', slug: 'muaythai', color: 'from-red-400 to-red-600' },
    { icon: Tag, name: 'โปรโมชั่น', slug: 'promotion', color: 'from-green-400 to-green-600' },
    { icon: Sparkles, name: 'สินค้าใหม่', slug: 'new', color: 'from-purple-400 to-purple-600' },
  ];

  // Duplicate categories for infinite scroll effect
  const duplicatedCategories = [...categories, ...categories, ...categories];

  return (
    <section className="py-12 bg-white overflow-hidden">
      <ScrollReveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl">หมวดหมู่สินค้า</h2>
          </div>
        </div>

        <div className="relative">
          <div className="flex gap-6 animate-scroll">
            {duplicatedCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Link
                  key={index}
                  to={`/category/${category.slug}`}
                  className="group flex-shrink-0 flex flex-col items-center gap-3 p-4 hover:bg-muted/50 rounded-2xl transition-all duration-300"
                >
                  <div
                    className={`w-20 h-20 bg-gradient-to-br ${category.color} rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}
                  >
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <span className="text-sm text-foreground/80 group-hover:text-primary transition-colors duration-200 whitespace-nowrap">
                    {category.name}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Gradient overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent pointer-events-none" />
        </div>

        <style>{`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(calc(-100% / 3));
            }
          }
          .animate-scroll {
            animation: scroll 30s linear infinite;
            width: max-content;
          }
          .animate-scroll:hover {
            animation-play-state: paused;
          }
        `}</style>
      </ScrollReveal>
    </section>
  );
}
