import { useState, useEffect } from 'react';
import API from '../services/api';
import { MessageSquare, ArrowRight, User } from 'lucide-react';
import { motion } from 'framer-motion';

const MyMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    try {
      const { data } = await API.get('/messages/my-messages');
      setMessages(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-white mb-2">Messages</h1>
        <p className="text-zinc-400">Conversations about your reported items</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-500"></div></div>
      ) : (
        <div className="space-y-4">
          {messages.length > 0 ? (
            messages.map((msg, index) => (
              <motion.div 
                key={msg._id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-zinc-900/50 rounded-2xl p-6 shadow-sm border border-zinc-800/80 hover:shadow-[0_0_20px_rgba(139,92,246,0.1)] hover:border-violet-500/20 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-full bg-violet-500/10 flex items-center justify-center text-violet-400 border border-violet-500/20 shadow-[0_0_10px_rgba(139,92,246,0.2)]">
                      <User size={20} />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-bold text-zinc-100">{msg.senderId.name}</span>
                        <ArrowRight size={14} className="text-zinc-500" />
                        <span className="text-sm text-zinc-400">on "{msg.postId?.title}"</span>
                      </div>
                      <p className="text-zinc-300 bg-zinc-800/80 border border-zinc-700 p-4 rounded-2xl rounded-tl-none inline-block mt-2">
                        {msg.messageText}
                      </p>
                      <p className="text-[10px] text-zinc-500 mt-2 font-medium uppercase tracking-wider">
                        {new Date(msg.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="glass-card rounded-3xl p-12 text-center border-zinc-800">
              <MessageSquare size={48} className="mx-auto text-zinc-800 mb-4" />
              <p className="text-zinc-500">No messages found.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MyMessages;
