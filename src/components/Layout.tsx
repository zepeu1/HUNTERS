import { motion, AnimatePresence } from 'motion/react';
import { Shield, Users, Sword, Map, Settings, Copy, Check, Volume2, VolumeX } from 'lucide-react';
import { useState, useRef } from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState('home');
  const [bgmPlaying, setBgmPlaying] = useState(false);
  const [entered, setEntered] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const startExperience = () => {
    setEntered(true);
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      audioRef.current.play().then(() => {
        setBgmPlaying(true);
      }).catch(e => console.error("Audio playback failed", e));
    }
  };

  const toggleBgm = () => {
    if (audioRef.current) {
      if (bgmPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().then(() => {
          setBgmPlaying(true);
        }).catch(e => console.error("Audio playback failed", e));
      }
      setBgmPlaying(!bgmPlaying);
    }
  };

  const navItems = [
    { id: 'home', icon: Shield, label: '개요' },
    { id: 'factions', icon: Users, label: '세력' },
    { id: 'ranks', icon: Sword, label: '등급' },
    { id: 'world', icon: Map, label: '세계관' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-red-500/30">
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-900/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/10 blur-[150px] rounded-full -translate-x-1/3 translate-y-1/3" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </div>

      <nav className="fixed left-0 top-0 h-screen w-20 border-r border-white/5 bg-black/40 backdrop-blur-xl z-50 flex flex-col items-center py-8">
        <div className="mb-12">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center font-bold text-white text-xl shadow-[0_0_20px_rgba(220,38,38,0.3)] shadow-red-500/50"
          >
            H
          </motion.div>
        </div>

        <div className="flex-1 flex flex-col gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`p-3 rounded-xl transition-all duration-300 group relative ${
                activeTab === item.id ? 'bg-white/5 text-white' : 'text-slate-500 hover:text-slate-200'
              }`}
            >
              <item.icon size={24} />
              <span className="absolute left-20 bg-black/90 px-3 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity border border-white/10 pointer-events-none whitespace-nowrap">
                {item.label}
              </span>
              {activeTab === item.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 border border-white/10 rounded-xl"
                />
              )}
            </button>
          ))}
        </div>
      </nav>

      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={toggleBgm}
          className="w-12 h-12 glass rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          title="BGM Toggle"
        >
          {bgmPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
        {/* 다크 판타지 BGM */}
        <audio ref={audioRef} loop src="https://cdn.pixabay.com/download/audio/2022/10/25/audio_2ea1bdde46.mp3?filename=dark-ambient-124379.mp3" />
      </div>

      <main className="pl-20 relative z-10">
        {children}
      </main>

      <AnimatePresence>
        {!entered && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.5, ease: 'circInOut' } }}
            className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center"
          >
            <div className="absolute inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
            <motion.h1 
              initial={{ opacity: 0, scale: 0.9, letterSpacing: '0em' }}
              animate={{ opacity: 1, scale: 1, letterSpacing: '0.2em' }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="relative z-10 text-5xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 mb-16"
            >
              HUNTERS
            </motion.h1>
            
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              onClick={startExperience}
              className="relative z-10 px-12 py-4 bg-transparent border border-red-900/50 text-red-500 font-bold uppercase tracking-[0.2em] hover:bg-red-900/30 hover:border-red-500 transition-all duration-500 group overflow-hidden rounded-sm"
            >
              <div className="absolute inset-0 bg-red-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              <span className="relative z-10 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]">SYSTEM START</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
