import React, { useState, useEffect } from 'react'
import { db } from '../config/firebase'
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore'
import { Trash2, Plus } from 'lucide-react'
import { ADMIN_EMAILS } from '../config/admin'

const AdminDashboard = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const [form, setForm] = useState({
    name: '',
    price: '',
    image: '',
    role: '',
  })

  const fetchProducts = async () => {
    setLoading(true)
    const snapshot = await getDocs(collection(db, 'products'))
    setProducts(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
    setLoading(false)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.price || !form.image) return

    setSubmitting(true)
    try {
      await addDoc(collection(db, 'products'), {
        name: form.name,
        price: Number(form.price),
        image: form.image,
        role: form.role,
        createdAt: serverTimestamp(),
      })
      setForm({ name: '', price: '', image: '', role: '' })
      await fetchProducts()
    } catch (err) {
      console.error('Failed to add product:', err)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return
    await deleteDoc(doc(db, 'products', id))
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-2xl font-bold text-slate-900 mb-10">Admin Dashboard</h1>

      {/* Add product form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 mb-12 grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <div className="sm:col-span-2">
          <h2 className="font-semibold text-slate-900 mb-4">Add New Product</h2>
        </div>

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
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 sm:col-span-2"
          required
        />

        <input
          type="text"
          name="role"
          placeholder="Category / role (e.g. National Team, Club)"
          value={form.role}
          onChange={handleChange}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 sm:col-span-2"
        />

        {form.image && (
          <div className="sm:col-span-2">
            <p className="text-xs text-gray-400 mb-2">Preview</p>
            <img
              src={form.image}
              alt="preview"
              className="w-24 h-28 object-cover rounded-xl border border-gray-100 bg-gray-50"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="sm:col-span-2 flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 active:scale-95 transition disabled:opacity-50"
        >
          <Plus size={16} />
          {submitting ? 'Adding...' : 'Add Product'}
        </button>
      </form>

      {/* Product list */}
      <h2 className="font-semibold text-slate-900 mb-4">
        Existing Products {!loading && `(${products.length})`}
      </h2>

      {loading ? (
        <p className="text-gray-400">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="text-gray-400">No products yet.</p>
      ) : (
        <div className="space-y-3">
          {products.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl p-4 shadow-sm"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-20 object-cover rounded-xl bg-gray-50"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900">{item.name}</h3>
                <p className="text-sm text-gray-400">{item.role}</p>
              </div>
              <span className="font-bold text-slate-900">${item.price}</span>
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
  )
}

export default AdminDashboard