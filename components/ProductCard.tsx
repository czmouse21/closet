
import React from 'react';
import { Product } from '../types.ts';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group flex flex-col cursor-pointer transition-all active:scale-[0.98]"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-50 rounded-[24px] shadow-sm">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {!product.inStockNew && (
            <div className="bg-brand-dark/90 backdrop-blur-sm text-white text-[9px] font-normal px-2 py-0.5 rounded-full uppercase tracking-tight">
              Sold Out
            </div>
          )}
          <div className="bg-brand-orange text-white text-[9px] font-normal px-2 py-0.5 rounded-full uppercase tracking-tight shadow-lg shadow-brand-orange/20">
            {Math.floor((1 - product.priceUsedMin / product.priceNew) * 100)}% Used Value
          </div>
        </div>
      </div>
      <div className="mt-4 px-1">
        <p className="text-[11px] font-bold text-brand-orange uppercase tracking-[0.2em]">{product.brand}</p>
        <h3 className="text-[14px] font-bold mt-0.5 leading-tight line-clamp-1 text-brand-dark">{product.name}</h3>
        <p className="mt-1 text-[15px] font-bold">
          ₩{product.priceNew.toLocaleString()}
        </p>
      </div>
    </div>
  );
};
