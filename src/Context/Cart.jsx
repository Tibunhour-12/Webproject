import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from '../hook/Auth'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const { user } = useAuth()
  const storageKey = user ? `cart_${user.uid}` : 'cart_guest'

  const [cart, setCart] = useState([])

  // Load cart whenever the logged-in user changes
  useEffect(() => {
    const saved = localStorage.getItem(storageKey)
    setCart(saved ? JSON.parse(saved) : [])
  }, [storageKey])

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(cart))
  }, [cart, storageKey])

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id))
  }

  const updateQuantity = (id, quantity) => {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    )
  }

  const isInCart = (id) => cart.some((i) => i.id === id)
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, isInCart, cartTotal, cartCount }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}