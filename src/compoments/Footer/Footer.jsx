import React from 'react'

export const Footer = () => {
  return (
    <>
       <footer className="relative mt-10 bg-slate-950 border-t border-white/10 overflow-hidden">
            {/* Background gradient blobs — matches hero */}
            <div className="absolute top-[-20%] left-[10%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-20%] right-[10%] w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-3xl"></div>

            <div className="relative max-w-7xl mx-auto px-10 pt-20 pb-10">
                {/* Top: Brand + Newsletter */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-14 border-b border-white/10">
                    <div>
                        <h2 className="text-3xl font-extrabold text-white mb-3">
                            Hour
                            <span className="bg-amber-500 bg-clip-text text-transparent">
                                shop
                            </span>
                        </h2>
                        <p className="text-slate-400 max-w-sm">
                            Authentic club and national team jerseys, delivered worldwide with premium quality guaranteed.
                        </p>
                    </div>

                    <div className="w-full lg:w-auto">
                        <p className="text-white font-semibold mb-3">Join the squad</p>
                        <div className="flex gap-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-white/5 border border-white/10 text-white placeholder:text-slate-500 rounded-xl px-5 py-3 w-full lg:w-72 outline-none focus:border-blue-500/50 transition-colors"
                            />
                            <button className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-blue-600/30 whitespace-nowrap">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Middle: Link columns */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-14 border-b border-white/10">
                    <div>
                        <h3 className="text-white font-semibold mb-5">Shop</h3>
                        <ul className="space-y-3 text-slate-400">
                            <li><a href="#" className="hover:text-white transition-colors">T-shirts</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">National Jerseys</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Club Jerseys</a></li>
    
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-5">Socials</h3>
                        <ul className="space-y-3 text-slate-400">
                            <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Telegram</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-5">Content</h3>
                        <ul className="space-y-3 text-slate-400">
                            <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Product</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                    
                        </ul>
                    </div>
                    </div>
                </div>
            </footer>
    </>
  )
}
