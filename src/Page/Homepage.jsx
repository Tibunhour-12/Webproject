import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import Loop from '../compoments/Animation/Loop'
import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom'
import Product from './Products'
import { useTrending } from '../hook/useTrending'
import { usePopular } from '../hook/popular'
import { useHero } from '../hook/Hero'
import { useclub } from '../hook/Logoclub'
import { usenational } from '../hook/National';
const Homepage = () => {
    const navigate = useNavigate();
    const { trending, loading: trendingLoading } = useTrending(); 
    const { popular, loading: popularLoading } = usePopular(); 
    const {Hero, loading: HeroLoading } = useHero(); 
    const {Logoclub,loading:LogoclubLoading}=useclub();
    const {National,loading:NationalLoading}=usenational();


    const [search , setsearch]=useState("");
    const filteritem=popular.filter((item)=>
        item.name.toLowerCase().includes(search.toLowerCase())
        
    )
    const club=Logoclub.map((item) => (
        <img key={item.id} src={item.image} alt="" className="w-[120px] aspect-square rounded-full object-contain" />
    ))
    const  nationalTeams =National.map((item) => (
        <img key={item.id} src={item.image} alt="" className="w-[120px] aspect-square rounded-full object-contain" />
    ))
    const [activeIndex, setActiveIndex] = useState(0);
    useEffect(() => {
        if(Hero.length===0) return;
        const timer = setInterval(() => {
           setActiveIndex((prev) => (prev + 1) % Hero.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [Hero]);
    return (
        <>
     <div className="relative w-full min-h-[90vh] bg-slate-950 overflow-visible flex items-center">
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-3xl"></div>
            <div className="relative max-w-7xl mx-auto px-10 py-24 flex items-center justify-between w-full">
                <div className="max-w-xl">
                    <h1
                        data-aos="fade-up"
                        data-aos-delay="100"
                        className="text-6xl font-extrabold leading-tight text-white mb-6"
                    >
                        Wear the
                        <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                            Passion
                        </span>
                        On the Pitch
                    </h1>
                    <p
                        data-aos="fade-up"
                        data-aos-delay="200"
                        className="text-slate-400 text-lg mb-10"
                    >
                        Authentic club and national team jerseys, built for match day and everyday. Premium quality, official detailing, worldwide shipping.
                    </p>

                    <div className="relative w-[500px]">
    <svg
        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 z-10"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
        />
    </svg>
    <input
        type="search"
        placeholder="search"
        value={search}
        onChange={(e) => setsearch(e.target.value)}
        className="w-full h-[50px] pl-9 pr-3 py-2 text-sm rounded-full border border-gray-300 bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
    />
    {search && (
        <div className="absolute top-[55px] left-0 w-full bg-white border border-gray-200 rounded-xl shadow-lg max-h-[300px] overflow-y-auto z-[999]">
            {filteritem.length === 0 ? (
                <p className="p-4 text-gray-500 text-sm">No results found</p>
            ) : (
                filteritem.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-center gap-3 p-3 hover:bg-gray-100 cursor-pointer"
                    >
                        <img src={item.image} alt={item.name} className="w-10 h-10 object-contain" />
                        <div>
                            <p className="font-semibold text-slate-900">{item.name}</p>
                            <p className="text-sm  font-bold">${item.price}</p>
                        </div>
                    </div>
                ))
            )}
        </div>
    )}
</div>
    </div>
     <div
    data-aos="fade-left"
    data-aos-delay="200"
    className="relative w-[420px] h-[420px] shrink-0"
>
    {HeroLoading ? (
        <p className="text-white text-center">Loading...</p>
            ) : (
                Hero.map((item, index) => (
                    <img
                        key={item.id}
                        src={item.image}
                        alt="Featured jersey"
                        className={`absolute inset-0 w-full h-full object-contain animate-float transition-opacity duration-700 ease-in-out ${
                            index === activeIndex ? "opacity-100" : "opacity-0"
                        }`}
                    />
                ))
            )}
        </div>
            </div>

            <style>
                {`
                    @keyframes float {
                        0%, 100% { transform: translateY(0px); }
                        50% { transform: translateY(-20px); }
                    }
                    .animate-float {
                        animation: float 4s ease-in-out infinite;
                    }
                `}
            </style>
        </div>

            <div>
                <div className="">
                    <h2 className="text-2xl font-bold mt-2.5 ml-40">Football club</h2>
                    {LogoclubLoading?(
                        <p className="text-center py-6 ml-40"></p>
                    ):(
                                  <div className="mt-4">
                        <Loop
                            logos={club}
                            speed={80}
                            direction="left"
                            pauseOnHover={true}
                            fadeOut={true}
                        />
                    </div>
                    )}

                </div>
                <div className="">
                    <h2 className="text-2xl font-bold mt-2.5 ml-40">Football National</h2>
                    {NationalLoading?(
                          <p className="text-center py-6 ml-40"></p>
                    ):(
                       <div className="mt-4">
                        <Loop
                            logos={nationalTeams}
                            speed={80}
                            direction="right"
                            pauseOnHover={true}
                            fadeOut={true}
                        />
                    </div>  
                    )}
                   
                </div>
            </div>

            <div className="py-8">
                <h2 className="font-bold text-2xl mt-5 ml-40">Trending Now</h2>
                <div className="gap-40 ml-40">
                    {trendingLoading?(
                        <p className="text-center py-10">Loading trending items...</p>
                    ):(
                        trending.map((item,index)=>
                        <div 
                        key={item.id}
                       className={`flex justify-around items-center ${
                        index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                    }`} data-aos={index%2===0 ? "fade-up-right" : "fade-up-left"}>
                        <div className="w-[300px] h-[300px] shrink-0">
                            <img
                                src={item.image}
                                alt={item.image}
                                className="object-cover w-full h-full rounded-lg"
                            />
                        </div>
                        <div className="max-w-md">
                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                {item.name}
                            </h3>
                            <p className="text-gray-500 mb-5">
                                {item.description}
                            </p>
                            <button className="bg-slate-900 text-white font-semibold px-6 py-3 rounded-md hover:bg-slate-800 transition">
                                Buy now
                            </button>
                        </div>
                    </div>
                        )
                    )
                }
                </div>
            </div>
            <div>
                <h2 className="font-bold text-2xl mt-5 ml-40">Popular Jersey</h2>
                <div className="flex justify-around items-center">
                    <div className="grid grid-cols-4 gap-5 mt-10">
                        {popularLoading?(
                            <p className="text-center py-10 col-span-full">Loading popular items...</p>

                        ):(
                            filteritem.map((item,index)=>(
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
                                </div>

                                <div className="p-5">
                                    <div className="flex items-center gap-1 mb-2">
                                        {[...Array(5)].map((_, i) => (
                                            <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                                                <path d="M10 15l-5.878 3.09L5.64 12.545.763 7.91l6.545-.955L10 1l2.692 5.955 6.545.955-4.878 4.635 1.518 5.545z" />
                                            </svg>
                                        ))}
                                    </div>

                                    <h3 className="font-bold text-slate-900 text-lg truncate">{item.name}</h3>
                                    <p className="text-sm text-gray-400 mb-4">{item.role}</p>

                                    <div className="flex items-center justify-between">
                                        <span className="text-xl font-extrabold text-slate-900">${item.price}</span>
                                        <button className="flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 active:scale-95 transition">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                            </svg>
                                            Add
                                        </button>
                                    </div>
                                </div>
                            </div>
                            ))
                        )}
                        
                    </div>
                </div>
                <div className="px-2 pb-3 flex justify-center">
               <button
                onClick={() => navigate("/Product")}
                 data-aos="fade-up"
                data-aos-delay={100}
                className="w-[100px] mt-3 py-2 rounded-lg border border-amber-400 text-amber-500 text-sm font-medium hover:bg-amber-50 transition-colors"
                >
                See more
                </button>
                </div>
             </div>
        </>
   
    )
}
export default Homepage
