'use client';

import React, { useState } from 'react';
import { Channel } from '@/lib/types';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChannelCardProps {
  channel: Channel;
  onClick: (channel: Channel) => void;
}

export function ChannelCard({ channel, onClick }: ChannelCardProps) {
  const [imgError, setImgError] = useState(false);

  const initials = channel.name.substring(0, 2).toUpperCase();

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden cursor-pointer backdrop-blur-sm transition-all hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20 aspect-video flex flex-col justify-center items-center p-4"
      onClick={() => onClick(channel)}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
      
      <div className="relative z-0 w-24 h-24 mb-4 flex items-center justify-center">
        {!imgError && channel.logo ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img 
            src={channel.logo} 
            alt={channel.name} 
            className="max-w-full max-h-full object-contain drop-shadow-lg"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500/30 to-purple-600/30 border border-white/10 flex items-center justify-center">
            <span className="text-2xl font-bold text-white/50">{initials}</span>
          </div>
        )}
      </div>

      <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-100 scale-50">
        <div className="w-14 h-14 rounded-full bg-purple-600 flex items-center justify-center shadow-lg shadow-purple-600/50 pl-1">
          <Play className="w-6 h-6 text-white" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform z-20">
        <h3 className="text-white font-medium text-center truncate px-2 drop-shadow-md">{channel.name}</h3>
      </div>
    </motion.div>
  );
}
