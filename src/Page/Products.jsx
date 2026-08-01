
import { useState } from "react"
import {  useProducts } from "../hook/Product";
import { useNavigate } from "react-router-dom";
import Card from "./Card";
import { useFavorites } from "../Context/Favoriteicon";
import {useCart} from '../Context/Cart'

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
const { isFavorite, toggleFavorite } = useFavorites();
const filterProduct=(Product||[]).filter((item)=>{
    if(selectedProduct=='All'||!selectedProduct)return true
    return item.category?.trim()===selectedProduct
})
const {addToCart}=useCart();



const cart = filterProduct.map((item,index) => (
        <div key={item.id} onClick={() => navigate(`/Product/${item.id}`)}>
      <Card
        item={item}
        index={index}
        isFavorite={isFavorite}
        toggleFavorite={toggleFavorite}
        Showstart={false}
        addToCart={addToCart}
      />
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