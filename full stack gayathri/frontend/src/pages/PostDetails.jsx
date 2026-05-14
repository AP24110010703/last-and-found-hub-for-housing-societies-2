import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { MapPin, Calendar, Tag, User, MessageSquare, ArrowLeft, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const PostDetails = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showMsgModal, setShowMsgModal] = useState(false);
  const [messageText, setMessageText] = useState('');
  const { userInfo } = useContext(AuthContext);
  const navigate = useNavigate();

  const fetchPost = async () => {
    try {
      const { data } = await API.get(`/posts/${id}`);
      setPost(data);
    } catch (error) {
      toast.error('Post not found');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!userInfo) return navigate('/login');
    
    try {
      await API.post('/messages', {
        receiverId: post.userId._id,
        postId: post._id,
        messageText,
      });
      toast.success('Message sent to owner!');
      setShowMsgModal(false);
      setMessageText('');
    } catch (error) {
      toast.error('Failed to send message');
    }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;

  const isOwner = userInfo?._id === post.userId._id;

  const getDefaultImage = () => {
    if (!post) return 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=800';
    const text = `${post.title} ${post.category}`.toLowerCase();
    if (text.includes('iphone') || text.includes('phone') || text.includes('mobile')) {
      return 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=800';
    }
    if (text.includes('dog') || text.includes('puppy') || text.includes('pet')) {
      return 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800';
    }
    if (text.includes('laptop') || text.includes('computer') || text.includes('macbook')) {
      return 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800';
    }
    if (text.includes('wallet') || text.includes('purse')) {
      return 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800';
    }
    if (text.includes('keys') || text.includes('key')) {
      return 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&q=80&w=800';
    }
    return 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=800';
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-zinc-400 hover:text-violet-400 transition-colors mb-8 group"
      >
        <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to search
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 aspect-square"
        >
          <img 
            src={post.image || getDefaultImage()} 
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="mb-6">
            <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block border ${
              post.postType === 'Lost' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
            }`}>
              {post.postType} Item
            </span>
            <h1 className="text-4xl font-extrabold text-zinc-100 mb-4">{post.title}</h1>
            <p className="text-zinc-300 text-lg leading-relaxed">{post.description}</p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-4 mb-8">
            <div className="flex items-center text-zinc-300">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mr-4">
                <Tag size={20} className="text-violet-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 font-medium">Category</p>
                <p className="font-bold text-zinc-100">{post.category}</p>
              </div>
            </div>
            <div className="flex items-center text-zinc-300">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mr-4">
                <MapPin size={20} className="text-violet-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 font-medium">Location</p>
                <p className="font-bold text-zinc-100">{post.location}</p>
              </div>
            </div>
            <div className="flex items-center text-zinc-300">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mr-4">
                <Calendar size={20} className="text-violet-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 font-medium">Date Reported</p>
                <p className="font-bold text-zinc-100">{new Date(post.date).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center text-zinc-300">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mr-4">
                <User size={20} className="text-violet-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 font-medium">Posted by</p>
                <p className="font-bold text-zinc-100">{post.userId.name}</p>
              </div>
            </div>
          </div>

          {!isOwner ? (
            <button 
              onClick={() => userInfo ? setShowMsgModal(true) : navigate('/login')}
              className="btn-primary w-full py-4 flex items-center justify-center space-x-3 text-lg"
            >
              <MessageSquare size={24} />
              <span>Contact Finder / Owner</span>
            </button>
          ) : (
            <div className="p-4 bg-violet-500/10 text-violet-400 rounded-2xl flex items-center justify-center border border-violet-500/20 shadow-[0_0_15px_rgba(139,92,246,0.1)]">
              <CheckCircle className="mr-2" />
              <span className="font-bold">This is your post</span>
            </div>
          )}
        </motion.div>
      </div>

      {/* Message Modal */}
      <AnimatePresence>
        {showMsgModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMsgModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card bg-zinc-900/90 rounded-3xl p-8 max-w-lg w-full relative shadow-2xl"
            >
              <h2 className="text-2xl font-bold mb-4 text-white">Send a Message</h2>
              <p className="text-zinc-400 mb-6">Contact the user regarding <span className="font-bold text-white">"{post.title}"</span></p>
              
              <form onSubmit={handleSendMessage} className="space-y-6">
                <textarea
                  className="input-field min-h-[150px] pt-3"
                  placeholder="Type your message here..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  required
                />
                <div className="flex space-x-4">
                  <button 
                    type="button" 
                    onClick={() => setShowMsgModal(false)}
                    className="flex-1 btn-secondary"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 btn-primary"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PostDetails;
