import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/ProductCard';

export default async function Home() {
  // Fetch products directly from Neon DB via Prisma
  const products = await prisma.product.findMany({
    take: 8,
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-gradient-to-br from-violet-50 via-white to-indigo-50">
        <div className="absolute inset-0 bg-grid-slate-100 opacity-50" />
        <div className="relative text-center px-4 space-y-6 z-10">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-500 to-pink-500 animate-gradient-x">
            FASHION WARE
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the future of style. Premium quality, modern design.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <a href="/products" className="px-8 py-3 bg-black text-white rounded-full hover:bg-violet-700 transition-all shadow-xl hover:shadow-violet-300 hover:-translate-y-1">
              Shop Now
            </a>
            <a href="/about" className="px-8 py-3 border border-black text-black rounded-full hover:bg-black hover:text-white transition-all">
              Our Story
            </a>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          New Arrivals
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              id={product.id}
              name={product.name} 
              price={product.price} 
              imageUrl={product.imageUrl} 
            />
          ))}
        </div>
      </section>
    </div>
  );
}