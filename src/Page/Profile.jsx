import React, { useState, useEffect } from 'react'
import { useAuth } from '../hook/Auth'
import { useFavorites } from '../Context/Favoriteicon'
import { useNavigate } from 'react-router-dom'
import { User, Minus, Plus, Trash2, Pencil } from 'lucide-react'
import { useCart } from '../Context/Cart'
import { ADMIN_EMAILS } from '../config/admin'
import { db } from '../config/firebase'
import {
  collection,
  addDoc,
  updateDoc,
  getDocs,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore'
import Card from './Card'
const Profile = () => {
  const { user, loading } = useAuth()
  const { favorites } = useFavorites()
  const navigate = useNavigate()
  const { cart, updateQuantity, removeFromCart } = useCart()

  const isAdmin = user && ADMIN_EMAILS.includes(user.email)

  // --- Admin-only state ---
  const [products, setProducts] = useState([])
  const [productsLoading, setProductsLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [editingId, setEditingId] = useState(null)
const [form, setForm] = useState({
  name: '',
  price: '',
  image: '',
  image1: '',
  category: '',
  description:''
})
//show data at all 
  const fetchProducts = async () => {
    setProductsLoading(true)
    const snapshot = await getDocs(collection(db, 'Product'))
    setProducts(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
    setProductsLoading(false)
  }

  useEffect(() => {
    if (isAdmin) fetchProducts()
  }, [isAdmin])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleEdit = (item) => {
    setEditingId(item.id)
    setForm({
      name: item.name || '',
      price: item.price || '',
      image: item.image || '',
      image1: item.image1 || '',
      category: item.category || '',
      description: item.description || '',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setForm({ name: '', price: '', image: '', image1: '', category: '', description: '' })
  }

 const handleSubmit = async (e) => {
  e.preventDefault()
  if (!form.name || !form.price || !form.image || !form.image1) return
  setSubmitting(true)
  try {
    if (editingId) {
      await updateDoc(doc(db, 'Product', editingId), {
        name: form.name,
        price: Number(form.price),
        image: form.image,
        image1: form.image1,
        category: form.category,
        description: form.description,
      })
      setEditingId(null)
    } else {
      await addDoc(collection(db, 'Product'), {
        name: form.name,
        price: Number(form.price),
        image: form.image,
        image1: form.image1,
        category: form.category,
        description: form.description,
        createdAt: serverTimestamp(),
      })
    }
    setForm({ name: '', price: '', image: '', image1: '', category: '', description: '' })
    await fetchProducts()
  } catch (err) {
    console.error('Failed to save product:', err)
  } finally {
    setSubmitting(false)
  }
}

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return
    await deleteDoc(doc(db, 'Product', id))
    setProducts((prev) => prev.filter((p) => p.id !== id))
    if (editingId === id) cancelEdit()
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-slate-500">Loading...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-slate-500">You need to be logged in to view your profile.</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Profile header */}
      <div className="flex items-center gap-5 mb-12">
        <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center">
          <User size={28} className="text-amber-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {user.displayName || user.email.split("@")[0]}
          </h1>
          <p className="text-sm text-gray-400">{user.email}</p>
        </div>
      </div>

      {isAdmin ? (
        /* ---------- ADMIN VIEW ---------- */
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-6">
            {editingId ? 'Edit Product' : 'Upload New Product'}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 mb-12 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <input
              type="text"
              name="name"
              placeholder="Product name"
              value={form.name}
              onChange={handleChange}
              className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
              required
            />
            <input
              type="number"
              name="price"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
              required
            />
         <input
            type="text"
            name="image"
            placeholder="Image Home URL"
            value={form.image}
            onChange={handleChange}
            className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 sm:col-span-2"
            required
          />
          <input
            type="text"
            name="image1"
            placeholder="Image Away URL"
            value={form.image1}
            onChange={handleChange}
            className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 sm:col-span-2"
            required
          />
            <input
              type="text"
              name="category"
              placeholder="Category (e.g. National Team, Club)"
              value={form.category}
              onChange={handleChange}
              className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 sm:col-span-2"
            />
            <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 sm:col-span-2"
          />
          {form.image && (
            <div className="sm:col-span-2">
              <p className="text-xs text-gray-400 mb-2">Home Preview</p>
              <img
                src={form.image}
                alt="preview"
                className="w-24 h-28 object-cover rounded-xl border border-gray-100 bg-gray-50"
              />
            </div>
          )}

            <div className="sm:col-span-2 flex gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 active:scale-95 transition disabled:opacity-50"
              >
                <Plus size={16} />
                {submitting ? 'Saving...' : editingId ? 'Update Product' : 'Add Product'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="px-6 py-3 rounded-xl border border-gray-200 text-slate-600 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <h2 className="font-semibold text-slate-900 mb-4">
            Existing Products {!productsLoading && `(${products.length})`}
          </h2>

          {productsLoading ? (
            <p className="text-gray-400">Loading products...</p>
          ) : products.length === 0 ? (
            <p className="text-gray-400">No products yet.</p>
          ) : (
            <div className="space-y-3">
              {products.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-4 bg-white border rounded-2xl p-4 shadow-sm ${
                    editingId === item.id ? 'border-slate-900' : 'border-gray-100'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-20 object-cover rounded-xl bg-gray-50"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">{item.name}</h3>
                    <p className="text-sm text-gray-400">{item.category}</p>
                  </div>
                  <span className="font-bold text-slate-900">${item.price}</span>
                  <button
                    onClick={() => handleEdit(item)}
                    className="text-gray-400 hover:text-slate-900 transition"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-gray-400 hover:text-red-500 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* ---------- REGULAR USER VIEW ---------- */
        <>
          {/* Favorites section */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-6">Your Favorites</h2>
            {favorites.length === 0 ? (
              <p className="text-gray-400">No favorites yet — go add some jerseys you love.</p>
            ) : (
              <div className="grid grid-cols-4 gap-5">
                {favorites.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => navigate(`/Product/${item.id}`)}
                    className="cursor-pointer bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 overflow-hidden group"
                  >
                    <div className="relative w-full h-[260px] bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-slate-900 text-[18px] truncate">{item.name}</h3>
                      <span className="text-[18px] font-bold text-slate-900">${item.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart section */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-6 mt-6">Your Cart</h2>
            {cart.length === 0 ? (
              <p className="text-gray-400">Your cart is empty.</p>
            ) : (
              <div className="grid grid-cols-4 gap-5">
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
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Profile