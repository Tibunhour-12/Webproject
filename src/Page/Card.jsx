import React from 'react'
import{useCart} from '../Context/Cart'
const Card = ({item,index,toggleFavorite,isFavorite,addToCart,Showstart=true}) => {
    const {cart,updateQuantity}= useCart()
    const cartItem = cart.find((cartItem) => cartItem.id === item.id);
    const quantity=cartItem?cartItem.quantity:0;
    return (
    <>
                             <div
                                key={item.id}
                                data-aos="fade-up"
                                data-aos-delay={index* 100}
                                className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 overflow-hidden group"
                            >
                                <div className="relative w-full h-[260px] bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <button
                                onClick={() => toggleFavorite(item)}
                                className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-sm hover:scale-110 active:scale-95 transition-all duration-200"
                            >
                                <svg
                                    className={`w-4 h-4 transition-colors ${
                                        isFavorite(item.id)
                                            ? "fill-red-500 text-red-500"
                                            : "fill-none text-gray-500"
                                    }`}
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21.036l-7.682-7.682a4.5 4.5 0 010-6.364z"
                                    />
                                </svg>
                                 </button>
                                </div>

                                <div className="p-5">
                                    {Showstart&&(
                                         <div className="flex items-center gap-1 mb-2">
                                        {[...Array(5)].map((_, i) => (
                                            <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                                                <path d="M10 15l-5.878 3.09L5.64 12.545.763 7.91l6.545-.955L10 1l2.692 5.955 6.545.955-4.878 4.635 1.518 5.545z" />
                                            </svg>
                                        ))}
                                    </div> 
                                    )}
                                  

                                    <h3 className="font-bold text-slate-900 text-lg truncate">{item.name}</h3>
                                    <p className="text-sm text-gray-400 mb-4">{item.role}</p>

                                    <div className="flex items-center justify-between">
                                        <span className="text-xl font-extrabold text-slate-900">${item.price}</span>
                                         {quantity > 0 ? (
                                            <div className="flex items-center gap-3 border border-gray-200 rounded-full px-3 py-1.5">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        updateQuantity(item.id, Math.max(0, quantity - 1))
                                                    }}
                                                    className="text-gray-500 hover:text-slate-900"
                                                >
                                                    -
                                                </button>
                                                <span className="text-sm font-medium w-4 text-center text-slate-900">
                                                    {quantity}
                                                </span>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        updateQuantity(item.id, quantity + 1)
                                                    }}
                                                    className="text-gray-500 hover:text-slate-900"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        ) : (
                                            <button className="flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 active:scale-95 transition"
                                            onClick={(e)=>{
                                                e.stopPropagation()
                                                addToCart(item)
                                            }}
                                        >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                                </svg>
                                                Add
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
    </>
  )
}

export default Card