'use client';

import Image from 'next/image';
import Link from 'next/link';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
}

export default function ProductCard({ id, name, price, imageUrl }: ProductCardProps) {
  return (
    <div className="group relative h-96 w-full perspective-1000">
      {/* 
        The outer div handles the 3D perspective. 
        The inner div handles the actual rotation and styling.
      */}
      <div className="relative h-full w-full bg-white rounded-3xl shadow-xl overflow-hidden transition-all duration-500 ease-out group-hover:shadow-2xl group-hover:shadow-violet-200 transform-style-3d group-hover:rotate-y-6 group-hover:scale-[1.02]">
        
        {/* Image Container */}
        <div className="relative h-1/2 w-full overflow-hidden bg-gray-100">
          <Image
            src={imageUrl}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Overlay gradient on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Content Container */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 p-6 flex flex-col justify-between bg-white z-10">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2 truncate group-hover:text-violet-700 transition-colors">
              {name}
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400 line-through">${(price * 1.2).toFixed(2)}</span>
              <span className="text-sm font-bold text-green-600">-20%</span>
            </div>
          </div>
          
          <div className="flex items-end justify-between mt-4">
            <div>
              <p className="text-xs text-gray-500 font-medium">Price</p>
              <p className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">
                ${price.toFixed(2)}
              </p>
            </div>
            
            <Link 
              href={`/products/${id}`} 
              className="relative flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full hover:bg-violet-600 text-gray-600 hover:text-white transition-all duration-300 group/btn"
            >
              <svg className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}