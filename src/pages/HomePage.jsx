import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical, Star, Shield, Truck, Award, ChevronRight, Zap } from 'lucide-react';
import { categories, getFeaturedProducts } from '../data/products';
import ProductCard from '../components/ProductCard';

const categoryColors = {
  glp1:      { bg: 'from-sky-500 to-blue-600',    light: 'bg-sky-50 border-sky-200 text-sky-700' },
  growth:    { bg: 'from-emerald-500 to-teal-600', light: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
  healing:   { bg: 'from-violet-500 to-purple-600',light: 'bg-violet-50 border-violet-200 text-violet-700' },
  cognitive: { bg: 'from-orange-500 to-amber-600', light: 'bg-orange-50 border-orange-200 text-orange-700' },
  metabolic: { bg: 'from-rose-500 to-pink-600',    light: 'bg-rose-50 border-rose-200 text-rose-700' },
  sexual:    { bg: 'from-pink-500 to-fuchsia-600', light: 'bg-pink-50 border-pink-200 text-pink-700' },
};

const testimonials = [
  {
    name: 'Dr. Sarah Chen',
    role: 'Research Biochemist, MIT',
    avatar: 'https://placehold.co/48x48/0ea5e9/ffffff?text=SC',
    text: 'The purity and consistency of PeptideLab products has been exceptional. Our GLP-1 receptor studies have produced highly reproducible results. The COAs are detailed and accurate.',
    rating: 5,
  },
  {
    name: 'Prof. James Whitfield',
    role: 'Endocrinology Researcher, Stanford',
    avatar: 'https://placehold.co/48x48/10b981/ffffff?text=JW',
    text: 'I have ordered from several peptide suppliers over the years. PeptideLab stands out for their quality assurance and fast shipping. Semaglutide and Tirzepatide batches are consistently above 99% purity.',
    rating: 5,
  },
  {
    name: 'Dr. Maria Santos',
    role: 'Pharmacology PhD Candidate',
    avatar: 'https://placehold.co/48x48/f59e0b/ffffff?text=MS',
    text: 'Excellent communication, fast shipping, and the BPC-157 batch I received was absolutely top quality. The online ordering system makes it easy to track my orders and reorder quickly.',
    rating: 5,
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <div>
      {/* ---- HERO ---- */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-sky-900 text-white overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-sky-500 rounded-full filter blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-violet-500 rounded-full filter blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500 rounded-full filter blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-sky-500/20 border border-sky-500/30 rounded-full px-4 py-1.5 text-sm text-sky-300 mb-6">
                <Zap className="w-4 h-4" />
                Research-Grade Peptides &amp; GLP-1s
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                Advance Your Research with{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-teal-400">
                  Precision Peptides
                </span>
              </h1>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                Premium quality, third-party tested peptides and GLP-1 agonists for scientific research. Every batch verified by HPLC and Mass Spectrometry. <em>For research purposes only.</em>
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white px-8 py-3.5 rounded-xl font-semibold text-base transition-colors"
                >
                  Shop All Peptides <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/shop?cat=glp1"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-3.5 rounded-xl font-semibold text-base transition-colors"
                >
                  View GLP-1s
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-10">
                {[
                  { value: '500+', label: 'Research Products' },
                  { value: '99%+', label: 'Avg. Purity' },
                  { value: '12K+', label: 'Orders Shipped' },
                ].map(s => (
                  <div key={s.label}>
                    <p className="text-2xl font-extrabold text-white">{s.value}</p>
                    <p className="text-xs text-slate-400">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero image */}
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <img
                  src="https://placehold.co/480x480/0f172a/0ea5e9?text=Research+Grade\nPeptides"
                  alt="Research peptides"
                  className="rounded-3xl border border-sky-500/20 shadow-2xl shadow-sky-500/10"
                />
                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 bg-emerald-500 text-white rounded-2xl px-4 py-2 shadow-lg">
                  <p className="text-xs font-medium">Purity Verified</p>
                  <p className="text-lg font-bold">≥ 98%</p>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white text-slate-900 rounded-2xl px-4 py-2 shadow-lg">
                  <p className="text-xs text-slate-500 font-medium">Batch Tested</p>
                  <p className="text-sm font-bold">HPLC + Mass Spec</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- TRUST BAR ---- */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { icon: Shield, text: 'Third-Party Tested' },
              { icon: FlaskConical, text: 'HPLC Verified' },
              { icon: Award, text: 'Research Grade' },
              { icon: Truck, text: 'Ships in 24hrs' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center justify-center gap-2 text-sm font-medium text-slate-600">
                <Icon className="w-5 h-5 text-sky-600" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- CATEGORIES ---- */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-sm font-semibold text-sky-600 uppercase tracking-wider mb-1">Browse by Category</p>
            <h2 className="text-3xl font-extrabold text-slate-900">Research Categories</h2>
          </div>
          <Link to="/shop" className="hidden sm:flex items-center gap-1 text-sm text-sky-600 font-semibold hover:underline">
            All Products <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(cat => {
            const colors = categoryColors[cat.id];
            return (
              <Link
                key={cat.id}
                to={`/shop?cat=${cat.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white hover:shadow-lg transition-all hover:-translate-y-0.5 duration-200"
              >
                <div className={`h-2 bg-gradient-to-r ${colors.bg}`} />
                <div className="p-4 text-center">
                  <div className="text-3xl mb-2">{cat.icon}</div>
                  <p className="font-semibold text-slate-900 text-sm leading-tight">{cat.name}</p>
                  <p className="text-xs text-slate-500 mt-1 leading-snug line-clamp-2">{cat.description}</p>
                  <div className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full border ${colors.light}`}>
                    Shop <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ---- FEATURED PRODUCTS ---- */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-sm font-semibold text-sky-600 uppercase tracking-wider mb-1">Top Rated</p>
              <h2 className="text-3xl font-extrabold text-slate-900">Featured Products</h2>
            </div>
            <Link to="/shop" className="hidden sm:flex items-center gap-1 text-sm text-sky-600 font-semibold hover:underline">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ---- WHY US SECTION ---- */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-sky-600 uppercase tracking-wider mb-1">Why PeptideLab</p>
          <h2 className="text-3xl font-extrabold text-slate-900">Quality You Can Trust</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              img: 'https://placehold.co/320x200/f0f9ff/0ea5e9?text=HPLC+Analysis',
              title: 'HPLC Purity Testing',
              desc: 'Every batch undergoes rigorous high-performance liquid chromatography testing to verify purity above 98%. Full chromatograms available on request.',
            },
            {
              img: 'https://placehold.co/320x200/f0fdf4/10b981?text=Mass+Spectrometry',
              title: 'Mass Spectrometry Verification',
              desc: 'Molecular identity confirmed via ESI-MS or MALDI-TOF for every product. Certificate of Analysis provided with each order.',
            },
            {
              img: 'https://placehold.co/320x200/fefce8/f59e0b?text=Cold+Chain+Shipping',
              title: 'Cold Chain Logistics',
              desc: 'Lyophilized peptides shipped with dry ice when required. Temperature-controlled from our facility to your lab.',
            },
          ].map(item => (
            <div key={item.title} className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-md transition-shadow">
              <img src={item.img} alt={item.title} className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="font-bold text-slate-900 text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- TESTIMONIALS ---- */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-sky-400 uppercase tracking-wider mb-1">Researcher Reviews</p>
            <h2 className="text-3xl font-extrabold">Trusted by Scientists</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
                <div className="flex items-center gap-1 mb-4">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full" />
                  <div>
                    <p className="font-semibold text-white text-sm">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- CTA BANNER ---- */}
      <section className="py-16 bg-gradient-to-r from-sky-600 to-violet-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Ready to Advance Your Research?
          </h2>
          <p className="text-sky-100 text-lg mb-8">
            Join thousands of researchers who trust PeptideLab for consistent, high-purity peptides.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/shop"
              className="bg-white text-sky-700 hover:bg-sky-50 px-8 py-3.5 rounded-xl font-bold transition-colors"
            >
              Browse Products
            </Link>
            <Link
              to="/shop?cat=glp1"
              className="border-2 border-white/50 hover:border-white text-white px-8 py-3.5 rounded-xl font-bold transition-colors"
            >
              View GLP-1 Catalog
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
