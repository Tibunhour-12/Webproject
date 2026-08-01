import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../Context/Cart'
import { Trash2, Minus, Plus, ShoppingBag } from 'lucide-react'

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart()
  const navigate = useNavigate()
  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <ShoppingBag size={48} className="mx-auto text-gray-300 mb-4" />
        <h2 className="text-xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-400 mb-6">Looks like you haven't added any jerseys yet.</p>
        <button
          onClick={() => navigate('/product')}
          className="bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-slate-800 transition"
        >
          Browse Products
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">Your Cart</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-4 shadow-sm"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-24 object-cover rounded-xl bg-gray-50"
            />

            <div className="flex-1">
              <h3 className="font-semibold text-slate-900">{item.name}</h3>
              <p className="text-sm text-gray-400">${item.price}</p>
            </div>

            <div className="flex items-center gap-3 border border-gray-200 rounded-full px-3 py-1.5">
              <button
                onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                className="text-gray-500 hover:text-slate-900"
              >
                <Minus size={14} />
              </button>
              <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="text-gray-500 hover:text-slate-900"
              >
                <Plus size={14} />
              </button>
            </div>

            <span className="font-bold text-slate-900 w-16 text-right">
              ${(item.price * item.quantity).toFixed(2)}
            </span>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-gray-400 hover:text-red-500 transition"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-end">
        <div className="w-full sm:w-80 bg-slate-50 rounded-2xl p-6">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold text-slate-900 mb-6">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <button className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 active:scale-95 transition">
            Checkout
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartPage