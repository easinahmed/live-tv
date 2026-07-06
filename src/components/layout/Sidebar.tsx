'use client';

import React from 'react';
import { CATEGORIES } from '@/lib/constants';
import { CategoryKey } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Tv } from 'lucide-react';
import { motion } from 'framer-motion';

interface SidebarProps {
  selectedCategory: CategoryKey | 'all';
  onSelectCategory: (cat: CategoryKey | 'all') => void;
}

export function Sidebar({ selectedCategory, onSelectCategory }: SidebarProps) {
  return (
    <div className="w-64 h-screen border-r border-white/10 bg-black/40 backdrop-blur-xl  flex-col hidden md:flex shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
          <Tv className="text-white w-5 h-5" />
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-white to-white/60">
          Live TV
        </h1>
      </div>
      
      <ScrollArea className="flex-1 px-4 py-2">
        <div className="space-y-1">
          <CategoryItem 
            active={selectedCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            icon="✨"
            label="All Channels"
            color="#ffffff"
          />
          <div className="h-px w-full bg-white/5 my-4" />
          {Object.entries(CATEGORIES).map(([key, meta]) => (
            <CategoryItem
              key={key}
              active={selectedCategory === key}
              onClick={() => onSelectCategory(key as CategoryKey)}
              icon={meta.icon}
              label={meta.label}
              color={meta.color}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

function CategoryItem({ active, onClick, icon, label, color }: { active: boolean, onClick: () => void, icon: string, label: string, color: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 relative group",
        active ? "bg-white/10 text-white" : "text-white/60 hover:text-white hover:bg-white/5"
      )}
    >
      {active && (
        <motion.span 
          layoutId="activeCategory"
          className="absolute inset-0 bg-white/10 rounded-xl border border-white/10 block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
      <span className="text-xl relative z-10" style={{ textShadow: active ? `0 0 10px ${color}80` : 'none' }}>{icon}</span>
      <span className="font-medium text-sm relative z-10">{label}</span>
    </button>
  );
}
