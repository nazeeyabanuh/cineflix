import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';

const OTPVerification = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (s: number) =>
    `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length === 6) {
      setOtp(pasted.split(''));
      inputRefs.current[5]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length < 6) {
      toast({ title: 'Error', description: 'Please enter the 6-digit OTP.', variant: 'destructive' });
      return;
    }

    if (timeLeft === 0) {
      toast({ title: 'OTP Expired', description: 'Please sign up again.', variant: 'destructive' });
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 500));

    const storedOtp = localStorage.getItem('netflick_otp');
    if (code === storedOtp) {
      const pendingUser = localStorage.getItem('netflick_pending_user');
      if (pendingUser) {
        register(JSON.parse(pendingUser));
        localStorage.removeItem('netflick_pending_user');
        localStorage.removeItem('netflick_otp');
        localStorage.removeItem('netflick_otp_expiry');
      }
      setLoading(false);
      toast({ title: '✅ Verified!', description: 'Account created successfully. Please sign in.' });
      navigate('/login');
    } else {
      setLoading(false);
      toast({ title: '❌ Wrong OTP', description: 'The code you entered is incorrect.', variant: 'destructive' });
    }
  };

  const handleResend = () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    localStorage.setItem('netflick_otp', otp);
    setTimeLeft(600);
    setOtp(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
    toast({ title: 'OTP Resent!', description: `New code: ${otp}` });
    console.log('[NETFLICK] New OTP:', otp);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 bg-background"
      style={{ backgroundImage: 'radial-gradient(ellipse at center, hsl(var(--primary)/0.08) 0%, transparent 70%)' }}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-primary tracking-tighter mb-1">NETFLICK</h1>
          <p className="text-muted-foreground text-sm">Email Verification</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-8 shadow-2xl text-center">
          <div className="text-5xl mb-4">📧</div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Check your email</h2>
          <p className="text-muted-foreground text-sm mb-8">
            We sent a 6-digit code to your email.<br />
            <span className="text-xs opacity-70">(For demo: check the toast notification or browser console)</span>
          </p>

          {/* OTP inputs */}
          <div className="flex gap-2.5 justify-center mb-6" onPaste={handlePaste}>
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={el => { inputRefs.current[i] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={e => handleChange(i, e.target.value)}
                onKeyDown={e => handleKeyDown(i, e)}
                className={`w-12 h-14 text-center text-xl font-bold bg-secondary border-2 rounded-lg text-foreground focus:outline-none transition-all ${
                  digit ? 'border-primary' : 'border-border focus:border-primary'
                }`}
              />
            ))}
          </div>

          {/* Timer */}
          <p className={`text-sm mb-6 ${timeLeft === 0 ? 'text-destructive' : 'text-muted-foreground'}`}>
            {timeLeft > 0 ? `Code expires in ${formatTime(timeLeft)}` : 'Code expired'}
          </p>

          <button
            onClick={handleVerify}
            disabled={loading || otp.join('').length < 6}
            className="w-full bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground font-bold py-3 rounded-lg transition-colors mb-4"
          >
            {loading ? 'Verifying...' : 'Verify Code'}
          </button>

          <button
            onClick={handleResend}
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Didn't receive it? <span className="text-primary font-medium">Resend code</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;
