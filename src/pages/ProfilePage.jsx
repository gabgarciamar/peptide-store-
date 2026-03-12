import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User, Package, MapPin, Bell, Shield, LogOut, ChevronRight,
  Clock, Truck, CheckCircle, XCircle, RotateCcw, Copy, Check,
  FlaskConical, Star, Edit2, Calendar
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const statusConfig = {
  processing: { color: 'bg-amber-100 text-amber-700 border-amber-200', icon: Clock, label: 'Processing' },
  shipped: { color: 'bg-sky-100 text-sky-700 border-sky-200', icon: Truck, label: 'In Transit' },
  delivered: { color: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: CheckCircle, label: 'Delivered' },
  cancelled: { color: 'bg-red-100 text-red-700 border-red-200', icon: XCircle, label: 'Cancelled' },
};

const navTabs = [
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
];

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');
  const [copiedTracking, setCopiedTracking] = useState(null);
  const [expandedOrder, setExpandedOrder] = useState(null);

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <User className="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Sign in to view your account</h1>
        <p className="text-slate-600 mb-6">Access your orders, profile, and more.</p>
        <Link to="/login" className="bg-sky-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-sky-700 transition-colors">
          Sign In
        </Link>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const copyTracking = (tracking) => {
    navigator.clipboard.writeText(tracking);
    setCopiedTracking(tracking);
    setTimeout(() => setCopiedTracking(null), 2000);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          {/* User card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-4">
            <div className="flex items-center gap-3 mb-3">
              <img src={user.avatar} alt={user.name} className="w-14 h-14 rounded-full" />
              <div>
                <p className="font-bold text-slate-900 text-base">{user.name}</p>
                <p className="text-xs text-slate-500">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 rounded-lg px-2.5 py-1.5">
              <FlaskConical className="w-3.5 h-3.5 text-sky-600" />
              {user.institution}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-2">
              <Calendar className="w-3.5 h-3.5" />
              Member since {formatDate(user.memberSince)}
            </div>
          </div>

          {/* Nav */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            {navTabs.map((tab, i) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium transition-colors ${
                    i > 0 ? 'border-t border-slate-100' : ''
                  } ${
                    activeTab === tab.id
                      ? 'bg-sky-50 text-sky-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-40" />
                </button>
              );
            })}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors border-t border-slate-100"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            {[
              { label: 'Orders', value: user.orders.length },
              { label: 'Delivered', value: user.orders.filter(o => o.status === 'delivered').length },
            ].map(s => (
              <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-3 text-center">
                <p className="text-2xl font-extrabold text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Mobile tab selector */}
          <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 mb-6">
            {navTabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap border transition-colors ${
                    activeTab === tab.id
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'border-slate-300 text-slate-600'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 mb-6">My Orders</h1>

              {user.orders.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                  <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="font-semibold text-slate-700">No orders yet</p>
                  <Link to="/shop" className="mt-4 inline-block text-sky-600 text-sm font-semibold hover:underline">
                    Browse products
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {user.orders.map(order => {
                    const status = statusConfig[order.status] || statusConfig.processing;
                    const StatusIcon = status.icon;
                    const isExpanded = expandedOrder === order.id;

                    return (
                      <div key={order.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                        {/* Order header */}
                        <div
                          className="p-5 cursor-pointer hover:bg-slate-50 transition-colors"
                          onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                order.status === 'delivered' ? 'bg-emerald-100' :
                                order.status === 'shipped' ? 'bg-sky-100' : 'bg-amber-100'
                              }`}>
                                <StatusIcon className={`w-5 h-5 ${
                                  order.status === 'delivered' ? 'text-emerald-600' :
                                  order.status === 'shipped' ? 'text-sky-600' : 'text-amber-600'
                                }`} />
                              </div>
                              <div>
                                <p className="font-bold text-slate-900">{order.id}</p>
                                <p className="text-xs text-slate-500">Placed {formatDate(order.date)}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${status.color}`}>
                                <StatusIcon className="w-3 h-3" />
                                {status.label}
                              </span>
                              <span className="font-bold text-slate-900">${order.total.toFixed(2)}</span>
                              <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                            </div>
                          </div>

                          {/* Quick items preview */}
                          {!isExpanded && (
                            <p className="text-sm text-slate-500 mt-2 ml-13">
                              {order.items.map(i => `${i.name} (${i.size})`).join(', ')}
                            </p>
                          )}
                        </div>

                        {/* Expanded details */}
                        {isExpanded && (
                          <div className="border-t border-slate-200 p-5 bg-slate-50">
                            {/* Items */}
                            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden mb-4">
                              {order.items.map((item, i) => (
                                <div key={i} className={`flex items-center justify-between px-4 py-3 text-sm ${i > 0 ? 'border-t border-slate-100' : ''}`}>
                                  <div>
                                    <p className="font-semibold text-slate-900">{item.name}</p>
                                    <p className="text-xs text-slate-500">{item.size} × {item.qty}</p>
                                  </div>
                                  <p className="font-bold text-slate-900">${(item.price * item.qty).toFixed(2)}</p>
                                </div>
                              ))}
                              <div className="px-4 py-3 border-t border-slate-200 bg-slate-50 flex justify-between text-sm font-bold">
                                <span>Order Total</span>
                                <span>${order.total.toFixed(2)}</span>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {/* Tracking */}
                              <div className="bg-white rounded-xl border border-slate-200 p-4">
                                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Tracking</p>
                                {order.tracking ? (
                                  <div className="flex items-center gap-2">
                                    <span className="font-mono text-sm text-slate-900">{order.tracking}</span>
                                    <button
                                      onClick={() => copyTracking(order.tracking)}
                                      className="text-slate-400 hover:text-sky-600 transition-colors"
                                    >
                                      {copiedTracking === order.tracking ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                                    </button>
                                  </div>
                                ) : (
                                  <p className="text-sm text-slate-500">Tracking number will appear once shipped</p>
                                )}
                              </div>

                              {/* Shipping address */}
                              <div className="bg-white rounded-xl border border-slate-200 p-4">
                                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Ship To</p>
                                <p className="text-sm text-slate-700 leading-relaxed">{order.address}</p>
                              </div>
                            </div>

                            {/* Order progress */}
                            <div className="mt-4 bg-white rounded-xl border border-slate-200 p-4">
                              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Order Progress</p>
                              <div className="flex items-center justify-between relative">
                                <div className="absolute top-4 left-0 right-0 h-0.5 bg-slate-200 z-0" />
                                {[
                                  { label: 'Order Placed', done: true },
                                  { label: 'Processing', done: ['shipped', 'delivered'].includes(order.status) },
                                  { label: 'Shipped', done: ['shipped', 'delivered'].includes(order.status) },
                                  { label: 'Delivered', done: order.status === 'delivered' },
                                ].map((s, i) => (
                                  <div key={s.label} className="relative z-10 flex flex-col items-center">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                                      s.done ? 'bg-emerald-500 border-emerald-500' : 'bg-white border-slate-300'
                                    }`}>
                                      {s.done && <Check className="w-4 h-4 text-white" />}
                                    </div>
                                    <p className={`text-xs mt-1.5 font-medium ${s.done ? 'text-emerald-600' : 'text-slate-400'}`}>{s.label}</p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="mt-4 flex gap-2">
                              {order.status === 'delivered' && (
                                <button className="flex items-center gap-1.5 bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                                  <Star className="w-4 h-4" /> Leave Review
                                </button>
                              )}
                              <button className="flex items-center gap-1.5 bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                                <RotateCcw className="w-4 h-4" /> Reorder
                              </button>
                              <a
                                href="#"
                                className="flex items-center gap-1.5 bg-sky-50 border border-sky-200 text-sky-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-sky-100 transition-colors"
                              >
                                View COA
                              </a>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 mb-6">Profile Settings</h1>
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-200">
                  <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full" />
                  <div>
                    <p className="font-bold text-slate-900">{user.name}</p>
                    <p className="text-sm text-slate-500">{user.email}</p>
                  </div>
                  <button className="ml-auto flex items-center gap-1.5 border border-slate-300 text-slate-600 px-3 py-2 rounded-lg text-sm hover:bg-slate-50">
                    <Edit2 className="w-3.5 h-3.5" /> Edit Photo
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Full Name', value: user.name },
                    { label: 'Email', value: user.email },
                    { label: 'Institution', value: user.institution },
                    { label: 'Member Since', value: formatDate(user.memberSince) },
                  ].map(field => (
                    <div key={field.label}>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{field.label}</label>
                      <input
                        defaultValue={field.value}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                  ))}
                </div>
                <button className="mt-5 bg-sky-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-sky-700 transition-colors">
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* ADDRESSES TAB */}
          {activeTab === 'addresses' && (
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 mb-6">Saved Addresses</h1>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="inline-flex items-center gap-1 bg-sky-100 text-sky-700 text-xs font-bold px-2 py-0.5 rounded-full mb-2">Default</div>
                    <p className="font-semibold text-slate-900">{user.name}</p>
                    <p className="text-sm text-slate-600">{user.institution}</p>
                    <p className="text-sm text-slate-600">123 Research Drive, Lab Building B</p>
                    <p className="text-sm text-slate-600">New York, NY 10001</p>
                    <p className="text-sm text-slate-600">United States</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="text-sm text-sky-600 hover:underline font-medium">Edit</button>
                    <button className="text-sm text-red-500 hover:underline font-medium">Delete</button>
                  </div>
                </div>
              </div>
              <button className="border-2 border-dashed border-slate-300 text-slate-600 rounded-2xl p-5 w-full text-sm font-medium hover:border-sky-400 hover:text-sky-600 transition-colors">
                + Add New Address
              </button>
            </div>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'notifications' && (
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 mb-6">Notification Preferences</h1>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                {[
                  { label: 'Order Confirmations', desc: 'Receive an email when your order is placed', checked: true },
                  { label: 'Shipping Updates', desc: 'Get notified when your order ships and is delivered', checked: true },
                  { label: 'New Products', desc: 'Be the first to know about new peptide additions', checked: false },
                  { label: 'Research Updates', desc: 'Monthly newsletter with latest research news', checked: true },
                  { label: 'Promotional Offers', desc: 'Discounts and special offers for researchers', checked: false },
                  { label: 'Restock Alerts', desc: 'Notify me when out-of-stock products are available', checked: true },
                ].map(item => (
                  <label key={item.label} className="flex items-start justify-between gap-4 cursor-pointer">
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{item.label}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                    <input type="checkbox" defaultChecked={item.checked} className="mt-0.5 w-4 h-4 accent-sky-600 flex-shrink-0" />
                  </label>
                ))}
                <button className="bg-sky-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-sky-700 transition-colors">
                  Save Preferences
                </button>
              </div>
            </div>
          )}

          {/* SECURITY TAB */}
          {activeTab === 'security' && (
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 mb-6">Security Settings</h1>
              <div className="space-y-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-6">
                  <h3 className="font-bold text-slate-900 mb-4">Change Password</h3>
                  <div className="space-y-3 max-w-sm">
                    {['Current Password', 'New Password', 'Confirm New Password'].map(label => (
                      <div key={label}>
                        <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
                        <input
                          type="password"
                          className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                          placeholder="••••••••"
                        />
                      </div>
                    ))}
                    <button className="bg-sky-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-sky-700 transition-colors">
                      Update Password
                    </button>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-6">
                  <h3 className="font-bold text-slate-900 mb-2">Two-Factor Authentication</h3>
                  <p className="text-sm text-slate-600 mb-4">Add an extra layer of security to your research account.</p>
                  <button className="bg-emerald-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors">
                    Enable 2FA
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
