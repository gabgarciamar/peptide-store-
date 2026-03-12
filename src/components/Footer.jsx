import { Link } from 'react-router-dom';
import { FlaskConical, Mail, Phone, MapPin, Shield, Truck, Award, RefreshCw } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Trust badges */}
      <div className="border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Third-Party Tested', desc: 'COA available for every batch' },
              { icon: Award, title: '≥98% Purity', desc: 'Verified by HPLC & Mass Spec' },
              { icon: Truck, title: 'Fast Shipping', desc: 'Ships within 24–48 hours' },
              { icon: RefreshCw, title: '30-Day Returns', desc: 'Hassle-free return policy' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <div className="w-10 h-10 bg-sky-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl text-white mb-3">
              <FlaskConical className="w-6 h-6 text-sky-400" />
              Peptide<span className="text-sky-400">Lab</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Premium research-grade peptides and GLP-1 compounds for scientific investigation. All products are sold strictly for research purposes only.
            </p>
            <div className="mt-4 space-y-2">
              <a href="mailto:research@peptidelab.com" className="flex items-center gap-2 text-sm text-slate-400 hover:text-sky-400 transition-colors">
                <Mail className="w-4 h-4" /> research@peptidelab.com
              </a>
              <a href="tel:+18005550199" className="flex items-center gap-2 text-sm text-slate-400 hover:text-sky-400 transition-colors">
                <Phone className="w-4 h-4" /> 1-800-555-0199
              </a>
              <p className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="w-4 h-4" /> San Diego, CA 92121
              </p>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-semibold text-white mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              {[
                ['All Products', '/shop'],
                ['GLP-1 Agonists', '/shop?cat=glp1'],
                ['Growth Hormone', '/shop?cat=growth'],
                ['Healing & Recovery', '/shop?cat=healing'],
                ['Cognitive Peptides', '/shop?cat=cognitive'],
                ['Metabolic Peptides', '/shop?cat=metabolic'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-slate-400 hover:text-sky-400 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              {[
                ['About Us', '/about'],
                ['Quality & Testing', '/quality'],
                ['Research Library', '/research'],
                ['Certificate of Analysis', '/coa'],
                ['Blog', '/blog'],
                ['Contact', '/contact'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-slate-400 hover:text-sky-400 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-semibold text-white mb-4">Policies</h3>
            <ul className="space-y-2 text-sm">
              {[
                ['Shipping Policy', '/shipping'],
                ['Return Policy', '/returns'],
                ['Privacy Policy', '/privacy'],
                ['Terms of Service', '/terms'],
                ['Research Disclaimer', '/disclaimer'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-slate-400 hover:text-sky-400 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <h3 className="font-semibold text-white mb-2 text-sm">Research Updates</h3>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
                <button className="bg-sky-600 text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-sky-700 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer & copyright */}
        <div className="mt-10 pt-6 border-t border-slate-700">
          <div className="bg-slate-800/50 rounded-lg p-4 mb-4">
            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-300">Research Use Only Disclaimer:</strong> All products sold by PeptideLab are intended solely for laboratory research and scientific investigation. These products are not approved by the FDA for human or veterinary use and are not intended for diagnostic, therapeutic, or clinical application. By purchasing, you confirm your compliance with all applicable local, state, and federal laws.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} PeptideLab Research. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span>Secured by SSL</span>
              <span>•</span>
              <span>Visa / Mastercard / Crypto</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
