import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navber from './compoments/Header/Navber'
import Homepage from './Page/Homepage'
import { Footer } from './compoments/Footer/Footer'
import Product from './Page/Products'
import { Productdetail } from './Page/Productdetail'
import Login from './Page/Login'
import Register from './Page/Register'
import Favorites from './Page/Favorites'
import { FavoritesProvider } from './Context/Favoriteicon'
import About from './Page/About'
import Card from './Page/Card'
import Profile from './Page/Profile'
import { CartProvider } from './Context/Cart'
import CartPage from './Page/CartPage'
import AdminRoute from './Dashboard/AdminRoute'
import AdminDashboard from './Dashboard/Admit'
function AppContent() {
  const location = useLocation()
  const hideLayout = location.pathname === "/Login" || location.pathname === "/Register"

  return (
    <>
      {!hideLayout && <Navber />}
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/product' element={<Product/>}/>
        <Route path='/Product/:id' element={<Productdetail/>}/>
        <Route path='/favorites' element={<Favorites/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/Register' element={<Register/>}/>
        <Route path='/About' element={<About/>}/>
        <Route path='/Profile' element={<Profile/>}/>
        <Route path='/Card' element={<Card/>}/>
        <Route path='/cart' element={<CartPage/>}/>
        <Route
        path='/admin'
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />
      </Routes>
      {!hideLayout && <Footer/>}
    </>
  )
}

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      mirror: true
    })
  }, [])

  return (
    <CartProvider>
      <FavoritesProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </FavoritesProvider>
    </CartProvider>
  )
}