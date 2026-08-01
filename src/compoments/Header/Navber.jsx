// src/components/layout/Navbar.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn, LogOut, ShoppingCart, Menu, X, User,Heart } from "lucide-react";
import { useAuth } from "../../hook/Auth";  
import { signOut } from "firebase/auth";
import { auth } from "../../config/firebase";
import { useFavorites } from "../../Context/Favoriteicon";
import Profile from "../../Page/Profile";
import { useCart } from "../../Context/Cart";


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { favorites } = useFavorites();      
  const favoritesCount = favorites.length;
  const {cartCount}=useCart();
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/Product" },
    { name: "About me", path: "/About" },
  ];

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <nav className="bg-slate-900 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <p className="font-bold text-2xl tracking-tight bg-white to-slate-300 bg-clip-text text-transparent">
              Hour<span className="bg-amber-500 bg-clip-text text-transparent">Shop</span>
            </p>
          </div>
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="relative px-4 py-2 text-slate-300 hover:text-white font-medium text-sm transition-colors rounded-lg hover:bg-white/5 group"
              >
                {link.name}
                <span className="absolute bottom-1 left-4 right-4 h-[2px] bg-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {!loading&&user&&(
              <Link
              to="/cart"
              className="relative p-2 rounded-full text-slate-300 hover:text-amber-400 hover:bg-white/5 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-br from-amber-400 to-orange-500 text-slate-900 text-[11px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </Link>
            )}
            
              {!loading && user && (
              <Link
                to="/favorites"
                className="relative p-2 rounded-full text-slate-300 hover:text-red-400 hover:bg-white/5 transition-colors"
              >
                <Heart className="w-5 h-5" />
                {favoritesCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-br from-amber-400 to-orange-500 text-slate-900 text-[11px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-sm">
                    {favoritesCount}
                  </span>
                )}
              </Link>
            )}
            {!loading && (
              user ? (
                <div className="hidden sm:flex items-center gap-3">
                  <Link
                    to={'/Profile'}
                  >
                        <div className="flex items-center gap-2 h-10 px-4 rounded-full border border-white/20 text-white text-sm font-medium">
                        <User size={16} className="text-amber-400" />
                        {user.displayName || user.email.split("@")[0]}
                      </div>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 h-10 px-4 rounded-full border border-white/20 text-white text-sm font-medium transition-all duration-200 hover:bg-red-500 hover:border-red-500 hover:scale-105"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/Login"
                  className="hidden sm:flex items-center gap-2 h-10 px-5 rounded-full border border-white/20 text-white text-sm font-medium transition-all duration-200 hover:bg-amber-500 hover:border-amber-500 hover:scale-105"
                >
                  <LogIn size={16} />
                  Login
                </Link>
              )
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-white rounded-lg hover:bg-white/5 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-1 bg-slate-900/95 backdrop-blur-lg border-t border-white/10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="block text-slate-300 hover:text-amber-400 hover:bg-white/5 rounded-lg px-3 py-2 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          {user ? (
            <button
              className="w-full flex items-center justify-center gap-2 mt-2 h-10 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-red-500 hover:border-red-500 transition-colors"
              onClick={() => { handleLogout(); setIsOpen(false); }}
            >
              <LogOut size={16} />
              Logout ({user.displayName || user.email.split("@")[0]})
            </button>
          ) : (
            <Link
              to="/Login"
              className="w-full flex items-center justify-center gap-2 mt-2 h-10 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-amber-500 hover:border-amber-500 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <LogIn size={16} />
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}