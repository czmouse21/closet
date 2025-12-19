
import React from 'react';
import { MOCK_MY_CLOSET } from '../constants.ts';

export const ClosetSection: React.FC = () => {
  return (
    <div className="px-6 py-8 pb-32 bg-white min-h-screen">
      <div className="bg-brand-orange p-8 rounded-3xl text-white relative overflow-hidden mb-10">
        <div className="relative z-10">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-2">Portfolio Value</p>
          <h2 className="text-3xl font-medium tracking-tight">₩355,000</h2>
          <p className="text-[10px] font-semibold mt-4 opacity-90 uppercase tracking-widest leading-none">Instant liquid asset value</p>
          <button className="mt-8 w-full py-4 bg-brand-dark text-white font-bold rounded-2xl text-[11px] uppercase tracking-widest active:scale-[0.98] transition-transform">
            Liquidate All Items
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center mb-8 px-1">
        <h3 className="text-sm font-bold uppercase tracking-widest text-brand-dark">Digital Closet</h3>
        <button className="text-[10px] text-brand-orange font-bold uppercase tracking-tight bg-brand-light px-4 py-2 rounded-full border border-brand-orange/5">
          Sync +
        </button>
      </div>

      <div className="space-y-6">
        {MOCK_MY_CLOSET.map((item) => (
          <div key={item.id} className="flex gap-4 items-center bg-gray-50 p-4 rounded-3xl border border-transparent hover:border-brand-orange/10 transition-all">
            <div className="w-20 aspect-square rounded-2xl overflow-hidden bg-white flex-shrink-0 shadow-sm">
              <img src={item.product.images[0]} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-bold text-brand-orange uppercase tracking-widest">{item.product.brand}</p>
              <h4 className="font-bold text-sm text-brand-dark mt-0.5 truncate">{item.product.name}</h4>
              
              <div className="mt-4 flex justify-between items-end">
                <div>
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Est. Resale</p>
                  <p className="text-sm font-bold text-brand-dark">₩{item.estimatedResaleValue.toLocaleString()}</p>
                </div>
                <button className="px-3 py-1 bg-brand-dark text-white text-[10px] font-bold rounded-lg uppercase tracking-tight active:scale-95 transition-all">
                  Instant Sell
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-8 bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center text-center group cursor-pointer active:scale-[0.98] transition-transform">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 text-brand-orange shadow-sm">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <p className="font-bold text-xs uppercase tracking-widest text-brand-dark">Add New Asset</p>
      </div>
    </div>
  );
};
