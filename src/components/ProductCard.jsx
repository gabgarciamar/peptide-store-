import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.defaultSize);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const savings = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <Link to={`/product/${product.id}`} className="group">
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-sky-300 hover:shadow-lg transition-all duration-200">
        {/* Image */}
        <div className="relative overflow-hidden bg-slate-50 aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.badge && (
            <span className={`absolute top-3 left-3 ${product.badgeColor} text-white text-xs font-bold px-2 py-1 rounded-full`}>
              {product.badge}
            </span>
          )}
          {savings && (
            <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              -{savings}%
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="mb-1">
            <p className="text-xs text-sky-600 font-medium uppercase tracking-wider">{product.subtitle}</p>
            <h3 className="font-bold text-slate-900 text-base mt-0.5 group-hover:text-sky-600 transition-colors">
              {product.name}
            </h3>
          </div>

          {/* Purity badge */}
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs font-semibold px-2 py-0.5 rounded-full border border-emerald-200">
              <Zap className="w-3 h-3" /> {product.purity} Purity
            </span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center gap-0.5">
              {[1,2,3,4,5].map(s => (
                <Star
                  key={s}
                  className={`w-3.5 h-3.5 ${s <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                />
              ))}
            </div>
            <span className="text-xs text-slate-500">{product.rating} ({product.reviews})</span>
          </div>

          {/* Size selector */}
          <div className="flex gap-1.5 mb-3 flex-wrap" onClick={e => e.preventDefault()}>
            {product.sizes.map(size => (
              <button
                key={size}
                onClick={e => { e.preventDefault(); setSelectedSize(size); }}
                className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-colors ${
                  selectedSize === size
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'border-slate-300 text-slate-600 hover:border-sky-400'
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          {/* Price + CTA */}
          <div className="flex items-center justify-between">
            <div>
              <span className="font-bold text-slate-900 text-lg">${product.price}</span>
              {product.originalPrice && (
                <span className="text-slate-400 text-sm line-through ml-2">${product.originalPrice}</span>
              )}
            </div>
            <button
              onClick={handleAddToCart}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                added
                  ? 'bg-emerald-500 text-white scale-95'
                  : 'bg-sky-600 text-white hover:bg-sky-700'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              {added ? 'Added!' : 'Add'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
