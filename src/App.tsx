/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, Disc, Activity, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

function Header() {
  return (
    <header className="border-b border-magenta/30 p-4 flex justify-between items-center bg-black/80 backdrop-blur relative overflow-hidden">
      <div className="absolute inset-0 static-noise pointer-events-none opacity-10" />
      <div className="flex items-center gap-4 relative z-10">
        <Disc className="text-magenta animate-spin-slow" size={32} />
        <div>
          <h1 className="font-pixel text-xl glitch-text tracking-tighter text-cyan">SYSTEM_CORE::B34TS</h1>
          <p className="text-[10px] text-magenta font-pixel opacity-70">S_ID: 86576-94930</p>
        </div>
      </div>
      
      <div className="flex items-center gap-6 relative z-10 text-[10px] font-pixel">
        <div className="flex items-center gap-2 text-cyan">
          <Activity size={14} className="animate-pulse" />
          <span>LINK:STABLE</span>
        </div>
        <div className="flex items-center gap-2 text-magenta">
          <AlertCircle size={14} />
          <span className="glitch-text">ERR:VOID_DETECTED</span>
        </div>
      </div>
    </header>
  );
}

function Sidebar() {
  return (
    <aside className="w-64 border-r border-magenta/20 hidden lg:flex flex-col p-6 gap-8 relative overflow-hidden">
      <div className="absolute inset-0 static-noise opacity-5 pointer-events-none" />
      
      <div className="space-y-4 relative z-10">
        <h3 className="text-xs font-pixel text-magenta uppercase border-b border-magenta/40 pb-2">Modules</h3>
        <nav className="flex flex-col gap-2">
          {['TERMINAL', 'SYNAPP', 'VOID_RUN', 'LOGS'].map((item) => (
            <button key={item} className="text-left py-2 px-3 hover:bg-magenta/10 hover:text-white transition-all text-sm font-pixel flex items-center gap-3 group">
              <span className="w-1 h-1 bg-cyan opacity-0 group-hover:opacity-100" />
              {item}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto space-y-2 relative z-10">
        <div className="group border border-cyan/20 p-3 bg-cyan/5 hover:bg-cyan/10 transition-colors">
          <p className="text-[8px] font-pixel text-cyan mb-2 tracking-widest">ENCRYPTION:AES-256</p>
          <div className="h-1 w-full bg-zinc-900 overflow-hidden">
            <motion.div 
              animate={{ x: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="h-full w-1/3 bg-cyan" 
            />
          </div>
        </div>
        <p className="text-[8px] font-pixel text-magenta/60 text-center uppercase tracking-tighter">
          Copyright (c) 1994 Nebula-OS
        </p>
      </div>
    </aside>
  );
}

export default function App() {
  return (
    <div className="h-screen w-screen bg-black flex flex-col screen-tear font-mono cursor-crosshair">
      <div className="absolute inset-0 static-noise opacity-5 pointer-events-none z-50" />
      
      <Header />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 relative overflow-auto p-4 md:p-8 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.05)_0%,transparent_100%)]">
           <div className="max-w-4xl w-full flex flex-col items-center">
             <div className="w-full mb-8 flex justify-between items-end border-l-2 border-cyan pl-4">
               <div>
                 <h2 className="text-2xl font-pixel text-white mb-1 glitch-text underline decoration-magenta decoration-2 underline-offset-4">ARENA_01</h2>
                 <p className="text-xs text-cyan flex items-center gap-2">
                   <Terminal size={14} />
                   USER_ID@nebula:~/games/snake$ ./run_snake.sh
                 </p>
               </div>
               <div className="text-right">
                 <p className="text-[10px] font-pixel text-magenta opacity-50">LATENCY: 14ms</p>
               </div>
             </div>
             
             <SnakeGame />
           </div>
        </main>
      </div>

      <MusicPlayer />

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
}


