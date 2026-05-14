import { Search, Filter } from 'lucide-react';

const SearchFilter = ({ setFilters }) => {
  const categories = ['Electronics', 'Pets', 'Documents', 'Personal Items', 'Vehicles', 'Others'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="glass-card rounded-2xl p-6 mb-8 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative col-span-1 md:col-span-1">
          <Search className="absolute left-3 top-3.5 text-zinc-500" size={20} />
          <input
            type="text"
            name="search"
            placeholder="Search keyword..."
            className="input-field pl-10"
            onChange={handleChange}
          />
        </div>

        <div className="relative">
          <select 
            name="category" 
            className="input-field appearance-none cursor-pointer"
            onChange={handleChange}
          >
            <option value="">All Categories</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>

        <div className="relative">
          <select 
            name="postType" 
            className="input-field appearance-none cursor-pointer"
            onChange={handleChange}
          >
            <option value="">All Types</option>
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>
        </div>

        <div className="flex items-center justify-center bg-violet-500/10 border border-violet-500/20 shadow-[0_0_10px_rgba(139,92,246,0.2)] rounded-xl px-4 text-violet-400">
          <Filter size={18} className="mr-2" />
          <span className="text-sm font-medium tracking-wide">Active Filters</span>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
