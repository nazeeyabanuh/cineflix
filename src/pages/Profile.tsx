import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { User, Mail, PersonStanding, Crown, LogOut, Zap } from 'lucide-react';

const Profile = () => {
  const { user, logout, upgradeSubscription } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = () => {
    logout();
    toast({ title: 'Logged out', description: 'See you next time! 👋' });
    navigate('/login');
  };

  const handleUpgrade = () => {
    upgradeSubscription();
    toast({ title: '🎉 Upgraded!', description: 'Welcome to Netflick Premium!' });
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  const isPaid = user.subscriptionType === 'paid';

  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-4xl font-black mx-auto mb-4 shadow-lg">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <h1 className="text-2xl font-bold text-foreground">{user.name}</h1>
          {isPaid ? (
            <div className="flex items-center justify-center gap-1.5 mt-2">
              <Crown size={16} className="text-yellow-400" />
              <span className="text-yellow-400 font-semibold text-sm">Premium Member</span>
            </div>
          ) : (
            <span className="text-muted-foreground text-sm mt-1 block">Free Member</span>
          )}
        </div>

        {/* Info card */}
        <div className="bg-card border border-border rounded-xl overflow-hidden mb-6 shadow-lg">
          <div className="px-6 py-4 border-b border-border">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Account Details</h2>
          </div>

          <div className="divide-y divide-border">
            <InfoRow icon={<User size={16} />} label="Name" value={user.name} />
            <InfoRow icon={<Mail size={16} />} label="Email" value={user.email} />
            <InfoRow icon={<PersonStanding size={16} />} label="Gender" value={user.gender} />
            <InfoRow
              icon={isPaid ? <Crown size={16} className="text-yellow-400" /> : <Zap size={16} />}
              label="Plan"
              value={isPaid ? 'Premium' : 'Free'}
              highlight={isPaid}
            />
          </div>
        </div>

        {/* Free user upgrade banner */}
        {!isPaid && (
          <div className="bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 rounded-xl p-6 mb-6 text-center">
            <Crown size={32} className="text-primary mx-auto mb-3" />
            <h3 className="text-foreground font-bold text-lg mb-1">Upgrade to Premium</h3>
            <p className="text-muted-foreground text-sm mb-4">
              🔒 Unlock unlimited access to all movies, TV shows, and anime in HD quality
            </p>
            <button
              onClick={handleUpgrade}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-3 rounded-lg transition-colors w-full"
            >
              Upgrade Now — It's Free! ✨
            </button>
          </div>
        )}

        {/* Premium badge */}
        {isPaid && (
          <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/5 border border-yellow-500/30 rounded-xl p-6 mb-6 text-center">
            <div className="text-4xl mb-2">🎉</div>
            <h3 className="text-yellow-400 font-bold text-lg mb-1">You're a Premium Member!</h3>
            <p className="text-muted-foreground text-sm">
              Enjoy unlimited access to all content in the highest quality
            </p>
          </div>
        )}

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 w-full border border-destructive/50 hover:bg-destructive/10 text-destructive font-semibold py-3 rounded-xl transition-colors"
        >
          <LogOut size={18} /> Sign Out
        </button>
      </div>
    </div>
  );
};

const InfoRow = ({
  icon,
  label,
  value,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}) => (
  <div className="flex items-center gap-4 px-6 py-4">
    <span className={`shrink-0 ${highlight ? 'text-yellow-400' : 'text-muted-foreground'}`}>{icon}</span>
    <div className="flex-1 min-w-0">
      <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
      <p className={`text-sm font-medium truncate ${highlight ? 'text-yellow-400' : 'text-foreground'}`}>
        {value}
      </p>
    </div>
  </div>
);

export default Profile;
