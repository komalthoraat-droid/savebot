import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import {
  Search, Sparkles, Ghost, ExternalLink,
  Clock, Moon, Sun, Monitor, Share2,
  Twitter, Youtube, Instagram, Linkedin, Globe,
  Zap, Bookmark, FileText, ChevronRight, Shuffle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

function App() {
  const [saves, setSaves] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const categories = ['All', 'Fitness', 'Coding', 'Food', 'Travel', 'Design', 'Other'];

  const stats = useMemo(() => {
    const counts = {
      total: saves.length,
      instagram: saves.filter(s => s.platform?.toLowerCase() === 'instagram' || s.content_type?.toLowerCase() === 'instagram').length,
      twitter: saves.filter(s => s.platform?.toLowerCase() === 'twitter' || s.content_type?.toLowerCase() === 'twitter').length,
      blogs: saves.filter(s => s.platform?.toLowerCase() === 'blog' || s.content_type?.toLowerCase() === 'blog').length
    };
    return counts;
  }, [saves]);

  const fetchSaves = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/api/saves`, {
        params: { category, search }
      });
      setSaves(response.data);
    } catch (error) {
      console.error('Error fetching saves:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSaves();
  }, [category, search]);

  const getRandomInspiration = () => {
    axios.get(`${API_URL}/api/saves/random`).then(res => {
      if (res.data) setSaves([res.data]);
    });
  };

  const getPlatformIcon = (platform, colorClass) => {
    const p = platform?.toLowerCase() || '';
    if (p.includes('twitter')) return <Twitter className={`w-5 h-5 ${colorClass}`} />;
    if (p.includes('youtube')) return <Youtube className={`w-5 h-5 ${colorClass}`} />;
    if (p.includes('instagram')) return <Instagram className={`w-5 h-5 ${colorClass}`} />;
    if (p.includes('linkedin')) return <Linkedin className={`w-5 h-5 ${colorClass}`} />;
    return <FileText className={`w-5 h-5 ${colorClass}`} />;
  };

  const getCategoryColor = (cat) => {
    const c = cat?.toLowerCase() || '';
    if (c === 'fitness') return 'bg-[#FF4081] text-white';
    if (c === 'coding') return 'bg-[#6366F1] text-white';
    if (c === 'food') return 'bg-[#F97316] text-white';
    if (c === 'travel') return 'bg-[#06B6D4] text-white';
    if (c === 'design') return 'bg-[#8B5CF6] text-white';
    return 'bg-slate-500 text-white';
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-[#0F172A] text-slate-200' : 'bg-[#FAFAFA] text-slate-900'
      }`}>
      {/* Top Navigation / Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-3 rounded-full transition-all shadow-lg backdrop-blur-md ${darkMode ? 'bg-slate-800 text-yellow-400 border border-slate-700' : 'bg-white text-slate-800 border border-slate-200'
            }`}
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">

        {/* Hero Section */}
        <section className="flex flex-col items-center text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold border ${darkMode ? 'bg-slate-800/50 border-slate-700 text-slate-400' : 'bg-white border-slate-200 text-slate-500'
              }`}
          >
            <Zap className="w-3 h-3 text-rose-500 fill-rose-500" />
            AI-powered content organizer
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-7xl font-black tracking-tight"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-400">Social Saver</span>
            <br />
            <span className={darkMode ? 'text-white' : 'text-[#111827]'}>Bot</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={`text-xl max-w-2xl leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}
          >
            Turn your Instagram saves, tweets & bookmarks into <br />
            <span className="font-bold text-slate-900 dark:text-white">searchable, AI-categorized</span> knowledge.
          </motion.p>
        </section>

        {/* Stats Row */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Saved', value: stats.total, icon: <Bookmark className="w-5 h-5 text-indigo-500" />, bg: 'bg-indigo-50 dark:bg-indigo-500/10' },
            { label: 'Instagram', value: stats.instagram, icon: <Instagram className="w-5 h-5 text-rose-500" />, bg: 'bg-rose-50 dark:bg-rose-500/10' },
            { label: 'Twitter', value: stats.twitter, icon: <Twitter className="w-5 h-5 text-sky-500" />, bg: 'bg-sky-50 dark:bg-sky-500/10' },
            { label: 'Blogs', value: stats.blogs, icon: <FileText className="w-5 h-5 text-emerald-500" />, bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className={`flex items-center gap-4 p-5 rounded-2xl border transition-all ${darkMode ? 'bg-slate-800/40 border-slate-700' : 'bg-white border-slate-100 shadow-sm'
                }`}
            >
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-2xl font-black">{stat.value}</p>
                <p className={`text-xs font-semibold ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </section>

        {/* Search & Actions */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow group">
              <input
                type="text"
                placeholder="Search by keyword or category..."
                className={`w-full h-14 pl-6 pr-6 rounded-2xl border transition-all text-base outline-none ${darkMode
                  ? 'bg-slate-800/50 border-slate-700 focus:border-indigo-500 placeholder:text-slate-600'
                  : 'bg-white border-slate-100 focus:border-indigo-500 shadow-sm placeholder:text-slate-400'
                  }`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={getRandomInspiration}
              className={`h-14 px-8 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 whitespace-nowrap ${darkMode ? 'bg-slate-800 border border-slate-700 text-white' : 'bg-white border border-slate-100 text-slate-800 shadow-sm hover:bg-slate-50'
                }`}
            >
              <Shuffle className="w-4 h-4" />
              Random Inspiration
            </motion.button>
          </div>

          {/* Filtering */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${category === cat
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : darkMode
                    ? 'bg-slate-800 text-slate-500 hover:text-slate-300'
                    : 'bg-slate-200/50 text-slate-600 hover:bg-slate-200'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Content Cards */}
        <section>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className={`h-64 rounded-3xl animate-pulse ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatePresence mode="popLayout">
                {saves.map((item, idx) => (
                  <motion.div
                    key={item._id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className={`group flex flex-col p-8 rounded-3xl border transition-all duration-300 ${darkMode
                      ? 'bg-slate-800/40 border-slate-700 hover:bg-slate-800/60'
                      : 'bg-white border-slate-100 shadow-lg shadow-slate-200/50 hover:shadow-xl'
                      }`}
                  >
                    {/* Card Header */}
                    <div className="flex justify-between items-center mb-6">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl ${item.platform?.toLowerCase() === 'instagram' ? 'bg-rose-50 text-rose-500' :
                          item.platform?.toLowerCase() === 'twitter' ? 'bg-sky-50 text-sky-500' :
                            'bg-emerald-50 text-emerald-500'
                          }`}>
                          {getPlatformIcon(item.platform || item.content_type, '')}
                        </div>
                        <span className={`font-bold text-lg ${item.platform?.toLowerCase() === 'instagram' ? 'text-rose-500' :
                          item.platform?.toLowerCase() === 'twitter' ? 'text-sky-500' :
                            'text-emerald-500'
                          }`}>
                          {item.platform || 'Link'}
                        </span>
                      </div>
                      <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getCategoryColor(item.category)}`}>
                        {item.category || 'Other'}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="space-y-4 flex-grow">
                      <h3 className={`text-xl font-black leading-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {item.title || 'Untitled Insight'}
                      </h3>

                      <p className={`text-base font-medium leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        {item.summary}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {item.keywords.map((kw, i) => (
                          <span key={i} className={`text-sm px-4 py-1.5 rounded-full font-medium ${darkMode ? 'bg-slate-700/50 text-slate-400' : 'bg-slate-100 text-slate-500'
                            }`}>
                            {kw.replace('#', '')}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="flex justify-between items-center pt-8 mt-auto">
                      <span className={`text-sm font-semibold ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                        {new Date(item.created_at || Date.now()).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                      <a
                        href={item.original_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-indigo-600 font-bold hover:underline"
                      >
                        Open
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </section>

        {/* Empty State */}
        {saves.length === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center space-y-4"
          >
            <div className="p-6 rounded-full bg-slate-100 dark:bg-slate-800">
              <Ghost className="w-12 h-12 text-slate-300" />
            </div>
            <h3 className="text-2xl font-bold">Your vault is empty</h3>
            <p className="text-slate-500 max-w-xs">Send a link on WhatsApp to start saving your inspiration.</p>
          </motion.div>
        )}

      </main>

      <footer className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
        <div className="flex items-center gap-2 opacity-30">
          <Zap className="w-4 h-4" />
          <span className="text-sm font-bold uppercase tracking-widest">Social Saver Bot</span>
        </div>
        <div className="flex gap-8 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <a href="#" className="hover:text-indigo-500 transition-colors">Documentation</a>
          <a href="#" className="hover:text-indigo-500 transition-colors">Privacy</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
