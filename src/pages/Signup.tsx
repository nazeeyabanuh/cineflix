import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Eye, EyeOff } from 'lucide-react';

const Signup = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: '',
    email: '',
    gender: '',
    password: '',
    confirmPassword: '',
    subscriptionType: 'free' as 'free' | 'paid',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (field: string, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.gender || !form.password || !form.confirmPassword) {
      toast({ title: 'Error', description: 'Please fill in all fields.', variant: 'destructive' });
      return;
    }
    if (form.password !== form.confirmPassword) {
      toast({ title: 'Error', description: 'Passwords do not match.', variant: 'destructive' });
      return;
    }
    if (form.password.length < 6) {
      toast({ title: 'Error', description: 'Password must be at least 6 characters.', variant: 'destructive' });
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 600));

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    localStorage.setItem('netflick_pending_user', JSON.stringify({ ...form }));
    localStorage.setItem('netflick_otp', otp);
    localStorage.setItem('netflick_otp_expiry', (Date.now() + 10 * 60 * 1000).toString());

    setLoading(false);
    toast({
      title: 'OTP Generated!',
      description: `Your verification code is: ${otp} (check console for demo)`,
    });
    console.log(`[NETFLICK] OTP for ${form.email}: ${otp}`);

    navigate('/otp');
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-8 bg-background"
      style={{ backgroundImage: 'radial-gradient(ellipse at center, hsl(var(--primary)/0.08) 0%, transparent 70%)' }}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-primary tracking-tighter mb-1">NETFLICK</h1>
          <p className="text-muted-foreground text-sm">Create your account to start watching</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-foreground mb-6">Sign Up</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-muted-foreground">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={e => update('name', e.target.value)}
                placeholder="John Doe"
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-muted-foreground">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={e => update('email', e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
              />
            </div>

            {/* Gender */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-muted-foreground">Gender</label>
              <select
                value={form.gender}
                onChange={e => update('gender', e.target.value)}
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors text-sm"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-muted-foreground">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => update('password', e.target.value)}
                  placeholder="Min. 6 characters"
                  className="w-full bg-secondary border border-border rounded-lg px-4 py-3 pr-12 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-muted-foreground">Confirm Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.confirmPassword}
                onChange={e => update('confirmPassword', e.target.value)}
                placeholder="Re-enter password"
                className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
              />
            </div>

            {/* Subscription */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-muted-foreground">Subscription Plan</label>
              <div className="flex gap-3">
                {(['free', 'paid'] as const).map(plan => (
                  <button
                    key={plan}
                    type="button"
                    onClick={() => update('subscriptionType', plan)}
                    className={`flex-1 py-2.5 rounded-lg border text-sm font-semibold capitalize transition-all ${
                      form.subscriptionType === plan
                        ? 'bg-primary border-primary text-primary-foreground'
                        : 'bg-secondary border-border text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    {plan === 'free' ? '🆓 Free' : '👑 Premium'}
                  </button>
                ))}
              </div>
              {form.subscriptionType === 'paid' && (
                <p className="text-xs text-primary">✨ Unlimited access to all content</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 disabled:opacity-60 text-primary-foreground font-bold py-3 rounded-lg transition-colors mt-2"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-muted-foreground text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
