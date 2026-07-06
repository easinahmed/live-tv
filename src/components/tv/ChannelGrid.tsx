'use client';

import React from 'react';
import { Channel } from '@/lib/types';
import { ChannelCard } from './ChannelCard';


interface ChannelGridProps {
  channels: Channel[];
  onPlayChannel: (channel: Channel) => void;
  isLoading?: boolean;
}

export function ChannelGrid({ channels, onPlayChannel, isLoading }: ChannelGridProps) {
  if (isLoading) {
    return (
      <div className="flex-1 p-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="aspect-video bg-white/5 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (channels.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 mb-6 rounded-full bg-white/5 flex items-center justify-center">
          <span className="text-4xl">📺</span>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">No channels found</h2>
        <p className="text-white/50 max-w-md">
          Try adjusting your search or filters to find what you&apos;re looking for.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="p-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {channels.map((channel) => (
            <ChannelCard key={channel.id + channel.url} channel={channel} onClick={onPlayChannel} />
          ))}
        </div>
      </div>
    </div>
  );
}
