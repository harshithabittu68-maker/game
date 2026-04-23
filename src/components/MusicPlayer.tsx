import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Song, DUMMY_SONGS } from '../constants';

export default function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentSong = DUMMY_SONGS[currentSongIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSongIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const nextSong = () => { setCurrentSongIndex((p) => (p + 1) % DUMMY_SONGS.length); setProgress(0); };
  const prevSong = () => { setCurrentSongIndex((p) => (p - 1 + DUMMY_SONGS.length) % DUMMY_SONGS.length); setProgress(0); };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-black border-t-2 border-cyan/50 z-50 flex flex-col md:flex-row items-center gap-6 md:gap-12 skew-x-[-1deg]">
      <div className="absolute inset-0 static-noise opacity-10 pointer-events-none" />
      
      <audio ref={audioRef} src={currentSong.url} onTimeUpdate={handleTimeUpdate} onEnded={nextSong} />

      {/* TRACK_INFO */}
      <div className="flex items-center gap-4 w-full md:w-80 group">
        <div className="relative w-12 h-12 bg-magenta overflow-hidden border border-cyan/50">
           <AnimatePresence mode="wait">
            <motion.div
              key={currentSong.id}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 50, opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center text-black"
            >
              <Music size={24} />
            </motion.div>
           </AnimatePresence>
           <div className="absolute inset-0 static-noise opacity-40 animate-pulse" />
        </div>
        
        <div className="flex-1 overflow-hidden">
          <p className="text-[10px] font-pixel text-magenta uppercase mb-1 flex items-center gap-1">
            <Radio size={10} className="animate-pulse" /> BROADCASTING
          </p>
          <h3 className="text-white font-pixel text-xs truncate glitch-text mb-0.5">{currentSong.title}</h3>
          <p className="text-cyan/60 text-[10px] font-pixel truncate">UPLOADER: {currentSong.artist}</p>
        </div>
      </div>

      {/* FREQUENCY_CONTROLS */}
      <div className="flex-1 flex flex-col items-center gap-3 w-full">
        <div className="flex items-center gap-10">
          <button onClick={prevSong} className="text-magenta hover:text-white transition-colors cursor-pointer active:translate-y-0.5">
            <SkipBack size={20} />
          </button>
          <button 
            onClick={togglePlay} 
            className="w-14 h-14 bg-cyan text-black hover:bg-magenta hover:text-white transition-all flex items-center justify-center clip-path-polygon-[10%_0,100%_0,90%_100%,0_100%]"
          >
            {isPlaying ? <Pause size={28} /> : <Play size={28} fill="currentColor" />}
          </button>
          <button onClick={nextSong} className="text-magenta hover:text-white transition-colors cursor-pointer active:translate-y-0.5">
            <SkipForward size={20} />
          </button>
        </div>
        
        <div className="w-full max-w-xl h-2 bg-zinc-900 border border-magenta/30 relative">
          <motion.div 
            className="absolute inset-y-0 left-0 bg-cyan shadow-[0_0_10px_#00ffff]"
            style={{ width: `${progress}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-between px-1 pointer-events-none">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="h-full w-px bg-white/10" />
            ))}
          </div>
        </div>
      </div>

      {/* SYSTEM_STATS */}
      <div className="hidden lg:flex flex-col items-end gap-1 text-[8px] font-pixel text-magenta/50 w-64">
        <span>SIGNAL_STRENGTH: 98%</span>
        <span>BITRATE: 320KBPS</span>
        <div className="flex items-center gap-2 mt-1">
          <Volume2 size={12} className="text-cyan" />
          <div className="w-16 h-1 bg-zinc-900 overflow-hidden">
            <div className="h-full w-2/3 bg-magenta/40" />
          </div>
        </div>
      </div>
    </div>
  );
}

