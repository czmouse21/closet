
import React from 'react';
import { CartItem } from '../types.ts';

interface CartSectionProps {
  items: CartItem[];
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export const CartSection: React.FC<CartSectionProps> = ({ items, onRemove, onCheckout }) => {
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="px-6 py-20 text-center">
        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-200">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h3 className="text-xl font-black text-brand-dark uppercase tracking-widest">Bag is empty</h3>
        <p className="text-xs text-gray-400 mt-2 font-medium uppercase">Start digging for items.</p>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 pb-40">
      <div className="mb-10">
        <h2 className="text-3xl font-extrabold tracking-tight uppercase text-brand-dark leading-none">
          Shopping<br/>
          <span className="text-brand-orange">Bag</span>
        </h2>
        <p className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-widest">
          {items.length} items ready for secured checkout
        </p>
      </div>

      <div className="space-y-6">
        {items.map((item) => (
          <div key={item.id} className="flex gap-4 group">
            <div className="w-24 aspect-[3/4] bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0">
              <img src={item.product.images[0]} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col justify-between py-1">
              <div>
                <div className="flex justify-between items-start">
                  <p className="text-[10px] font-bold text-brand-orange uppercase tracking-widest">{item.product.brand}</p>
                  <button 
                    onClick={() => onRemove(item.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <h4 className="font-bold text-sm text-brand-dark mt-0.5">{item.product.name}</h4>
                <div className="mt-2 flex gap-2">
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase ${item.isUsed ? 'bg-brand-orange text-white' : 'bg-brand-dark text-white'}`}>
                    {item.isUsed ? 'Verified' : 'New'}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-end">
                <p className="text-[11px] font-semibold text-gray-400 uppercase">Qty: {item.quantity}</p>
                <p className="text-base font-black text-brand-dark">₩{item.price.toLocaleString()}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-dark">Total</span>
          <span className="text-2xl font-black text-brand-orange">₩{total.toLocaleString()}</span>
        </div>
      </div>

      <div className="fixed bottom-24 left-6 right-6 z-40">
        <button 
          onClick={onCheckout}
          className="w-full h-16 bg-brand-orange text-white rounded-2xl font-bold text-sm uppercase tracking-widest active:scale-95 transition-all shadow-sm"
        >
          Secure Checkout
        </button>
      </div>
    </div>
  );
};
