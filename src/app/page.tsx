'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { ChannelGrid } from '@/components/tv/ChannelGrid';
import { VideoPlayer } from '@/components/tv/VideoPlayer';
import { Channel, CategoryKey } from '@/lib/types';
import { fetchAndParseAllM3U } from '@/lib/m3uParser';
import { CATEGORIES } from '@/lib/constants';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | 'all'>('all');
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [activeChannel, setActiveChannel] = useState<Channel | null>(null);

  useEffect(() => {
    async function loadChannels() {
      setLoading(true);
      const parsedChannels = await fetchAndParseAllM3U();
      setChannels(parsedChannels);
      setLoading(false);
    }
    loadChannels();
  }, []);

  const filteredChannels = useMemo(() => {
    return channels.filter(channel => {
      const matchCategory = selectedCategory === 'all' || channel.category === selectedCategory;
      const matchCountry = selectedCountry === 'all' || channel.country === selectedCountry;
      const matchSearch = channel.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          channel.group.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchCategory && matchCountry && matchSearch;
    });
  }, [channels, selectedCategory, selectedCountry, searchQuery]);

  return (
    <div className="flex h-screen bg-black overflow-hidden selection:bg-purple-500/30">
      <Sidebar 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory} 
      />
      
      <main className="flex-1 flex flex-col min-w-0 bg-gradient-to-br from-zinc-900 to-black relative">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>

        <Header 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCountry={selectedCountry}
          onCountryChange={setSelectedCountry}
        />
        
        {/* Mobile Category Selector */}
        <div className="md:hidden flex overflow-x-auto px-4 py-3 gap-2 border-b border-white/10 shrink-0 [&::-webkit-scrollbar]:hidden">
          <button 
            onClick={() => setSelectedCategory('all')}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === 'all' ? 'bg-purple-600 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
          >
            ✨ All
          </button>
          {Object.entries(CATEGORIES).map(([key, meta]) => (
            <button 
              key={key}
              onClick={() => setSelectedCategory(key as CategoryKey)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${selectedCategory === key ? 'bg-purple-600 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
            >
              <span>{meta.icon}</span> {meta.label}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div 
            key={`${selectedCategory}-${selectedCountry}-${searchQuery}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex-1 overflow-hidden flex flex-col"
          >
            <ChannelGrid 
              channels={filteredChannels} 
              onPlayChannel={setActiveChannel}
              isLoading={loading}
            />
          </motion.div>
        </AnimatePresence>
      </main>

      <VideoPlayer 
        channel={activeChannel} 
        onClose={() => setActiveChannel(null)} 
      />
    </div>
  );
}
