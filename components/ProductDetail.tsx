
import React, { useState, useEffect } from 'react';
import { Product, UsedItem } from '../types.ts';
import { MOCK_USED_ITEMS } from '../constants.ts';
import { getPriceComparisonAnalysis } from '../services/geminiService.ts';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (isUsed: boolean, price: number, usedId?: string) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onAddToCart }) => {
  const [activeTab, setActiveTab] = useState<'new' | 'used'>(product.inStockNew ? 'new' : 'used');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const usedList = MOCK_USED_ITEMS.filter(u => u.productId === product.id);

  useEffect(() => {
    const fetchAnalysis = async () => {
      const res = await getPriceComparisonAnalysis(product.brand, product.name, product.priceNew);
      setAnalysis(res || null);
    };
    fetchAnalysis();
  }, [product]);

  return (
    <div className="pb-40 bg-white">
      {/* Hero Image Slider */}
      <div className="w-full aspect-[4/5] overflow-x-auto snap-x snap-mandatory flex no-scrollbar bg-gray-50 border-b border-gray-100">
        {product.images.map((img, i) => (
          <img key={i} src={img} className="w-full h-full object-cover snap-center flex-shrink-0" />
        ))}
      </div>

      <div className="px-6 py-8">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <p className="text-xs font-bold text-brand-orange uppercase tracking-widest">{product.brand}</p>
            <h1 className="text-2xl font-black mt-2 leading-tight tracking-tight text-brand-dark uppercase">{product.name}</h1>
          </div>
          <button className="p-3 bg-gray-50 rounded-full hover:bg-brand-light transition-colors group">
            <svg className="w-6 h-6 text-brand-dark group-hover:text-brand-orange transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        {/* AI Digging Guide */}
        {analysis && (
          <div className="mt-8 bg-brand-light rounded-3xl p-5 border border-brand-orange/10 relative overflow-hidden">
            <div className="relative z-10">
              <span className="inline-block px-2 py-0.5 bg-brand-orange text-white text-[10px] font-bold rounded uppercase mb-2">Digger's Tip</span>
              <p className="text-[13px] text-brand-dark leading-relaxed font-semibold">
                {analysis}
              </p>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="mt-10">
          <div className="flex bg-gray-50 p-1.5 rounded-2xl mb-8">
            <button 
              onClick={() => setActiveTab('new')}
              className={`flex-1 py-3 text-xs font-bold rounded-xl uppercase transition-all ${activeTab === 'new' ? 'bg-white shadow-sm text-brand-dark' : 'text-gray-400'}`}
            >
              New Release
            </button>
            <button 
              onClick={() => setActiveTab('used')}
              className={`flex-1 py-3 text-xs font-bold rounded-xl uppercase transition-all ${activeTab === 'used' ? 'bg-brand-orange text-white' : 'text-gray-400'}`}
            >
              Pre-owned ({usedList.length})
            </button>
          </div>

          {activeTab === 'new' ? (
            <div className="space-y-6">
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Retail Price</span>
                <span className="text-2xl font-black text-brand-dark">₩{product.priceNew.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-5 border-y border-gray-50">
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Availability</span>
                <span className={`text-sm font-bold uppercase tracking-tight ${product.inStockNew ? 'text-green-600' : 'text-red-500'}`}>
                  {product.inStockNew ? 'In Stock' : 'Sold Out'}
                </span>
              </div>
              {!product.inStockNew && (
                <div className="bg-brand-dark text-white p-6 rounded-3xl flex flex-col gap-3">
                  <h4 className="font-black text-lg uppercase leading-none">Sold Out New</h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-medium">
                    This item is sold out globally. Dig into our verified pre-owned market.
                  </p>
                  <button 
                    onClick={() => setActiveTab('used')}
                    className="mt-2 w-full py-3 bg-brand-orange text-white font-bold rounded-xl text-xs uppercase active:scale-[0.98] transition-transform"
                  >
                    Browse Pre-owned
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {usedList.length > 0 ? usedList.map((item) => (
                <div key={item.id} 
                  onClick={() => onAddToCart(true, item.price, item.id)}
                  className="flex gap-4 p-5 bg-white border border-gray-100 rounded-3xl hover:border-brand-orange transition-all cursor-pointer group shadow-sm"
                >
                  <div className="w-20 aspect-square rounded-2xl overflow-hidden bg-gray-50 flex-shrink-0">
                    <img src={item.images[0]} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                         <span className="text-[10px] font-bold px-2 py-0.5 bg-brand-dark text-white rounded-full uppercase">Grade {item.condition}</span>
                         <span className="text-lg font-black text-brand-dark">₩{item.price.toLocaleString()}</span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1 font-semibold">Size: {item.size} • @{item.seller}</p>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="py-16 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-100">
                  <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">No listings</p>
                  <button className="mt-4 text-xs font-bold text-brand-orange underline uppercase tracking-widest">Set alert</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Floating CTA */}
      <div className="fixed bottom-24 left-6 right-6 z-40">
        <div className="flex gap-3 bg-white p-2 rounded-3xl border border-gray-100 shadow-xl">
          <button className="flex-1 bg-brand-dark text-white h-16 rounded-2xl flex items-center justify-center active:scale-95 transition-all">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </button>
          {activeTab === 'new' && product.inStockNew ? (
            <button 
              onClick={() => onAddToCart(false, product.priceNew)}
              className="flex-[4] bg-brand-orange text-white h-16 rounded-2xl font-bold text-sm uppercase tracking-widest active:scale-95 transition-all"
            >
              Add New to Bag
            </button>
          ) : (
            <button 
              onClick={() => setActiveTab('used')}
              className={`flex-[4] h-16 rounded-2xl font-bold text-sm uppercase tracking-widest active:scale-95 transition-all flex items-center justify-center gap-3 ${activeTab === 'used' ? 'bg-brand-orange text-white' : 'bg-brand-dark text-white'}`}
            >
              {activeTab === 'used' ? 'Secure Listing' : 'Grab Pre-owned'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
