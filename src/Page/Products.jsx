
import { useState } from "react"
import {  useProducts } from "../hook/Product";
import { useNavigate } from "react-router-dom";
const fillter=[
    'All',
    'National',
    'club',

]
const Size=[
    'S',
    'M',
    'L',
    'XL'
]
const FilterList= ({items,selected,onSelect})=>(
                    <ul className="flex flex-col gap-1">
                    {items.map((e)=>{
                     const isSelected = selected === e;
                           return (
              <     li key={e}>
                <button
                  onClick={() => onSelect(e)}
                  className="w-full flex items-center gap-3 px-2 py-2 rounded-lg text-left hover:bg-slate-50 transition-colors"
                >
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "border-amber-400"
                        : "border-slate-300"
                    }`}
                  >
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                    )}
                  </span>
                  <span
                    className={`text-sm ${
                      isSelected
                        ? "text-slate-900 font-medium"
                        : "text-slate-600"
                    }`}
                  >
                    {e}
                        </span>
                        </button>
                    </li>

                    );
                    })}
                </ul>
);
const Products = () => {
const { Product,Loading } = useProducts()
const [selectedProduct, setSelectedProduct] = useState('All')
const [selectedSize, setSelectedSize] = useState(null)
const navigate=useNavigate()

const filterProduct=(Product||[]).filter((item)=>{
    if(selectedProduct=='All'||!selectedProduct)return true
    return item.category?.trim()===selectedProduct
})

const cart = filterProduct.map((item,index) => (
        <div
            key={item.id}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            onClick={()=>navigate(`/Product/${item.id}`)}
            className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 overflow-hidden group"
        >
            <div className="relative w-full h-[270px] bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden">
                <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
            </div>

            <div className="p-5">

                <h3 className="font-bold text-slate-900 text-lg truncate">{item.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{item.category}</p>

                <div className="flex items-center justify-between">
                    <span className="text-xl font-extrabold text-slate-900">${item.price}</span>
                    <button className="flex items-center bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 active:scale-95 transition">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Add
                    </button>
                    <button className="flex items-center  bg-red-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 active:scale-95 transition">Buy</button>
                </div>
            </div>
        </div>
    ))
  return (
    <>
    <div className=' flex justify-center'>
        <div className='mt-10 h-full'>
            {/* sidebar */} 
            <div className="w-60 h-100  rounded-3xl bg-white shadow-2xl ">
                <span className="flex justify-center p-3">
                    <h3 className="text-2xl font-m">Fillter</h3>
                </span>
                 <p className="font-medium pl-2">Product</p>
                 <FilterList
                    items={fillter}
                    selected={selectedProduct}
                    onSelect={setSelectedProduct}
                 />
                  <p className="font-medium pl-2">Size</p>
                    <FilterList
                    items={Size}
                    selected={selectedSize}
                    onSelect={setSelectedSize}
                 />

            </div>
            
        </div>
          <div className="r-100 w-300 h-full mt-10 ml-10">
            {Loading?(
            <p className="text-center mt-20 text-gray-400">Loading products...</p>
            ):(
               
                <div className="grid grid-cols-4 gap-5">
                    {cart}
                </div> 
            )
            }
            </div>
    </div>

    </>
  )
}

export default Products