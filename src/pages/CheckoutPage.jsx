import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Lock, CreditCard, Check, AlertTriangle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const steps = ['Shipping', 'Payment', 'Review'];

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const { user, addOrder } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [placing, setPlacing] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const [shipping, setShipping] = useState({
    firstName: user ? user.name.split(' ')[0] : '',
    lastName: user ? user.name.split(' ').slice(1).join(' ') : '',
    email: user ? user.email : '',
    institution: user ? user.institution : '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'US',
    phone: '',
  });

  const [payment, setPayment] = useState({
    method: 'card',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  const shippingCost = total >= 150 ? 0 : 12.99;
  const tax = total * 0.08;
  const grandTotal = total + shippingCost + tax;

  const handleShippingChange = (e) => {
    setShipping(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePaymentChange = (e) => {
    setPayment(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePlaceOrder = () => {
    if (!agreed) return;
    setPlacing(true);
    setTimeout(() => {
      const orderId = `ORD-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000)}`;
      const newOrder = {
        id: orderId,
        date: new Date().toISOString().split('T')[0],
        status: 'processing',
        statusLabel: 'Processing',
        items: items.map(i => ({
          name: i.product.name,
          size: i.size,
          qty: i.qty,
          price: i.product.price,
        })),
        total: grandTotal,
        tracking: null,
        address: `${shipping.address}, ${shipping.city}, ${shipping.state} ${shipping.zip}`,
      };
      if (user) addOrder(newOrder);
      clearCart();
      navigate('/order-success', { state: { order: newOrder } });
    }, 1800);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Your cart is empty</h1>
        <Link to="/shop" className="bg-sky-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-sky-700 transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
        <Link to="/" className="hover:text-sky-600">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/cart" className="hover:text-sky-600">Cart</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-900 font-medium">Checkout</span>
      </nav>

      {/* Step indicator */}
      <div className="flex items-center justify-center gap-0 mb-10">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center">
            <button
              onClick={() => i < step && setStep(i)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                i === step
                  ? 'bg-sky-600 text-white'
                  : i < step
                  ? 'text-emerald-600 hover:bg-emerald-50'
                  : 'text-slate-400'
              }`}
            >
              {i < step ? <Check className="w-4 h-4" /> : <span className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center text-xs">{i + 1}</span>}
              {s}
            </button>
            {i < steps.length - 1 && <ChevronRight className="w-4 h-4 text-slate-300 mx-1" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form area */}
        <div className="lg:col-span-2">

          {/* STEP 0: Shipping */}
          {step === 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="font-bold text-slate-900 text-xl mb-6">Shipping Information</h2>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-800">
                  Products are sold for <strong>research purposes only</strong>. By completing this purchase you confirm you are a licensed researcher or qualified professional.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">First Name *</label>
                  <input name="firstName" value={shipping.firstName} onChange={handleShippingChange}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    placeholder="Dr. Alex" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Last Name *</label>
                  <input name="lastName" value={shipping.lastName} onChange={handleShippingChange}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    placeholder="Morgan" required />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
                  <input name="email" type="email" value={shipping.email} onChange={handleShippingChange}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    placeholder="researcher@institution.edu" required />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Institution / Company *</label>
                  <input name="institution" value={shipping.institution} onChange={handleShippingChange}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    placeholder="University Research Lab" required />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Street Address *</label>
                  <input name="address" value={shipping.address} onChange={handleShippingChange}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    placeholder="123 Research Drive, Lab Building B" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">City *</label>
                  <input name="city" value={shipping.city} onChange={handleShippingChange}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    placeholder="New York" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">State *</label>
                  <input name="state" value={shipping.state} onChange={handleShippingChange}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    placeholder="NY" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">ZIP Code *</label>
                  <input name="zip" value={shipping.zip} onChange={handleShippingChange}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    placeholder="10001" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                  <input name="phone" value={shipping.phone} onChange={handleShippingChange}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    placeholder="+1 (555) 000-0000" />
                </div>
              </div>

              {/* Shipping method */}
              <div className="mt-6">
                <h3 className="font-semibold text-slate-900 mb-3">Shipping Method</h3>
                <div className="space-y-3">
                  {[
                    { id: 'standard', label: 'Standard Shipping (3–5 days)', price: total >= 150 ? 'FREE' : '$12.99' },
                    { id: 'express', label: 'Express Shipping (1–2 days)', price: '$24.99' },
                    { id: 'overnight', label: 'Overnight Shipping', price: '$39.99' },
                  ].map(opt => (
                    <label key={opt.id} className="flex items-center justify-between border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-sky-300 transition-colors">
                      <div className="flex items-center gap-3">
                        <input type="radio" name="shippingMethod" defaultChecked={opt.id === 'standard'} className="accent-sky-600" />
                        <span className="text-sm text-slate-700">{opt.label}</span>
                      </div>
                      <span className={`text-sm font-semibold ${opt.price === 'FREE' ? 'text-emerald-600' : 'text-slate-900'}`}>{opt.price}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setStep(1)}
                disabled={!shipping.firstName || !shipping.lastName || !shipping.email || !shipping.address || !shipping.city || !shipping.state || !shipping.zip}
                className="mt-6 w-full bg-sky-600 text-white py-3.5 rounded-xl font-semibold hover:bg-sky-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {/* STEP 1: Payment */}
          {step === 1 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="font-bold text-slate-900 text-xl mb-6 flex items-center gap-2">
                <Lock className="w-5 h-5 text-emerald-600" /> Payment Information
              </h2>

              {/* Payment method selector */}
              <div className="flex gap-3 mb-6">
                {[
                  { id: 'card', label: 'Credit Card', icon: '💳' },
                  { id: 'crypto', label: 'Crypto', icon: '₿' },
                  { id: 'wire', label: 'Wire Transfer', icon: '🏦' },
                ].map(m => (
                  <button
                    key={m.id}
                    onClick={() => setPayment(p => ({ ...p, method: m.id }))}
                    className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                      payment.method === m.id
                        ? 'border-sky-600 bg-sky-50 text-sky-700'
                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-xl">{m.icon}</span>
                    {m.label}
                  </button>
                ))}
              </div>

              {payment.method === 'card' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Card Number *</label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        name="cardNumber"
                        value={payment.cardNumber}
                        onChange={handlePaymentChange}
                        className="w-full border border-slate-300 rounded-lg pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                        placeholder="4242 4242 4242 4242"
                        maxLength={19}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Cardholder Name *</label>
                    <input
                      name="cardName"
                      value={payment.cardName}
                      onChange={handlePaymentChange}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                      placeholder="Dr. Alex Morgan"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Expiry Date *</label>
                      <input
                        name="expiry"
                        value={payment.expiry}
                        onChange={handlePaymentChange}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                        placeholder="MM / YY"
                        maxLength={7}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">CVV *</label>
                      <input
                        name="cvv"
                        value={payment.cvv}
                        onChange={handlePaymentChange}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                        placeholder="•••"
                        maxLength={4}
                        type="password"
                      />
                    </div>
                  </div>
                </div>
              )}

              {payment.method === 'crypto' && (
                <div className="bg-slate-50 rounded-xl p-5 text-center">
                  <p className="text-4xl mb-3">₿</p>
                  <p className="font-semibold text-slate-900 mb-1">Pay with Cryptocurrency</p>
                  <p className="text-sm text-slate-600">We accept BTC, ETH, USDC, and USDT. A wallet address will be generated after you confirm your order.</p>
                </div>
              )}

              {payment.method === 'wire' && (
                <div className="bg-slate-50 rounded-xl p-5">
                  <p className="font-semibold text-slate-900 mb-3">Wire Transfer Instructions</p>
                  <div className="space-y-2 text-sm text-slate-600">
                    <p><strong>Bank:</strong> First Research National Bank</p>
                    <p><strong>Account:</strong> 1234567890</p>
                    <p><strong>Routing:</strong> 021000021</p>
                    <p><strong>Reference:</strong> Your order number (provided after submission)</p>
                  </div>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(0)} className="flex-1 border border-slate-300 text-slate-700 py-3.5 rounded-xl font-semibold hover:bg-slate-50 transition-colors">
                  Back
                </button>
                <button onClick={() => setStep(2)} className="flex-1 bg-sky-600 text-white py-3.5 rounded-xl font-semibold hover:bg-sky-700 transition-colors">
                  Review Order
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Review */}
          {step === 2 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="font-bold text-slate-900 text-xl mb-6">Review Your Order</h2>

              {/* Items */}
              <div className="space-y-3 mb-6">
                {items.map(item => (
                  <div key={item.key} className="flex items-center gap-3 py-2 border-b border-slate-100 last:border-0">
                    <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded-lg object-cover border border-slate-100" />
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900 text-sm">{item.product.name}</p>
                      <p className="text-xs text-slate-500">{item.size} × {item.qty}</p>
                    </div>
                    <p className="font-bold text-slate-900">${(item.product.price * item.qty).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              {/* Shipping address */}
              <div className="bg-slate-50 rounded-xl p-4 mb-4">
                <p className="font-semibold text-slate-900 text-sm mb-1">Ship to:</p>
                <p className="text-sm text-slate-600">
                  {shipping.firstName} {shipping.lastName} — {shipping.institution}<br />
                  {shipping.address}, {shipping.city}, {shipping.state} {shipping.zip}<br />
                  {shipping.email}
                </p>
              </div>

              {/* Research use agreement */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={e => setAgreed(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-sky-600"
                  />
                  <p className="text-xs text-amber-900">
                    <strong>Research Use Acknowledgment:</strong> I confirm that I am a qualified researcher or licensed professional. I understand and agree that all products are sold strictly for laboratory research purposes only, are not for human or veterinary use, and I will comply with all applicable local, state, and federal laws and regulations.
                  </p>
                </label>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 border border-slate-300 text-slate-700 py-3.5 rounded-xl font-semibold hover:bg-slate-50 transition-colors">
                  Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={!agreed || placing}
                  className="flex-1 bg-sky-600 text-white py-3.5 rounded-xl font-semibold hover:bg-sky-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {placing ? (
                    <><span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />Processing...</>
                  ) : (
                    <><Lock className="w-4 h-4" /> Place Order — ${grandTotal.toFixed(2)}</>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div>
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sticky top-24">
            <h3 className="font-bold text-slate-900 mb-4">Order Summary</h3>
            <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
              {items.map(item => (
                <div key={item.key} className="flex justify-between text-sm">
                  <span className="text-slate-600 truncate mr-2">{item.product.name} ({item.size}) ×{item.qty}</span>
                  <span className="font-semibold text-slate-900 flex-shrink-0">${(item.product.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-200 pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span><span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className={shippingCost === 0 ? 'text-emerald-600 font-semibold' : ''}>
                  {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tax</span><span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-slate-900 text-base border-t border-slate-200 pt-2">
                <span>Total</span><span>${grandTotal.toFixed(2)}</span>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              Secured by 256-bit SSL encryption
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
