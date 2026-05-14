import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Mail, Lock, User, ArrowRight, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await register(formData.name, formData.email, formData.password);
      toast.success('Account created successfully!');
      if (data && data.isAdmin) {
          navigate('/admin');
      } else {
          navigate('/dashboard');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-zinc-950">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="glass-card overflow-hidden">
          <div className="p-8">
            <div className="w-16 h-16 bg-violet-500/10 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-[0_0_15px_rgba(139,92,246,0.2)] border border-violet-500/20">
              <UserPlus className="text-violet-400 w-10 h-10 drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]" />
            </div>
            <h2 className="text-3xl font-bold text-center text-white mb-2 tracking-tight">Join Hub</h2>
            <p className="text-zinc-400 text-center mb-8">Create an account to report and find items</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-3.5 text-zinc-500" size={18} />
                <input
                  type="text"
                  placeholder="Full Name"
                  className="input-field pl-12"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-4 top-3.5 text-zinc-500" size={18} />
                <input
                  type="email"
                  placeholder="Email address"
                  className="input-field pl-12"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-3.5 text-zinc-500" size={18} />
                <input
                  type="password"
                  placeholder="Password"
                  className="input-field pl-12"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full btn-primary py-3.5 flex items-center justify-center space-x-2"
              >
                {loading ? 'Creating account...' : (
                  <>
                    <span>Sign Up</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-zinc-800/80 text-center">
              <p className="text-zinc-400">
                Already have an account?{' '}
                <Link to="/login" className="text-violet-400 font-bold hover:text-violet-300 drop-shadow-[0_0_5px_rgba(139,92,246,0.3)] transition-all">
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
