import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-gray-950 border-t border-white/10 text-white/50 py-12 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
            </div>
            <span className="text-white font-bold">Smart Consumer Complaint Generator</span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            AI-powered legal assistance that helps you understand your consumer rights and generate professional complaint letters.
          </p>
          <p className="text-xs mt-4 text-white/30">For informational purposes only. Not legal advice.</p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white/80 font-semibold text-sm mb-4">Navigation</h4>
          <ul className="space-y-2 text-sm">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About Us' },
              { to: '/how-it-works', label: 'How It Works' },
              { to: '/complaint', label: 'File Complaint' },
            ].map(l => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-indigo-400 transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white/80 font-semibold text-sm mb-4">Account</h4>
          <ul className="space-y-2 text-sm">
            {[
              { to: '/login', label: 'Log In' },
              { to: '/register', label: 'Register' },
              { to: '/dashboard', label: 'Dashboard' },
              { to: '/admin/login', label: 'Admin Portal' },
            ].map(l => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-indigo-400 transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <p>© {new Date().getFullYear()} Smart Consumer Complaint Generator. All rights reserved.</p>
        <div className="flex items-center gap-1 text-indigo-400">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Powered by Google Gemini AI</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
