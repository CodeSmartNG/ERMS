import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  MapPin, 
  Lock, 
  BarChart3, 
  WifiOff, 
  CheckCircle2, 
  ArrowRight,
  Fingerprint
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 font-sans">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="bg-brand-500 p-2 rounded-lg">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>
          {/* ⬇️ UPDATED: Kaventra branding in the navbar */}
          <span className="text-white font-bold text-xl tracking-tight">Kaventra ERMS</span>
        </div>
        <div>
          <Link 
            to="/login" 
            className="text-sm font-semibold text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-all"
          >
            Agent Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-20 pb-24 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold mb-8 uppercase tracking-wide">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          Election Results Management System
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight max-w-4xl mx-auto">
          Secure, Transparent & <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-green-300">Tamper-Proof</span> Election Results
        </h1>
        
        <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto">
          A military-grade results collation portal designed for political parties and independent observers. 
          Collect, verify, and track election results from the Polling Unit to the National level in real-time.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/login" className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-bold transition-all flex items-center justify-center gap-2">
            Access Portal <ArrowRight className="h-4 w-4" />
          </Link>
          <a href="#features" className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold transition-all">
            Learn More
          </a>
        </div>
      </main>

      {/* Features Grid */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20 border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Built for Election Integrity</h2>
          <p className="mt-2 text-slate-400">Why agents and party leaders trust Kaventra ERMS.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <div className="bg-brand-500/20 p-3 rounded-lg w-fit mb-4">
              <Lock className="h-6 w-6 text-brand-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Cryptographic Hashing</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Every result is hashed using SHA-256 and chained to the previous result. Any tampering with past results instantly breaks the chain and alerts administrators.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <div className="bg-blue-500/20 p-3 rounded-lg w-fit mb-4">
              <MapPin className="h-6 w-6 text-blue-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Live GPS Tracking</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Results are geo-tagged at the moment of submission. Administrators can view a live map to confirm agents are actually at their assigned polling units.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <div className="bg-purple-500/20 p-3 rounded-lg w-fit mb-4">
              <WifiOff className="h-6 w-6 text-purple-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Offline-First PWA</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Works in areas with zero network coverage. Agents can take photos and submit results offline; the app securely queues and syncs them when connectivity returns.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <div className="bg-amber-500/20 p-3 rounded-lg w-fit mb-4">
              <Fingerprint className="h-6 w-6 text-amber-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Photo Evidence</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Agents must upload photos of the EC8A forms. Photos are hashed on the device before upload to ensure the image hasn't been altered or deep-faked.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <div className="bg-green-500/20 p-3 rounded-lg w-fit mb-4">
              <BarChart3 className="h-6 w-6 text-green-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Automated Collation</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Results automatically roll up from the Polling Unit to Ward, LGA, State, and National levels with real-time party leaderboards.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <div className="bg-red-500/20 p-3 rounded-lg w-fit mb-4">
              <ShieldCheck className="h-6 w-6 text-red-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Strict Role Isolation</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              A Ward Admin can only see data for their specific Ward. State Admins only see their State. Unauthorized access is blocked at the database level.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center text-sm text-slate-500">
        {/* ⬇️ UPDATED: Kaventra Technologies in the footer */}
        <p>© {new Date().getFullYear()} Kaventra Technologies. All rights reserved.</p>
        <p className="mt-1">Secure Election Infrastructure for Nigeria.</p>
      </footer>
    </div>
  );
}
