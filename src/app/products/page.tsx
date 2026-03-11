import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/ProductCard';

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">All Products</h1>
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
    </div>
  );
}