'use client';

import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { Channel } from '@/lib/types';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Loader2, AlertCircle } from 'lucide-react';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';

interface VideoPlayerProps {
  channel: Channel | null;
  onClose: () => void;
}

export function VideoPlayer({ channel, onClose }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let hls: Hls | null = null;
    
    setLoading(true);
    setError(null);

    const initPlayer = () => {
      if (!channel || !videoRef.current) return;

      const video = videoRef.current;
      const src = channel.url;

      if (Hls.isSupported()) {
        hls = new Hls({
          maxLoadingDelay: 4,
          minAutoBitrate: 0,
          lowLatencyMode: true,
        });

        hls.loadSource(src);
        hls.attachMedia(video);

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          setLoading(false);
          video.play().catch(e => console.error("Playback failed", e));
        });

        hls.on(Hls.Events.ERROR, (event, data) => {
          if (data.fatal) {
            setLoading(false);
            switch (data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                setError("Network error encountered. The stream might be offline or blocked by CORS.");
                hls?.startLoad();
                break;
              case Hls.ErrorTypes.MEDIA_ERROR:
                setError("Media error encountered. Trying to recover...");
                hls?.recoverMediaError();
                break;
              default:
                setError("A fatal error occurred while trying to play the stream.");
                hls?.destroy();
                break;
            }
          } else {
            // Non-fatal errors can also indicate issues if we are still loading
            if (loading) {
              // We could log it or optionally set an error if it fails to start at all.
              console.warn("Non-fatal HLS error:", data);
            }
          }
        });
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        // Native HLS support (Safari)
        video.src = src;
        video.addEventListener('loadedmetadata', () => {
          setLoading(false);
          video.play().catch(e => console.error("Playback failed", e));
        });
        video.addEventListener('error', () => {
          setError("Failed to load stream. It might be offline or blocked.");
        });
      }
    };

    initPlayer();

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [channel]);

  if (!channel) return null;

  return (
    <Dialog open={!!channel} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl w-[95vw] p-0 overflow-hidden bg-black border-white/10 rounded-2xl shadow-2xl">
        <VisuallyHidden.Root>
          <DialogTitle>Playing {channel.name}</DialogTitle>
          <DialogDescription>Live TV stream for {channel.name}</DialogDescription>
        </VisuallyHidden.Root>
        
        <div className="relative aspect-video w-full bg-black flex items-center justify-center">
          {loading && !error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/80 backdrop-blur-sm z-10">
              <Loader2 className="w-12 h-12 text-purple-500 animate-spin mb-4" />
              <p className="text-white font-medium animate-pulse">Connecting to {channel.name}...</p>
            </div>
          )}

          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900 z-10 p-6 text-center">
              <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Playback Error</h3>
              <p className="text-white/70 mb-6 max-w-md">{error}</p>
              <p className="text-white/40 text-sm">Stream URL: <span className="truncate block mt-1 select-all">{channel.url}</span></p>
            </div>
          )}

          <video
            ref={videoRef}
            className="w-full h-full"
            controls
            autoPlay
            playsInline
          />
        </div>
        
        <div className="p-4 bg-zinc-950 border-t border-white/10 flex items-center gap-4">
          {channel.logo ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={channel.logo} alt={channel.name} className="h-10 w-auto object-contain" />
          ) : (
             <div className="h-10 w-10 rounded bg-white/10 flex items-center justify-center text-white/50 font-bold">
               {channel.name.substring(0, 2).toUpperCase()}
             </div>
          )}
          <div>
            <h2 className="text-lg font-bold text-white">{channel.name}</h2>
            <p className="text-sm text-white/50">{channel.category.toUpperCase()} • {channel.country || 'Global'}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
