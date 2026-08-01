import { useNavigate } from "react-router-dom";
import { useFavorites } from "../Context/Favoriteicon"; 

export default function Favorites() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const navigate = useNavigate();

  if (favorites.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-10 py-24 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">No favorites yet</h2>
        <p className="text-gray-500 mb-6">
          Tap the heart icon on any product to save it here.
        </p>
        <button
          onClick={() => navigate("/product")}
          className="bg-slate-900 text-white font-semibold px-6 py-3 rounded-md hover:bg-slate-800 transition"
        >
          Browse products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-10 py-16">
      <h2 className="text-2xl font-bold text-slate-900 mb-8">
        Your Favorites ({favorites.length})
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        {favorites.map((item) => (
          <div
            key={item.id}
            className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 overflow-hidden group"
          >
            <div className="relative w-full h-[260px] bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <button
                onClick={() => toggleFavorite(item)}
                className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-sm hover:scale-110 active:scale-95 transition-all duration-200"
              >
                <svg
                  className={`w-4 h-4 transition-colors ${
                    isFavorite(item.id)
                      ? "fill-red-500 text-red-500"
                      : "fill-none text-gray-500"
                  }`}
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21.036l-7.682-7.682a4.5 4.5 0 010-6.364z"
                  />
                </svg>
              </button>
            </div>

            <div className="p-5">
              <h3 className="font-bold text-slate-900 text-lg truncate">{item.name}</h3>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xl font-extrabold text-slate-900">${item.price}</span>
                <button
                  onClick={() => navigate(`/product/${item.id}`)}
                  className="flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-800 active:scale-95 transition"
                >
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}