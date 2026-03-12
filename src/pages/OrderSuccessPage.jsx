import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, Mail, ArrowRight } from 'lucide-react';

export default function OrderSuccessPage() {
  const { state } = useLocation();
  const order = state?.order;

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="bg-emerald-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-14 h-14 text-emerald-600" />
      </div>

      <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Order Confirmed!</h1>
      <p className="text-slate-600 mb-2">
        Thank you for your research order. Your products will be prepared and shipped shortly.
      </p>
      {order && (
        <p className="text-sm font-semibold text-sky-600 mb-8">Order ID: {order.id}</p>
      )}

      {/* Progress steps */}
      <div className="flex items-center justify-between bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-200">
        {[
          { icon: CheckCircle, label: 'Order Placed', done: true },
          { icon: Package, label: 'Preparing', done: false },
          { icon: Truck, label: 'Shipped', done: false },
          { icon: Mail, label: 'Delivered', done: false },
        ].map((step, i) => {
          const Icon = step.icon;
          return (
            <div key={step.label} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step.done ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <p className={`text-xs mt-1.5 font-medium ${step.done ? 'text-emerald-600' : 'text-slate-400'}`}>{step.label}</p>
              </div>
              {i < 3 && <div className={`w-12 h-0.5 mx-1 mb-5 ${step.done ? 'bg-emerald-400' : 'bg-slate-200'}`} />}
            </div>
          );
        })}
      </div>

      {order && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 text-left mb-8">
          <h3 className="font-bold text-slate-900 mb-3">Order Details</h3>
          {order.items?.map((item, i) => (
            <div key={i} className="flex justify-between text-sm py-1.5 border-b border-slate-100 last:border-0">
              <span className="text-slate-700">{item.name} ({item.size}) ×{item.qty}</span>
              <span className="font-semibold text-slate-900">${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
          <div className="flex justify-between font-bold text-slate-900 mt-3 pt-2 border-t border-slate-200">
            <span>Total</span>
            <span>${order.total?.toFixed(2)}</span>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          to="/profile"
          className="flex items-center justify-center gap-2 bg-sky-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-sky-700 transition-colors"
        >
          Track Your Order <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/shop"
          className="flex items-center justify-center gap-2 border border-slate-300 text-slate-700 px-6 py-3 rounded-xl font-semibold hover:bg-slate-50 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
