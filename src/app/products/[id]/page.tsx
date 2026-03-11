import { prisma } from '@/lib/prisma';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export default async function ProductDetail({ params }: { params: { id: string } }) {
  const product = await prisma.product.findUnique({
    where: { id: params.id },
  });

  if (!product) return notFound();

  return (
    <div className="max-w-7xl mx-auto py-20 px-4">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
          <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
        </div>
        
        <div className="space-y-6">
          <span className="text-sm font-semibold text-violet-600 uppercase tracking-wider">{product.category}</span>
          <h1 className="text-5xl font-bold text-gray-900 leading-tight">{product.name}</h1>
          <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>
          <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">
            ${product.price.toFixed(2)}
          </div>
          
          <div className="pt-6 flex gap-4">
            <button className="flex-1 bg-black text-white py-4 rounded-full text-lg font-semibold hover:bg-violet-700 transition-all hover:shadow-lg hover:shadow-violet-300">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}