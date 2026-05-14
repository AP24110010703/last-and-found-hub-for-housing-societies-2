import { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Camera, MapPin, Calendar, Tag, FileText, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const CreatePost = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Electronics',
    location: '',
    date: '',
    postType: 'Lost',
    image: '',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const categories = ['Electronics', 'Pets', 'Documents', 'Personal Items', 'Vehicles', 'Others'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post('/posts', formData);
      toast.success('Report submitted successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Submit Error:', error);
      toast.error(error.response?.data?.message || 'Failed to submit report - check console');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card overflow-hidden"
      >
        <div className="p-8 md:p-12">
          <div className="mb-10 text-center">
            <h1 className="text-3xl font-bold text-white mb-2">Report an Item</h1>
            <p className="text-zinc-400">Provide details about the item to help the community</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-300 ml-1">Report Type</label>
                <div className="flex p-1 bg-zinc-900 border border-zinc-800 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, postType: 'Lost' })}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                      formData.postType === 'Lost' ? 'bg-rose-500/20 text-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.3)]' : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    Lost Item
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, postType: 'Found' })}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${
                      formData.postType === 'Found' ? 'bg-emerald-500/20 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.3)]' : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    Found Item
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-300 ml-1">Category</label>
                <div className="relative">
                  <Tag className="absolute left-4 top-3.5 text-zinc-500" size={18} />
                  <select
                    className="input-field pl-12 appearance-none"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-300 ml-1">Item Title</label>
              <div className="relative">
                <FileText className="absolute left-4 top-3.5 text-zinc-500" size={18} />
                <input
                  type="text"
                  placeholder="e.g. Lost Black iPhone 13"
                  className="input-field pl-12"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-300 ml-1">Description</label>
              <textarea
                placeholder="Describe the item, unique markings, etc."
                className="input-field min-h-[120px] pt-3"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-300 ml-1">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-3.5 text-zinc-500" size={18} />
                  <input
                    type="text"
                    placeholder="Where was it seen?"
                    className="input-field pl-12"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-300 ml-1">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-3.5 text-zinc-500" size={18} />
                  <input
                    type="date"
                    className="input-field pl-12"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-300 ml-1">Image URL (Optional)</label>
              <div className="relative">
                <Camera className="absolute left-4 top-3.5 text-zinc-500" size={18} />
                <input
                  type="text"
                  placeholder="Paste image link here"
                  className="input-field pl-12"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                />
              </div>
              
              {/* Image Preview Area */}
              {formData.image && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-2 bg-zinc-900 rounded-2xl border border-dashed border-zinc-700 overflow-hidden group relative"
                >
                  <img 
                    src={formData.image} 
                    alt="Preview" 
                    className="w-full h-48 object-cover rounded-xl"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/600x400?text=Invalid+Image+URL';
                    }}
                  />
                  <div className="absolute top-4 left-4 bg-zinc-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-zinc-300 border border-zinc-700 shadow-sm">
                    Image Preview
                  </div>
                </motion.div>
              )}
            </div>

            <div className="pt-6">
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-4 inline-flex items-center justify-center gap-2"
              >
                {loading ? 'Submitting...' : (
                  <>
                    <Send size={20} className="shrink-0" />
                    <span>Publish Report</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default CreatePost;
