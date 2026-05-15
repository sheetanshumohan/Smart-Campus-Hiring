import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Paperclip, 
  PlusCircle, 
  History, 
  MoreVertical, 
  Copy, 
  ThumbsUp, 
  ThumbsDown, 
  User, 
  Bot, 
  Sparkles, 
  Trash2, 
  ChevronLeft,
  X,
  MessageSquare,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const suggestedPrompts = [
  "Review my resume",
  "What jobs match my profile?",
  "How do I prepare for DSA rounds?",
  "Suggest learning resources for Python",
  "Mock HR interview questions"
];

const mockHistory = [
  { id: 1, date: 'Today', preview: 'How can I improve my React skills?', messages: [] },
  { id: 2, date: 'Yesterday', preview: 'What is the average salary for SDE-1?', messages: [] },
  { id: 3, date: '12 May', preview: 'Tell me about Google Interview process', messages: [] },
];

const AIChatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [history, setHistory] = useState(mockHistory);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (text = input) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI Response
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        role: 'bot',
        content: getBotResponse(text),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getBotResponse = (query) => {
    if (query.toLowerCase().includes('resume')) {
      return "I can definitely help with that! Please upload your resume using the attachment icon 📎. I'll analyze it for:\n\n1. **Keyword Optimization** for ATS\n2. **Formatting** improvements\n3. **Skill Gaps** based on your target roles\n4. **Quantifiable Impact** of your bullet points.";
    }
    if (query.toLowerCase().includes('python')) {
      return "Python is a great choice! Here are some curated resources to master it:\n\n* [Official Python Tutorial](https://docs.python.org/3/tutorial/)\n* [Real Python](https://realpython.com/)\n* [Automate the Boring Stuff](https://automatetheboringstuff.com/)\n\nWould you like a learning roadmap for a specific field like **Data Science** or **Web Development**?";
    }
    return "That's a great question! As your AI Career Counselor, I'm here to help you navigate your professional journey. \n\nCould you tell me a bit more about your current background or what you're aiming for? For example, are you preparing for a specific interview or looking to switch domains?";
  };

  const handleNewChat = () => {
    setMessages([]);
    setInput('');
  };

  const deleteHistory = (id) => {
    setHistory(history.filter(h => h.id !== id));
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-body relative">
      
      {/* Left Drawer (Chat History) */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute inset-y-0 left-0 w-80 bg-primary z-50 flex flex-col shadow-2xl"
            >
              <div className="p-6 flex items-center justify-between border-b border-white/10">
                <span className="text-white font-bold tracking-tight flex items-center gap-2">
                  <History size={18} className="text-accent" /> Chat History
                </span>
                <button onClick={() => setIsDrawerOpen(false)} className="text-white/50 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="p-4">
                <button 
                  onClick={() => { handleNewChat(); setIsDrawerOpen(false); }}
                  className="w-full flex items-center gap-2 justify-center py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/10 transition-all mb-6"
                >
                  <PlusCircle size={18} /> New Chat
                </button>

                <div className="space-y-6 overflow-y-auto max-h-[calc(100vh-200px)] custom-scrollbar pr-2">
                  {history.map((item) => (
                    <div key={item.id} className="space-y-3">
                      <p className="text-[10px] font-black text-indigo-300 uppercase tracking-widest px-2">{item.date}</p>
                      <div className="group relative">
                        <button className="w-full text-left p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition-all">
                          <p className="text-sm text-white font-medium truncate pr-6">{item.preview}</p>
                        </button>
                        <button 
                          onClick={() => deleteHistory(item.id)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 p-1.5 text-rose-400 hover:bg-rose-500/20 rounded-lg transition-all"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm z-40"
            />
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col h-full relative">
        
        {/* Top Bar */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-30 shrink-0 shadow-sm">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDrawerOpen(true)}
              className="p-2.5 text-slate-500 hover:bg-slate-50 rounded-xl transition-all"
            >
              <History size={22} />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-accent ring-4 ring-indigo-50">
                <Bot size={24} />
              </div>
              <div>
                <h1 className="text-sm font-bold text-primary flex items-center gap-2">
                  AI Career Assistant
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase rounded-full border border-emerald-100 tracking-wider">
                    Powered by AI
                  </span>
                </h1>
                <p className="text-[10px] text-slate-400 font-medium italic">Ready to help you grow 🚀</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={handleNewChat}
              className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-primary text-xs font-bold rounded-xl transition-all"
            >
              <PlusCircle size={16} /> New Chat
            </button>
            <div className="w-px h-6 bg-slate-200 mx-2" />
            <button className="p-2 text-slate-400 hover:text-primary transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
        </header>

        {/* Chat Area */}
        <main className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth custom-scrollbar bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px]">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center max-w-2xl mx-auto space-y-8 text-center">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-24 h-24 rounded-[32px] bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white shadow-2xl shadow-indigo-200"
              >
                <Bot size={48} />
              </motion.div>
              
              <div className="space-y-2">
                <h2 className="text-3xl font-heading font-extrabold text-primary">Hi Sheetanshu! I'm your AI Career Assistant 👋</h2>
                <p className="text-slate-500 font-medium">How can I help you accelerate your career journey today?</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full pt-4">
                {suggestedPrompts.map((prompt, i) => (
                  <motion.button 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => handleSend(prompt)}
                    className="p-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:border-accent hover:bg-indigo-50/50 hover:text-accent transition-all text-left flex items-center justify-between group shadow-sm"
                  >
                    {prompt}
                    <ChevronLeft className="rotate-180 text-slate-300 group-hover:text-accent transition-colors" size={16} />
                  </motion.button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto w-full space-y-8 pb-32">
              {messages.map((msg) => (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-accent'}`}>
                    {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                  </div>
                  
                  <div className={`max-w-[80%] space-y-2 ${msg.role === 'user' ? 'items-end' : ''}`}>
                    <div className={`p-6 rounded-[24px] shadow-sm relative group ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white border border-slate-200 text-primary rounded-tl-none'}`}>
                      <div className={`prose prose-sm max-w-none ${msg.role === 'user' ? 'prose-invert' : 'prose-slate'}`}>
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                      
                      {msg.role === 'bot' && (
                        <div className="absolute right-4 top-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => navigator.clipboard.writeText(msg.content)}
                            className="p-2 text-slate-400 hover:text-accent hover:bg-indigo-50 rounded-lg transition-all"
                          >
                            <Copy size={14} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 rounded-lg transition-all">
                            <ThumbsUp size={14} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all">
                            <ThumbsDown size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                    <p className={`text-[10px] font-bold text-slate-400 uppercase tracking-widest ${msg.role === 'user' ? 'text-right' : ''}`}>
                      {msg.timestamp}
                    </p>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-accent flex items-center justify-center shrink-0 shadow-sm">
                    <Bot size={20} />
                  </div>
                  <div className="bg-white border border-slate-200 p-6 rounded-[24px] rounded-tl-none shadow-sm">
                    <div className="flex gap-1">
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 bg-slate-300 rounded-full" />
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-slate-300 rounded-full" />
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-slate-300 rounded-full" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </main>

        {/* Input Area */}
        <div className="p-8 bg-white border-t border-slate-200 shrink-0 shadow-[0_-10px_20px_-5px_rgba(0,0,0,0.05)]">
          <div className="max-w-4xl mx-auto space-y-4">
            <div className="relative group flex items-end gap-3">
              <button className="p-4 bg-slate-50 text-slate-400 hover:text-accent hover:bg-indigo-50 border border-slate-200 rounded-2xl transition-all">
                <Paperclip size={22} />
              </button>
              
              <div className="flex-1 relative">
                <textarea 
                  rows="1"
                  placeholder="Ask me anything about your career..."
                  className="w-full pl-6 pr-16 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all text-primary font-medium resize-none max-h-48 overflow-y-auto"
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    e.target.style.height = 'auto';
                    e.target.style.height = e.target.scrollHeight + 'px';
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                />
                <div className="absolute right-2 bottom-2">
                  <button 
                    onClick={() => handleSend()}
                    disabled={!input.trim() || isTyping}
                    className="p-3 bg-accent text-white font-bold rounded-xl hover:bg-indigo-600 disabled:bg-slate-200 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-200"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </div>
            
            <p className="text-[10px] text-center text-slate-400 font-medium">
              <Sparkles size={10} className="inline mr-1 text-accent" />
              AI may make mistakes. Verify important information.
            </p>
          </div>
        </div>
      </div>
      
      {/* Scrollbar CSS */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
        .prose a {
          color: #6366f1;
          text-decoration: none;
          font-weight: 700;
        }
        .prose a:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

export default AIChatbot;
