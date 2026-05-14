import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut, User, PlusCircle, MessageSquare, Search, ShieldAlert } from 'lucide-react';

const Navbar = () => {
  const { userInfo, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-violet-600 rounded-lg flex items-center justify-center shadow-lg shadow-violet-600/30 group-hover:scale-105 transition-transform">
              <Search className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-indigo-600">
              Lost&Found Hub
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-zinc-400 hover:text-violet-400 font-medium transition-colors">Browse</Link>
            {userInfo ? (
              <div className="flex items-center gap-4">
                {userInfo.isAdmin && (
                  <Link to="/admin" className="flex items-center gap-2 p-2 text-violet-400 hover:text-violet-300 hover:bg-violet-500/10 rounded-lg transition-all font-bold">
                    <ShieldAlert size={20} />
                    <span className="hidden lg:inline text-sm">Admin</span>
                  </Link>
                )}
                <Link to="/messages" className="p-2 text-zinc-400 hover:text-violet-400 hover:bg-zinc-800 rounded-lg transition-all flex items-center justify-center">
                  <MessageSquare size={20} />
                </Link>
                <Link to="/dashboard" className="p-2 text-zinc-400 hover:text-violet-400 hover:bg-zinc-800 rounded-lg transition-all flex items-center justify-center">
                  <User size={20} />
                </Link>
                <Link to="/create-post" className="btn-primary">
                  <PlusCircle size={18} />
                  <span>Report Item</span>
                </Link>
                <button onClick={handleLogout} className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all flex items-center justify-center">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="px-5 py-2 text-zinc-400 font-medium hover:text-violet-400 transition-colors">Login</Link>
                <Link to="/register" className="btn-primary px-5 py-2">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
