import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight, Tag, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, removeItem, updateQty, total, clearCart } = useCart();

  const shipping = total >= 150 ? 0 : 12.99;
  const grandTotal = total + shipping;

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <ShoppingCart className="w-20 h-20 text-slate-300 mx-auto mb-6" />
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h1>
        <p className="text-slate-600 mb-8">Add research peptides to your cart to get started.</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-sky-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-sky-700 transition-colors"
        >
          Browse Products <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Shopping Cart</h1>
        <button onClick={clearCart} className="text-sm text-red-500 hover:underline">Clear cart</button>
      </div>

      {/* Free shipping progress */}
      {total < 150 && (
        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 mb-6 flex items-center gap-3">
          <Truck className="w-5 h-5 text-sky-600 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm text-sky-800">
              Add <strong>${(150 - total).toFixed(2)}</strong> more to unlock <strong>free shipping!</strong>
            </p>
            <div className="mt-2 h-2 bg-sky-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-600 rounded-full transition-all"
                style={{ width: `${Math.min((total / 150) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.key} className="bg-white rounded-2xl border border-slate-200 p-4 flex gap-4">
              <Link to={`/product/${item.product.id}`}>
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-20 rounded-xl object-cover border border-slate-100 flex-shrink-0"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link to={`/product/${item.product.id}`} className="font-bold text-slate-900 hover:text-sky-600 transition-colors">
                      {item.product.name}
                    </Link>
                    <p className="text-xs text-slate-500">{item.product.subtitle}</p>
                    <p className="text-xs text-sky-600 font-semibold mt-0.5">Size: {item.size}</p>
                  </div>
                  <button
                    onClick={() => removeItem(item.key)}
                    className="text-slate-400 hover:text-red-500 transition-colors flex-shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-3">
                  {/* Qty controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(item.key, item.qty - 1)}
                      className="w-8 h-8 rounded-lg border border-slate-300 flex items-center justify-center hover:border-sky-400 transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center font-semibold text-sm">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.key, item.qty + 1)}
                      className="w-8 h-8 rounded-lg border border-slate-300 flex items-center justify-center hover:border-sky-400 transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-900">${(item.product.price * item.qty).toFixed(2)}</p>
                    {item.qty > 1 && (
                      <p className="text-xs text-slate-500">${item.product.price} each</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sticky top-24">
            <h2 className="font-bold text-slate-900 text-lg mb-5">Order Summary</h2>

            {/* Promo code */}
            <div className="flex gap-2 mb-5">
              <div className="flex-1 relative">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Promo code"
                  className="w-full border border-slate-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
              <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
                Apply
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal ({items.reduce((s, i) => s + i.qty, 0)} items)</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                {shipping === 0 ? (
                  <span className="text-emerald-600 font-semibold">FREE</span>
                ) : (
                  <span>${shipping.toFixed(2)}</span>
                )}
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tax (est.)</span>
                <span>${(total * 0.08).toFixed(2)}</span>
              </div>
              <div className="border-t border-slate-200 pt-3 flex justify-between font-bold text-slate-900 text-base">
                <span>Total</span>
                <span>${(grandTotal + total * 0.08).toFixed(2)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-5 w-full flex items-center justify-center gap-2 bg-sky-600 text-white py-3.5 rounded-xl font-semibold hover:bg-sky-700 transition-colors"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/shop"
              className="mt-3 w-full flex items-center justify-center text-sm text-slate-600 hover:text-sky-600 transition-colors"
            >
              Continue Shopping
            </Link>

            {/* Security badges */}
            <div className="mt-5 pt-5 border-t border-slate-100">
              <p className="text-xs text-slate-500 text-center mb-2">Secure Checkout</p>
              <div className="flex justify-center gap-3">
                {['Visa', 'MC', 'Amex', 'BTC'].map(b => (
                  <div key={b} className="bg-slate-100 rounded px-2 py-1 text-xs text-slate-600 font-medium">{b}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
