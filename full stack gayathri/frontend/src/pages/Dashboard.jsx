import { useState, useEffect, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, FileText, Settings, Trash2, Edit, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

const Dashboard = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { userInfo } = useContext(AuthContext);

  const fetchMyPosts = async () => {
    try {
      const { data } = await API.get('/posts/my-posts');
      setPosts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await API.delete(`/posts/${id}`);
        toast.success('Post deleted');
        setPosts(posts.filter(p => p._id !== id));
      } catch (error) {
        toast.error('Failed to delete post');
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
        <div>
          <h1 className="text-4xl font-extrabold text-white mb-2">My Dashboard</h1>
          <p className="text-zinc-400">Manage your reports and track your findings</p>
        </div>
        <Link to="/create-post" className="mt-4 md:mt-0 btn-primary">
          <FileText size={20} className="shrink-0" />
          <span>New Report</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <div className="glass-card p-6 border border-zinc-800/80 shadow-2xl">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 bg-violet-500/10 rounded-2xl flex items-center justify-center text-violet-400 shadow-[0_0_15px_rgba(139,92,246,0.2)] border border-violet-500/20">
                <LayoutDashboard size={24} />
              </div>
              <div>
                <p className="text-sm text-zinc-400">Hello,</p>
                <p className="font-bold text-zinc-100">{userInfo?.name}</p>
              </div>
            </div>
            
            <nav className="space-y-2">
              <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-500/10 text-violet-400 font-bold border border-violet-500/20 shadow-[0_0_10px_rgba(139,92,246,0.1)]">
                <FileText size={20} />
                <span>My Posts</span>
              </Link>
              <Link to="/messages" className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-zinc-800/50 font-medium group transition-all">
                <MessageCircle size={20} className="group-hover:text-violet-400" />
                <span>Messages</span>
              </Link>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-zinc-800/50 font-medium group transition-all">
                <Settings size={20} className="group-hover:text-violet-400" />
                <span>Account</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-500"></div></div>
          ) : (
            <div className="space-y-6">
              {posts.length > 0 ? (
                posts.map((post) => (
                  <motion.div 
                    key={post._id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-zinc-900/50 rounded-2xl p-6 shadow-lg border border-zinc-800/80 flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 hover:shadow-[0_0_20px_rgba(139,92,246,0.1)] hover:border-violet-500/20 transition-all duration-300"
                  >
                    <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={post.image || 'https://via.placeholder.com/100'} alt="" className="w-full h-full object-cover" />
                    </div>
                    
                    <div className="flex-grow text-center md:text-left">
                      <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-2">
                        <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase border ${
                          post.postType === 'Lost' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        }`}>
                          {post.postType}
                        </span>
                        <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase bg-zinc-800 text-zinc-400 border border-zinc-700">
                          {post.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-zinc-100 mb-1">{post.title}</h3>
                      <p className="text-sm text-zinc-400">{new Date(post.date).toLocaleDateString()} • {post.location}</p>
                    </div>

                    <div className="flex space-x-2">
                      <Link to={`/post/${post._id}`} className="p-2.5 rounded-xl bg-zinc-800 text-zinc-400 hover:bg-violet-500/10 hover:text-violet-400 border border-transparent hover:border-violet-500/20 transition-all shadow-sm hover:shadow-[0_0_10px_rgba(139,92,246,0.2)]">
                        <Edit size={20} />
                      </Link>
                      <button 
                        onClick={() => handleDelete(post._id)}
                        className="p-2.5 rounded-xl bg-zinc-800 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400 border border-transparent hover:border-rose-500/20 transition-all shadow-sm hover:shadow-[0_0_10px_rgba(244,63,94,0.2)]"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="bg-zinc-900/40 rounded-3xl p-12 text-center border-2 border-dashed border-zinc-800/80">
                  <p className="text-zinc-500 mb-4">You haven't posted anything yet.</p>
                  <Link to="/create-post" className="btn-primary inline-block">Create your first post</Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
