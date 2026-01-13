import React from 'react';
import { ShoppingCart, User, Search, Menu, Star, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, Heart, ArrowRight, CreditCard } from 'lucide-react';

const CorrectedHomePage = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-white">
      
      {/* 1. CORRECTED NAV: Added Real Search Bar */}
      <nav className="border-b border-gray-100 sticky top-0 bg-white z-50 shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-8">
          
          {/* Logo */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <button className="md:hidden p-2">
              <Menu className="w-6 h-6" />
            </button>
            <div className="text-2xl font-extrabold tracking-tight">STORE.</div>
          </div>

          {/* NEW: Center Search Bar (UX Fix) */}
          <div className="hidden md:flex flex-1 max-w-lg relative">
            <input 
              type="text" 
              placeholder="Search for products, brands and more..." 
              className="w-full bg-gray-100 rounded-full py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-black transition"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3.5" />
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-6 flex-shrink-0">
            <div className="hidden md:flex flex-col items-end text-xs text-right">
              <span className="text-gray-500">Hello, Sign in</span>
              <span className="font-bold">My Account</span>
            </div>
            <div className="flex gap-4">
              <button className="hover:text-red-500 transition"><Heart className="w-6 h-6" /></button>
              <button className="relative hover:text-blue-600 transition">
                <ShoppingCart className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">2</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sub-Nav for Categories */}
        <div className="hidden md:flex justify-center gap-8 py-3 text-sm font-medium text-gray-600 border-t border-gray-100">
            <a href="#" className="hover:text-black hover:underline underline-offset-4 decoration-2">Fashion</a>
            <a href="#" className="hover:text-black hover:underline underline-offset-4 decoration-2">Technology</a>
            <a href="#" className="hover:text-black hover:underline underline-offset-4 decoration-2">Beauty</a>
            <a href="#" className="hover:text-black hover:underline underline-offset-4 decoration-2">Home & Living</a>
            <a href="#" className="hover:text-black hover:underline underline-offset-4 decoration-2">Sports</a>
            <a href="#" className="text-red-600 font-bold hover:text-red-700">Sale</a>
        </div>
      </nav>

      {/* 2. CORRECTED HERO: Added Overlay + USP Bar */}
      <header className="relative">
        <div className="h-[550px] bg-gray-200 relative flex items-center justify-center overflow-hidden">
           {/* Placeholder Image BG */}
           <div className="absolute inset-0 bg-gray-300 flex items-center justify-center">
             <span className="text-gray-400 font-bold text-4xl opacity-30">HERO IMAGE (1920x600)</span>
           </div>
           
           {/* NEW: Dark Overlay for text readability */}
           <div className="absolute inset-0 bg-black/40"></div>

           {/* Content */}
           <div className="relative z-10 text-center text-white max-w-2xl px-4 animate-fade-in-up">
             <span className="uppercase tracking-[0.2em] text-sm font-bold mb-4 block text-gray-200">Spring Collection 2026</span>
             <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">Elevate Your Style Game.</h1>
             <p className="text-lg md:text-xl text-gray-100 mb-8 font-light">Exclusive deals on premium brands. Limited time only.</p>
             <button className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-gray-100 transform hover:scale-105 transition shadow-lg">
               Shop Now
             </button>
           </div>
        </div>

        {/* NEW: USP Bar (Trust Signals) */}
        <div className="bg-black text-white py-4">
          <div className="container mx-auto px-4 flex flex-wrap justify-center md:justify-between gap-4 text-xs md:text-sm font-medium tracking-wide">
            <div className="flex items-center gap-2"><span>🚚</span> Free Shipping On Orders Over $100</div>
            <div className="flex items-center gap-2"><span>🛡️</span> 100% Secure Payment</div>
            <div className="flex items-center gap-2"><span>↩️</span> 30-Day Easy Returns</div>
            <div className="flex items-center gap-2"><span>🎧</span> 24/7 Customer Support</div>
          </div>
        </div>
      </header>

      {/* 3. CATEGORIES: Clean Grid */}
      <section className="py-20 container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
           <h2 className="text-3xl font-bold text-gray-900">Browse by Category</h2>
           <a href="#" className="text-gray-500 hover:text-black flex items-center gap-1 text-sm font-semibold">View All Categories <ArrowRight className="w-4 h-4"/></a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="group cursor-pointer text-center">
              <div className="aspect-[4/5] bg-gray-100 rounded-xl mb-4 overflow-hidden relative">
                 <div className="absolute inset-0 bg-gray-200 group-hover:bg-gray-300 transition duration-500"></div>
              </div>
              <h3 className="font-bold text-gray-800 group-hover:text-blue-600 transition">Category {item}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* 4. PRODUCTS: Added Wishlist & Badges */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Trending Now</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((product, index) => (
              <div key={product} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition duration-300 group relative">
                
                {/* NEW: Sale Badge */}
                {index === 1 && (
                  <span className="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded z-10">
                    -20% OFF
                  </span>
                )}

                {/* NEW: Wishlist Button */}
                <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-sm hover:bg-gray-50 z-10 text-gray-400 hover:text-red-500 transition">
                  <Heart className="w-4 h-4" />
                </button>

                {/* Image Area */}
                <div className="h-72 bg-gray-100 rounded-t-2xl relative overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    Image
                  </div>
                  {/* Quick Add Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition duration-300">
                    <button className="w-full bg-black text-white py-3 rounded-lg font-bold shadow-lg">
                      Add to Cart
                    </button>
                  </div>
                </div>
                
                {/* Details */}
                <div className="p-5">
                  <div className="text-xs text-gray-500 mb-1">Brand Name</div>
                  <h3 className="font-bold text-gray-900 mb-2 truncate">Premium Product Title {product}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex text-yellow-400">
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                    </div>
                    <span className="text-xs text-gray-400">(120)</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <span className="text-lg font-bold">$129.00</span>
                     {index === 1 && <span className="text-sm text-gray-400 line-through">$160.00</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROMO BANNER: More impact */}
      <section className="py-16 container mx-auto px-4">
        <div className="bg-gradient-to-r from-blue-900 to-black rounded-3xl p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
           <div className="relative z-10 max-w-2xl mx-auto">
             <h2 className="text-4xl md:text-5xl font-extrabold mb-6">End of Season Sale</h2>
             <p className="text-blue-100 text-lg mb-8">Up to 70% off on top brands. Dont miss out on the biggest sale of the year.</p>
             <div className="flex gap-4 justify-center">
                <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition">Shop Men</button>
                <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-blue-900 transition">Shop Women</button>
             </div>
           </div>
        </div>
      </section>

      {/* 6. CORRECTED FOOTER: Added Newsletter & Payments */}
      <footer className="bg-gray-100 pt-16 border-t border-gray-200">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12">
          
          {/* Brand & Newsletter - MAJOR ADDITION */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-extrabold tracking-tight mb-4">STORE.</div>
            <p className="text-gray-600 mb-6 max-w-sm">We provide the best products for your lifestyle. High quality, great prices, and fast shipping.</p>
            
            <div className="bg-white p-1 rounded-full border border-gray-300 flex max-w-sm focus-within:ring-2 ring-black">
              <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-2 bg-transparent outline-none text-sm" />
              <button className="bg-black text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-gray-800 transition">Subscribe</button>
            </div>
            <p className="text-xs text-gray-500 mt-2 ml-4">Get 10% off your first order by subscribing.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-black">New Arrivals</a></li>
              <li><a href="#" className="hover:text-black">Best Sellers</a></li>
              <li><a href="#" className="hover:text-black">Sale</a></li>
              <li><a href="#" className="hover:text-black">Gift Cards</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-black">Help Center</a></li>
              <li><a href="#" className="hover:text-black">Order Status</a></li>
              <li><a href="#" className="hover:text-black">Returns</a></li>
              <li><a href="#" className="hover:text-black">Size Guide</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> 1-888-999-0000</div>
              <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> help@store.com</div>
              <div className="flex gap-3 mt-4">
                 <Facebook className="w-5 h-5 cursor-pointer hover:text-blue-600"/>
                 <Instagram className="w-5 h-5 cursor-pointer hover:text-pink-600"/>
                 <Twitter className="w-5 h-5 cursor-pointer hover:text-blue-400"/>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Payment Icons */}
        <div className="border-t border-gray-200 bg-gray-100 py-6">
          <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">© 2026 Store Inc. All rights reserved.</p>
            <div className="flex gap-3 opacity-60">
               {/* Payment Placeholders */}
               <div className="w-10 h-6 bg-gray-300 rounded flex items-center justify-center text-[10px] font-bold text-gray-500">VISA</div>
               <div className="w-10 h-6 bg-gray-300 rounded flex items-center justify-center text-[10px] font-bold text-gray-500">MC</div>
               <div className="w-10 h-6 bg-gray-300 rounded flex items-center justify-center text-[10px] font-bold text-gray-500">AMEX</div>
               <div className="w-10 h-6 bg-gray-300 rounded flex items-center justify-center text-[10px] font-bold text-gray-500">PAYPAL</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CorrectedHomePage;