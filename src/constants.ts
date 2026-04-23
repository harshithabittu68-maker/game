export interface Song {
  id: string;
  title: string;
  artist: string;
  color: string;
  duration: string;
  url: string; // Placeholder or dummy
}

export const DUMMY_SONGS: Song[] = [
  {
    id: '1',
    title: 'Neon Drift',
    artist: 'CyberAI',
    color: 'from-cyan-500 to-blue-500',
    duration: '3:45',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Standard demo mp3s
  },
  {
    id: '2',
    title: 'Vapor Synth',
    artist: 'RetroEcho',
    color: 'from-fuchsia-500 to-purple-500',
    duration: '4:20',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: '3',
    title: 'Digital Pulse',
    artist: 'BinaryBeat',
    color: 'from-lime-400 to-emerald-500',
    duration: '3:12',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
];

export const GAME_CONFIG = {
  GRID_SIZE: 20,
  INITIAL_SNAKE: [{ x: 10, y: 10 }],
  INITIAL_DIRECTION: { x: 0, y: -1 },
  TICK_RATE: 100, // ms
};
