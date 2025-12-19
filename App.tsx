
import React, { useState, useEffect } from 'react';
import { View, Product, CartItem } from './types.ts';
import { MOCK_PRODUCTS } from './constants.ts';
import { Header } from './components/Header.tsx';
import { BottomNav } from './components/BottomNav.tsx';
import { ProductCard } from './components/ProductCard.tsx';
import { ProductDetail } from './components/ProductDetail.tsx';
import { ClosetSection } from './components/ClosetSection.tsx';
import { CartSection } from './components/CartSection.tsx';
import { getSmartSearchRecommendations } from './services/geminiService.ts';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchAIResults, setSearchAIResults] = useState<any[]>([]);
  const [isSearchingAI, setIsSearchingAI] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView(View.DETAIL);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    if (currentView === View.DETAIL || currentView === View.CART) {
      setCurrentView(View.HOME);
      setSelectedProduct(null);
    } else {
      setCurrentView(View.HOME);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearchingAI(true);
    const results = await getSmartSearchRecommendations(searchQuery);
    setSearchAIResults(results);
    setIsSearchingAI(false);
  };

  const handleAddToCart = (isUsed: boolean, price: number, usedId?: string) => {
    if (!selectedProduct) return;
    
    const newItem: CartItem = {
      id: Math.random().toString(36).substr(2, 9),
      product: selectedProduct,
      isUsed,
      usedItemId: usedId,
      price,
      quantity: 1
    };
    
    setCartItems(prev => [...prev, newItem]);
    setCurrentView(View.CART);
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const renderContent = () => {
    switch (currentView) {
      case View.HOME:
        return (
          <div className="px-6 py-8 pb-32">
            <div className="mb-10">
               <h2 className="text-3xl font-extrabold tracking-tight uppercase text-brand-dark leading-none">
                 Digger's<br/>
                 <span className="text-brand-orange">Marketplace</span>
               </h2>
               <p className="text-xs font-medium text-gray-400 mt-3 uppercase tracking-widest">New drops & curated pre-owned.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-x-6 gap-y-12">
              {MOCK_PRODUCTS.map((p) => (
                <ProductCard key={p.id} product={p} onClick={() => handleProductClick(p)} />
              ))}
            </div>

            <div className="mt-20 bg-brand-dark rounded-3xl p-8 text-white relative overflow-hidden">
               <div className="relative z-10">
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-orange mb-3">Supply Network</p>
                <h3 className="text-2xl font-extrabold leading-tight uppercase">Your closet<br/>is actual cash.</h3>
                <p className="text-[11px] mt-4 text-gray-400 font-medium leading-relaxed tracking-wide">Instant Buy-back system turns your pre-owned items into 70% credit in 3 minutes.</p>
                <button 
                  onClick={() => setCurrentView(View.CLOSET)}
                  className="mt-8 bg-brand-orange text-white px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest active:scale-95 transition-transform"
                >
                  Manage Assets
                </button>
               </div>
            </div>
          </div>
        );
      
      case View.SEARCH:
        return (
          <div className="px-6 py-8 pb-32">
            <form onSubmit={handleSearch} className="relative mb-10">
              <input 
                type="text" 
                placeholder="Style name, brand, or rarity..."
                className="w-full h-16 bg-gray-50 border border-gray-100 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange rounded-2xl px-14 text-sm font-semibold outline-none transition-all text-brand-dark placeholder:text-gray-300"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <svg className="w-6 h-6 absolute left-5 top-1/2 -translate-y-1/2 text-brand-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {isSearchingAI && (
                <div className="absolute right-5 top-1/2 -translate-y-1/2">
                   <div className="w-5 h-5 border-2 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
            </form>

            <div className="space-y-10">
              {searchAIResults.length > 0 ? (
                <div>
                  <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">AI Digging Result</h3>
                  <div className="space-y-4">
                    {searchAIResults.map((res, i) => (
                      <div key={i} className="bg-brand-light border border-brand-orange/10 p-6 rounded-3xl shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                          <h4 className="font-bold text-lg text-brand-dark uppercase">{res.name}</h4>
                          <span className="text-[9px] bg-brand-orange text-white px-2 py-0.5 rounded font-bold uppercase tracking-tighter">Match</span>
                        </div>
                        <p className="text-[13px] text-brand-dark/70 font-medium leading-relaxed mb-6">{res.reason}</p>
                        <div className="pt-4 border-t border-brand-orange/10 flex justify-between items-center">
                          <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Market Outlook</span>
                          <span className="text-[11px] font-bold text-brand-orange uppercase">{res.marketPriceInfo}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                   <div>
                    <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-5">History</h3>
                    <div className="flex flex-wrap gap-3">
                      {['Maison Margiela', 'Adidas Samba', 'Selvedge Denim', 'Vintage Polo'].map(s => (
                        <span key={s} className="px-5 py-2.5 bg-gray-50 border border-gray-100 rounded-full text-[11px] font-bold uppercase text-brand-dark hover:bg-brand-orange hover:text-white transition-colors cursor-pointer">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">Global Trending</h3>
                    <div className="grid grid-cols-1 gap-4">
                      {MOCK_PRODUCTS.slice(2).map(p => (
                        <div key={p.id} onClick={() => handleProductClick(p)} className="flex items-center gap-4 bg-gray-50 p-3 rounded-2xl hover:bg-brand-light transition-colors group cursor-pointer border border-transparent">
                          <div className="w-14 h-14 rounded-xl overflow-hidden bg-white flex-shrink-0">
                            <img src={p.images[0]} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 overflow-hidden">
                            <p className="text-[9px] text-brand-orange font-bold uppercase tracking-widest">{p.brand}</p>
                            <p className="text-sm font-bold truncate text-brand-dark">{p.name}</p>
                          </div>
                          <svg className="w-5 h-5 text-gray-300 group-hover:text-brand-orange transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        );

      case View.DETAIL:
        return selectedProduct ? (
          <ProductDetail 
            product={selectedProduct} 
            onAddToCart={handleAddToCart}
          />
        ) : null;

      case View.CLOSET:
        return <ClosetSection />;

      case View.CART:
        return (
          <CartSection 
            items={cartItems} 
            onRemove={handleRemoveFromCart}
            onCheckout={() => alert('Checkout secured! Authenticating listings...')}
          />
        );

      default:
        return <div className="p-10 text-center font-bold uppercase text-gray-200">Processing...</div>;
    }
  };

  const getHeaderTitle = () => {
    if (currentView === View.DETAIL) return "";
    if (currentView === View.HOME) return "CLOSET";
    if (currentView === View.SEARCH) return "SEARCH";
    if (currentView === View.CLOSET) return "MY ASSET";
    if (currentView === View.CART) return "CART";
    return "CLOSET";
  };

  return (
    <div className="min-h-screen bg-white max-w-md mx-auto relative shadow-sm selection:bg-brand-orange selection:text-white">
      <Header 
        title={getHeaderTitle()} 
        onBack={(currentView === View.DETAIL || currentView === View.CART) ? handleBack : undefined} 
        onSearchClick={() => setCurrentView(View.SEARCH)}
        onCartClick={() => setCurrentView(View.CART)}
        cartCount={cartItems.length}
      />
      
      <main className="animate-in fade-in slide-in-from-bottom-3 duration-500">
        {renderContent()}
      </main>

      {currentView !== View.DETAIL && (
        <BottomNav 
          currentView={currentView} 
          onViewChange={setCurrentView} 
        />
      )}
    </div>
  );
};

export default App;
