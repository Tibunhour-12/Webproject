import React, { useEffect } from 'react'
import { useProduct } from '../hook/Product'
import { Navigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Products from './Products'
export const Productdetail = () => {
    const {id}=useParams()
    const [product, Loading] =useProduct(id)
    const [products,setProduct] = useState(null);
    const [value,setvalue]=useState(1)
    const increase=()=>setvalue((q)=>q+1)
    const discrease=()=>setvalue((q)=>(q>1?q-1:1))
    const [showsummary,setshowsummary]=useState(false)
    const [selectsize,setSetectsize]=useState(null)
    const [imagemian,setimageMain]=useState(null)
    const navigate = useNavigate()

    if (Loading) {
        return <p className="text-center mt-20 text-gray-400">Loading product...</p>
    }
    if (!product) {
        return <p className="text-center mt-20 text-gray-400">Product not found</p>
    }
    const total=(product.price*value).toFixed(2)
    const images=[product.image,product.image1]
const buySummary=()=>{
    if(!selectsize){
        alert("Please choose size")
        return
    }
    setshowsummary(true)
}
    return (
        <div className="flex justify-center py-10 relative">
            <button className='absolute left-6 top-5 text-white hover:text-amber-400 transition' onClick={()=>navigate('/Product')}>
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-5 h-5">
                <path d="M73.4 297.4C60.9 309.9 60.9 330.2 73.4 342.7L233.4 502.7C245.9 515.2 266.2 515.2 278.7 502.7C291.2 490.2 291.2 469.9 278.7 457.4L173.3 352L544 352C561.7 352 576 337.7 576 320C576 302.3 561.7 288 544 288L173.3 288L278.7 182.6C291.2 170.1 291.2 149.8 278.7 137.3C266.2 124.8 245.9 124.8 233.4 137.3L73.4 297.3z"/>
            </svg>
            </button>
            <div className="w-[1300px] flex gap-10 bg-slate-900 p-5 rounded-2xl shadow-2xl">
                <div className="w-[45%]">
                    <div className="w-full h-[450px] bg-white rounded-2xl flex items-center justify-center ">
                        <img
                            src={imagemian || product.image}
                            alt={product.name}
                            className="object-contain w-full h-full p-8 hover:scale-110 transition-transform duration-500"
                        />
                    </div>
                    <div className="flex gap-3 mt-4 justify-center">
                        {images.map((img,i) => (
                            <div
                                key={i}
                                onClick={()=>setimageMain(img)}
                                 className={`w-[80px] h-[80px] bg-white rounded-xl border cursor-pointer hover:border-amber-400 transition ${
                                    imagemian === img ? "border-amber-400" : "border-gray-200"                             }`}
                            >
                                <img src={img} alt="" className="w-full h-full object-contain p-2 hover:scale-110 transition-transform duration-500" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="w-[55%]">
                    <p className="text-amber-500 font-semibold text-sm mb-2">{product.category}</p>
                    <h1 className="text-3xl font-bold text-white mb-3">{product.name}</h1>
                    <p className="text-3xl font-extrabold text-white mb-6">${total}</p>
                    <p className="text-white mb-6 leading-relaxed">{product.description}</p>

                    <div className="mb-6">
                        <p className="text-sm font-semibold text-white mb-2">Size</p>
                        <div className="flex gap-3">
                            {["S", "M", "L", "XL"].map((size) => (
                                <button
                                    key={size}
                                     onClick={()=>setSetectsize(size)}
                                className={`w-12 h-12 rounded-lg border text-sm font-medium transition ${
                                        selectsize === size
                                            ? "border-amber-400 bg-amber-500 text-slate-900"
                                            : "border-gray-300 text-white hover:border-amber-400 hover:text-amber-500"
                                    }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                            <button className="px-4 py-2 text-gray-300 hover:text-white"onClick={discrease}>-</button>
                            <span className="px-4 py-2 text-white font-medium">{value}</span>
                            <button className="px-4 py-2 text-gray-300 hover:text-white" onClick={increase}>+</button>
                        </div>
                        <button className="flex-1 bg-amber-500 text-slate-900 font-semibold px-8 py-3 rounded-xl hover:bg-amber-400 active:scale-95 transition">
                            Add to Cart
                        </button>
                        <button className="flex-1 bg-red-500 text-white font-semibold py-3 rounded-xl active:scale-95 transition"onClick={buySummary}>
                            Buy
                        </button>
                    </div>
                </div>
            </div>
                  {showsummary && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                    <div className="bg-slate-900 rounded-2xl p-6 w-[600px] shadow-2xl">
                        <h2 className="text-xl font-bold text-white mb-4">Order Summary</h2>

                        <div className="flex gap-4 mb-4">
                            <img
                                src={imagemian||product.image}
                                alt={product.name}
                                className="w-20 h-20 object-contain bg-white rounded-lg p-1"
                            />
                            <div>
                                <p className="text-white font-semibold">{product.name}</p>
                                <p className="text-gray-400 text-sm">Size: {selectsize}</p>
                                <p className="text-gray-400 text-sm">Qty: {value}</p>
                            </div>
                        </div>
                        <div className="flex justify-between text-white font-bold text-lg border-t border-gray-700 pt-3 mb-6">
                            <span>Total</span>
                            <span>${total}</span>
                        </div>

                        <div className="flex gap-3">
                           <button
                            onClick={()=>setshowsummary(false)}
                            className="flex-1 border border-gray-500 text-white py-2 rounded-xl hover:bg-slate-800 transition"
                        >
                            Cancel
                        </button>
                            <button
                                onClick={()=>{
                                    setshowsummary(false)
                                }}
                                className="flex-1 bg-amber-500 text-slate-900 font-semibold py-2 rounded-xl hover:bg-amber-400 transition"
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}