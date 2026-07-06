'use client';

import React from 'react';
import { COUNTRIES } from '@/lib/constants';
import { Search, Globe2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCountry: string;
  onCountryChange: (c: string) => void;
}

export function Header({ searchQuery, onSearchChange, selectedCountry, onCountryChange }: HeaderProps) {
  const sortedCountries = Object.entries(COUNTRIES).sort((a, b) => a[1].name.localeCompare(b[1].name));

  return (
    <header className="h-20 border-b border-white/10 bg-black/40 backdrop-blur-xl flex items-center px-6 gap-6 shrink-0 sticky top-0 z-40">
      <div className="flex-1 max-w-xl relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-white/40 group-focus-within:text-white/80 transition-colors">
          <Search className="h-5 w-5" />
        </div>
        <input
          type="text"
          placeholder="Search channels..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:bg-white/10 transition-all shadow-inner shadow-black/50"
        />
      </div>

      <div className="ml-auto hidden md:block">
        <Select value={selectedCountry} onValueChange={(v) => v && onCountryChange(v)}>
          <SelectTrigger className="w-[200px] bg-white/5 border-white/10 text-white rounded-xl focus:ring-purple-500/50 h-12">
            <Globe2 className="w-4 h-4 mr-2 text-white/60" />
            <SelectValue placeholder="All Countries" />
          </SelectTrigger>
          <SelectContent className="bg-zinc-900 border-white/10 text-white max-h-[400px]">
            <SelectItem value="all">
              <span className="flex items-center gap-2">
                🌍 All Countries
              </span>
            </SelectItem>
            {sortedCountries.map(([code, meta]) => (
              <SelectItem key={code} value={code}>
                <span className="flex items-center gap-2">
                  <span className="text-lg">{meta.flag}</span>
                  {meta.name}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </header>
  );
}
