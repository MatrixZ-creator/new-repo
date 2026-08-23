import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowLeft, LogIn, AlertCircle, ShieldCheck } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const HRLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email || !password) {
      setError('Please enter both email and password.');
      setLoading(false);
      return;
    }

    if (!isSupabaseConfigured) {
      setError('Supabase is not configured. Please set up your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables.');
      setLoading(false);
      return;
    }

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError('Invalid email or password. Please try again.');
        setLoading(false);
        return;
      }

      if (data?.user) {
        // Fetch user role from company_users table
        const { data: companyUser, error: roleError } = await supabase
          .from('company_users')
          .select('email, name, role')
          .eq('email', data.user.email)
          .single();

        if (roleError || !companyUser) {
          await supabase.auth.signOut();
          setError('You are not authorized to access the HR portal.');
          setLoading(false);
          return;
        }

        // ONLY HR can access this page
        if (companyUser.role !== 'hr') {
          await supabase.auth.signOut();
          setError('This account does not have HR access.');
          setLoading(false);
          return;
        }

        localStorage.setItem(
          'funflips_hr_auth',
          JSON.stringify({ email: data.user.email, token: data.session.access_token })
        );
        setLoading(false);
        navigate('/hr-dashboard');
        return;
      }

      setError('Login failed. Please check your credentials and try again.');
      setLoading(false);
    } catch (err) {
      console.error('Supabase HR login error', err);
      setError('A network error occurred. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="h-screen max-h-screen bg-brand-beige p-4 sm:p-6 flex items-center justify-center font-sans relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-navy/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 relative z-10">
        
        {/* Back Link */}
        <Link
          to="/careers"
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-brand-orange mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Careers</span>
        </Link>

        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-brand-navy text-brand-yellow rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg border border-brand-yellow/30">
            <Lock className="w-7 h-7 text-brand-yellow" />
          </div>
          <h1 className="text-xl sm:text-2xl font-sans font-normal text-brand-navy-dark uppercase tracking-wide">
            HR & Employee Login
          </h1>
          <p className="text-xs text-gray-500 font-medium mt-1">
            Access internal recruitment portal & job management
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-2xl flex items-center gap-2.5 mb-4">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-extrabold uppercase text-brand-navy-dark tracking-wider mb-1.5">
              Corporate Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your Email"
                required
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-semibold text-xs sm:text-sm text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all shadow-inner"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase text-brand-navy-dark tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl font-semibold text-xs sm:text-sm text-brand-navy focus:outline-none focus:border-brand-orange focus:bg-white transition-all shadow-inner"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-orange hover:bg-brand-navy text-white font-extrabold py-3 rounded-2xl uppercase tracking-wider text-xs sm:text-sm transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <LogIn className="w-4 h-4" />
            <span>{loading ? 'Authenticating...' : 'Sign In to Portal'}</span>
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-gray-100 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs text-gray-400 font-medium bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-orange" />
            <span>Secured via Supabase Authentication</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HRLogin;
