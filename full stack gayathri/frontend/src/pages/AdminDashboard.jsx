import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import adminService from '../services/adminService';

const AdminDashboard = () => {
    const { userInfo } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('users');
    const [users, setUsers] = useState([]);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (userInfo && userInfo.isAdmin) {
            fetchData();
        }
    }, [userInfo]);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const fetchedUsers = await adminService.getAllUsers(userInfo.token);
            const fetchedPosts = await adminService.getAllPosts(userInfo.token);
            setUsers(fetchedUsers);
            setPosts(fetchedPosts);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch admin data');
        }
        setLoading(false);
    };

    const handleDeleteUser = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await adminService.deleteUser(id, userInfo.token);
                setUsers(users.filter(user => user._id !== id));
            } catch (err) {
                alert(err.response?.data?.message || 'Failed to delete user');
            }
        }
    };

    const handleDeletePost = async (id) => {
        if (window.confirm('Are you sure you want to delete this post?')) {
            try {
                await adminService.deletePost(id, userInfo.token);
                setPosts(posts.filter(post => post._id !== id));
            } catch (err) {
                alert(err.response?.data?.message || 'Failed to delete post');
            }
        }
    };

    if (!userInfo || !userInfo.isAdmin) {
        return <div className="text-center mt-20 text-2xl font-bold text-red-500">Access Denied</div>;
    }

    return (
        <div className="min-h-screen bg-zinc-950 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-extrabold text-white mb-8 text-center tracking-tight">
                    Admin <span className="text-violet-500 drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]">Dashboard</span>
                </h1>

                {/* Tabs */}
                <div className="flex justify-center mb-8">
                    <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-1 rounded-xl shadow-lg inline-flex">
                        <button
                            onClick={() => setActiveTab('users')}
                            className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ease-in-out ${
                                activeTab === 'users' 
                                ? 'bg-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.3)]' 
                                : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
                            }`}
                        >
                            Manage Users
                        </button>
                        <button
                            onClick={() => setActiveTab('posts')}
                            className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ease-in-out ${
                                activeTab === 'posts' 
                                ? 'bg-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.3)]' 
                                : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
                            }`}
                        >
                            Manage Posts
                        </button>
                    </div>
                </div>

                {loading && <div className="text-center text-zinc-400 my-10 flex items-center justify-center gap-3">
                    <div className="w-5 h-5 border-2 border-violet-500 border-t-transparent rounded-full animate-spin"></div>
                    Loading data...
                </div>}
                
                {error && <div className="max-w-2xl mx-auto text-center text-red-400 my-10 bg-red-500/10 border border-red-500/20 p-4 rounded-xl backdrop-blur-sm">{error}</div>}

                {!loading && !error && (
                    <div className="bg-zinc-900/40 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-zinc-800/80">
                        {/* Users Tab */}
                        {activeTab === 'users' && (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-zinc-800/50">
                                    <thead className="bg-zinc-900/80 border-b border-zinc-800">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider">ID</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider">Name</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider">Email</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider">Admin</th>
                                            <th className="px-6 py-4 text-right text-xs font-semibold text-zinc-400 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-800/50">
                                        {users.length === 0 ? (
                                            <tr><td colSpan="5" className="px-6 py-8 text-center text-zinc-500">No users found.</td></tr>
                                        ) : (
                                            users.map(user => (
                                                <tr key={user._id} className="hover:bg-zinc-800/30 transition-colors duration-200">
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500 font-mono">{user._id.substring(0,8)}...</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-200">{user.name}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-400">{user.email}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                        {user.isAdmin ? (
                                                            <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]">Admin</span>
                                                        ) : (
                                                            <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-md bg-zinc-800 text-zinc-400 border border-zinc-700">User</span>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                        {!user.isAdmin && (
                                                            <button 
                                                                onClick={() => handleDeleteUser(user._id)}
                                                                className="text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 px-3 py-1.5 rounded-lg transition-all duration-200 active:scale-95 shadow-sm"
                                                            >
                                                                Delete
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* Posts Tab */}
                        {activeTab === 'posts' && (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-zinc-800/50">
                                    <thead className="bg-zinc-900/80 border-b border-zinc-800">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider">Title/Type</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider">Author</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider">Date</th>
                                            <th className="px-6 py-4 text-right text-xs font-semibold text-zinc-400 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-800/50">
                                        {posts.length === 0 ? (
                                            <tr><td colSpan="4" className="px-6 py-8 text-center text-zinc-500">No posts found.</td></tr>
                                        ) : (
                                            posts.map(post => (
                                                <tr key={post._id} className="hover:bg-zinc-800/30 transition-colors duration-200">
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="text-sm font-medium text-zinc-200">{post.title}</div>
                                                        <div className="text-xs text-zinc-500 mt-1">
                                                            <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider ${post.postType === 'Lost' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'}`}>
                                                                {post.postType || 'N/A'}
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-400">
                                                        {post.userId ? post.userId.name : 'Unknown User'}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500 font-mono">
                                                        {new Date(post.createdAt).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                        <button 
                                                            onClick={() => handleDeletePost(post._id)}
                                                            className="text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 px-3 py-1.5 rounded-lg transition-all duration-200 active:scale-95 shadow-sm"
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
