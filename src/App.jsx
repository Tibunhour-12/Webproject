import { useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navber from './compoments/Header/Navber'
import Homepage from './Page/Homepage'
import { Footer } from './compoments/Footer/Footer'
import Product from './Page/Products'
import { Productdetail } from './Page/Productdetail'
function App() {
    useEffect(() => {
        AOS.init({
            duration: 800,
            once: false,
            mirror:true
        })
    }, [])

    return (
        <BrowserRouter>
            <Navber />
            <Routes>
                <Route path='/' element={<Homepage />} />
                <Route path='/product' element={<Product/>}/>
                <Route path='/Product/:id' element={<Productdetail/>}/>
            </Routes>
            <Footer/>
        </BrowserRouter>
    )
}

export default App