import { MapPin, Calendar, Tag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
  const isLost = post.postType === 'Lost';

  const getDefaultImage = () => {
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
    <div className="glass-card group overflow-hidden hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] hover:border-violet-500/30 transition-all duration-300 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={post.image || getDefaultImage()} 
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className={`absolute top-4 left-4 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider ${
          isLost ? 'bg-rose-500 text-white shadow-[0_0_15px_rgba(244,63,94,0.5)]' : 'bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]'
        }`}>
          {post.postType}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center space-x-2 text-violet-400 text-xs font-semibold mb-2 uppercase tracking-wide">
          <Tag size={14} />
          <span>{post.category}</span>
        </div>
        
        <h3 className="text-xl font-bold text-zinc-100 mb-2 group-hover:text-violet-400 transition-colors line-clamp-1">
          {post.title}
        </h3>
        
        <p className="text-zinc-400 text-sm mb-4 line-clamp-2 flex-grow">
          {post.description}
        </p>

        <div className="space-y-2 mb-6">
          <div className="flex items-center text-zinc-500 text-sm">
            <MapPin size={16} className="mr-2 text-violet-400/70" />
            <span className="truncate">{post.location}</span>
          </div>
          <div className="flex items-center text-zinc-500 text-sm">
            <Calendar size={16} className="mr-2 text-violet-400/70" />
            <span>{new Date(post.date).toLocaleDateString()}</span>
          </div>
        </div>

        <Link 
          to={`/post/${post._id}`}
          className="w-full btn-secondary flex items-center justify-center space-x-2 group/btn"
        >
          <span>View Details</span>
          <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default PostCard;
