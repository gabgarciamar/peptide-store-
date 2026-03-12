import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star, ShoppingCart, Zap, FlaskConical, Shield, Truck,
  ChevronRight, Plus, Minus, Package, BookOpen, AlertTriangle,
  Check, Info
} from 'lucide-react';
import { getProductById, getProductsByCategory, categories } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const product = getProductById(id);

  const [selectedSize, setSelectedSize] = useState(product?.defaultSize);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-4">🔬</div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Product Not Found</h1>
        <p className="text-slate-600 mb-6">This product does not exist or has been removed.</p>
        <Link to="/shop" className="bg-sky-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-sky-700 transition-colors">
          Browse All Products
        </Link>
      </div>
    );
  }

  const related = getProductsByCategory(product.category)
    .filter(p => p.id !== product.id)
    .slice(0, 3);

  const catData = categories.find(c => c.id === product.category);

  const handleAddToCart = () => {
    addItem(product, selectedSize, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product, selectedSize, qty);
    navigate('/cart');
  };

  const savings = product.originalPrice
    ? ((product.originalPrice - product.price) * qty).toFixed(2)
    : null;

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'specifications', label: 'Specifications' },
    { id: 'usage', label: 'Research Uses' },
    { id: 'storage', label: 'Storage & Handling' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
        <Link to="/" className="hover:text-sky-600">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/shop" className="hover:text-sky-600">Shop</Link>
        <ChevronRight className="w-4 h-4" />
        {catData && (
          <>
            <Link to={`/shop?cat=${product.category}`} className="hover:text-sky-600">{catData.name}</Link>
            <ChevronRight className="w-4 h-4" />
          </>
        )}
        <span className="text-slate-900 font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product image */}
        <div className="space-y-4">
          <div className="relative bg-slate-50 rounded-3xl overflow-hidden aspect-square border border-slate-200">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span className={`absolute top-4 left-4 ${product.badgeColor} text-white text-sm font-bold px-3 py-1.5 rounded-full`}>
                {product.badge}
              </span>
            )}
          </div>

          {/* Quality badges */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Shield, text: 'COA Included' },
              { icon: FlaskConical, text: 'HPLC Tested' },
              { icon: Package, text: 'Secure Packaging' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex flex-col items-center gap-1.5 bg-slate-50 rounded-xl p-3 border border-slate-200 text-center">
                <Icon className="w-5 h-5 text-sky-600" />
                <span className="text-xs text-slate-600 font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Product info */}
        <div>
          <p className="text-sm font-semibold text-sky-600 uppercase tracking-wider mb-1">{product.subtitle}</p>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-0.5">
              {[1,2,3,4,5].map(s => (
                <Star
                  key={s}
                  className={`w-4 h-4 ${s <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-slate-700">{product.rating}</span>
            <span className="text-sm text-slate-500">({product.reviews} reviews)</span>
          </div>

          {/* Purity + CAS */}
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-sm font-semibold px-3 py-1 rounded-full border border-emerald-200">
              <Zap className="w-3.5 h-3.5" /> {product.purity} Purity
            </span>
            <span className="inline-flex items-center gap-1.5 bg-sky-50 text-sky-700 text-sm font-medium px-3 py-1 rounded-full border border-sky-200">
              CAS: {product.cas}
            </span>
            {product.inStock ? (
              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-sm font-medium px-3 py-1 rounded-full border border-emerald-200">
                <Check className="w-3.5 h-3.5" /> In Stock
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 bg-red-50 text-red-700 text-sm font-medium px-3 py-1 rounded-full border border-red-200">
                Out of Stock
              </span>
            )}
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-4xl font-extrabold text-slate-900">${product.price}</span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-slate-400 line-through">${product.originalPrice}</span>
                <span className="bg-red-100 text-red-700 text-sm font-bold px-2 py-0.5 rounded-lg">
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </span>
              </>
            )}
          </div>

          {/* Size selector */}
          <div className="mb-5">
            <p className="text-sm font-semibold text-slate-700 mb-2">Select Size:</p>
            <div className="flex gap-2 flex-wrap">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-5 py-2.5 rounded-xl border-2 font-semibold text-sm transition-all ${
                    selectedSize === size
                      ? 'border-sky-600 bg-sky-600 text-white shadow-md shadow-sky-200'
                      : 'border-slate-300 text-slate-700 hover:border-sky-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <p className="text-sm font-semibold text-slate-700 mb-2">Quantity:</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                className="w-10 h-10 rounded-xl border-2 border-slate-300 flex items-center justify-center hover:border-sky-400 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-bold text-lg">{qty}</span>
              <button
                onClick={() => setQty(q => q + 1)}
                className="w-10 h-10 rounded-xl border-2 border-slate-300 flex items-center justify-center hover:border-sky-400 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
              <span className="text-sm text-slate-500 ml-2">
                Subtotal: <strong className="text-slate-900">${(product.price * qty).toFixed(2)}</strong>
                {savings && <span className="text-emerald-600 ml-2">(Save ${savings})</span>}
              </span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-base transition-all ${
                added
                  ? 'bg-emerald-500 text-white'
                  : product.inStock
                  ? 'bg-sky-600 text-white hover:bg-sky-700'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              {added ? <><Check className="w-5 h-5" /> Added to Cart!</> : <><ShoppingCart className="w-5 h-5" /> Add to Cart</>}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="flex-1 bg-slate-900 text-white py-3.5 rounded-xl font-semibold text-base hover:bg-slate-800 transition-colors disabled:opacity-50"
            >
              Buy Now
            </button>
          </div>

          {/* Shipping info */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2">
            {[
              { icon: Truck, text: 'Free shipping on orders over $150' },
              { icon: Package, text: 'Ships within 24–48 hours (Mon–Fri)' },
              { icon: Shield, text: 'Certificate of Analysis included with every order' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2.5 text-sm text-slate-600">
                <Icon className="w-4 h-4 text-sky-600 flex-shrink-0" />
                {text}
              </div>
            ))}
          </div>

          {/* Research disclaimer */}
          <div className="mt-4 flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-xl p-3">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800">
              <strong>Research Use Only.</strong> This product is intended solely for laboratory research purposes. Not approved for human or veterinary use.
            </p>
          </div>
        </div>
      </div>

      {/* ---- TABS ---- */}
      <div className="mt-14">
        <div className="border-b border-slate-200 mb-8">
          <div className="flex gap-0 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-sky-600 text-sky-600'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'description' && (
          <div className="prose max-w-none">
            <p className="text-slate-700 leading-relaxed text-base mb-6">{product.description}</p>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
              <div className="flex items-start gap-2">
                <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-blue-900 mb-1">Amino Acid Sequence</p>
                  <p className="text-sm text-blue-800 font-mono break-all leading-relaxed">{product.sequence}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'specifications' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-slate-200">
                {[
                  ['Product Name', product.name],
                  ['Subtitle / Type', product.subtitle],
                  ['CAS Number', product.cas],
                  ['Molecular Formula', product.formula],
                  ['Molecular Weight', product.mw],
                  ['Purity', product.purity],
                  ['Available Sizes', product.sizes.join(', ')],
                  ['Appearance', 'White to off-white lyophilized powder'],
                  ['Solubility', 'Soluble in water or acetic acid (0.1%)'],
                  ['Storage', product.storage],
                  ['Stability', '24 months when stored as directed'],
                  ['Origin', 'Chemically synthesized'],
                  ['Category', catData?.name || product.category],
                ].map(([key, val]) => (
                  <tr key={key} className="hover:bg-slate-50">
                    <td className="py-3 pr-6 font-semibold text-slate-700 w-40 whitespace-nowrap">{key}</td>
                    <td className="py-3 text-slate-600">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'usage' && (
          <div>
            <p className="text-slate-600 mb-6 leading-relaxed">
              The following are documented preclinical and in-vitro research applications. This information is provided for educational purposes and does not constitute medical advice.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.researchUses.map(use => (
                <div key={use} className="flex items-start gap-3 bg-white border border-slate-200 rounded-xl p-4">
                  <div className="w-8 h-8 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-4 h-4 text-sky-600" />
                  </div>
                  <p className="text-sm text-slate-700 font-medium mt-1">{use}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'storage' && (
          <div className="space-y-4">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <h3 className="font-bold text-slate-900 mb-3">Storage Instructions</h3>
              <p className="text-slate-700 leading-relaxed">{product.storage}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { title: 'Lyophilized Form', desc: 'Store at -20°C in a sealed container. Protect from moisture and light. Stable for 24 months.', color: 'bg-blue-50 border-blue-200' },
                { title: 'Reconstitution', desc: 'Use sterile bacteriostatic water or 0.9% NaCl. Swirl gently; do not vortex. Keep sterile throughout.', color: 'bg-emerald-50 border-emerald-200' },
                { title: 'After Reconstitution', desc: 'Store at 4°C and use within the specified timeframe. Avoid repeated freeze-thaw cycles.', color: 'bg-amber-50 border-amber-200' },
              ].map(item => (
                <div key={item.title} className={`${item.color} border rounded-xl p-4`}>
                  <h4 className="font-semibold text-slate-900 mb-2 text-sm">{item.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-16">
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-slate-900">Related Products</h2>
            <Link to={`/shop?cat=${product.category}`} className="text-sm text-sky-600 font-semibold hover:underline flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
