import { motion } from 'motion/react';
import Layout from './components/Layout';
import CharacterCard from './components/CharacterCard';
import { GUILDS, FAMILIES, OTHERS, RANKS, REGIONS } from './constants';
import { ChevronRight } from 'lucide-react';

export default function App() {
  return (
    <Layout>
      {/* Hero Section */}
      <section id="home" className="relative h-screen flex flex-col items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black z-0" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center"
        >
          <motion.div
            initial={{ letterSpacing: '0.1em', opacity: 0 }}
            animate={{ letterSpacing: '0.3em', opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="text-7xl sm:text-8xl md:text-9xl lg:text-[180px] font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10 select-none leading-none mb-8 break-keep whitespace-nowrap"
          >
            HUNTERS
          </motion.div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-slate-600"
        >
          <ChevronRight size={32} className="rotate-90" />
        </motion.div>
      </section>

      {/* Factions Section */}
      <section id="factions" className="py-32 px-6 max-w-7xl mx-auto space-y-32">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-black text-white italic tracking-tighter uppercase">MAJOR FACTIONS</h2>
          <p className="text-slate-500 uppercase tracking-[0.3em] font-bold text-xs">세계의 균형을 유지하거나 파괴하는 집단들</p>
        </div>

        {/* Guilds */}
        <div className="space-y-16">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-white/5" />
            <span className="text-xs font-mono text-slate-500 tracking-[0.5em] uppercase">3대 길드</span>
            <div className="h-px flex-1 bg-white/5" />
          </div>
          
          <div className="grid grid-cols-1 gap-32">
            {GUILDS.map((guild) => (
              <div key={guild.id} className="space-y-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-1 h-px" style={{ backgroundColor: guild.themeColor }} />
                      <h3 className="text-4xl font-black italic text-white uppercase">{guild.name}</h3>
                    </div>
                    <p className="text-slate-400 max-w-xl text-lg">{guild.description}</p>
                    <div className="flex flex-wrap gap-2">
                       {guild.style.split(', ').map(s => (
                         <span key={s} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-slate-400">{s}</span>
                       ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {guild.members.map((char) => (
                    <CharacterCard key={char.name} char={char} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Families & Others */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
            {([...FAMILIES, ...OTHERS]).map(faction => (
              <div key={faction.id} className="space-y-8">
                <div className="space-y-4">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-1" style={{ backgroundColor: faction.themeColor }} />
                      <h3 className="text-3xl font-black italic text-white uppercase">{faction.name}</h3>
                   </div>
                   <p className="text-slate-400 text-sm">{faction.description}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {faction.members.map((char) => (
                    <CharacterCard key={char.name} char={char} />
                  ))}
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Ranks & World Section */}
      <div className="bg-white/[0.02] border-y border-white/5">
        <section id="ranks" className="py-32 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-black text-white italic uppercase">RANK SYSTEM</h2>
              <p className="text-slate-500 text-sm">헌터의 강함을 결정짓는 절대적인 척도</p>
            </div>
            
            <div className="space-y-4">
              {RANKS.map((rank) => (
                <div key={rank.lv} className="glass p-4 rounded-xl flex items-center gap-6 group hover:translate-x-2 transition-transform">
                  <span className={`text-2xl font-black w-20 ${rank.color}`}>{rank.lv}</span>
                  <p className="text-slate-400 text-sm flex-1">{rank.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="world" className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-black text-white italic uppercase">REGIONS</h2>
              <p className="text-slate-500 text-sm">2070년 대한민국 지역 현황 및 지도</p>
            </div>

            <div className="relative w-full aspect-square bg-black/40 rounded-2xl border border-white/5 p-6 overflow-hidden flex items-center justify-center">
              {/* Simple stylized network map of Korea */}
              <svg viewBox="0 0 100 100" className="w-full h-full max-w-[500px] opacity-40 absolute inset-0 m-auto pointer-events-none">
                <path d="M40 25 L32 27 L48 32 L42 45 L45 52 L35 70 L25 95" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" fill="none" className="stroke-dasharray-4" strokeDasharray="2 2" />
                <path d="M45 52 L75 65 L72 75 L35 70" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" fill="none" strokeDasharray="2 2" />
                <path d="M40 25 L45 52 L72 75" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" fill="none" strokeDasharray="2 2" />
              </svg>

              <div className="absolute inset-0 max-w-[500px] max-h-[500px] m-auto">
                {REGIONS.map((region) => (
                  <div 
                    key={region.id} 
                    className="absolute group z-10"
                    style={{ left: `${region.coordinates.x}%`, top: `${region.coordinates.y}%` }}
                  >
                    <div className="relative -ml-2 -mt-2 w-4 h-4 rounded-full bg-red-500/20 flex items-center justify-center cursor-crosshair">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_10px_red]" />
                    </div>
                    <span className="absolute top-4 left-1/2 -translate-x-1/2 text-[9px] font-bold text-slate-500 whitespace-nowrap tracking-widest">{region.name}</span>
                    
                    <div className="absolute top-1/2 left-6 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none">
                      <div className="glass p-3 rounded-lg text-xs w-48 shadow-2xl relative">
                        <div className="absolute top-1/2 -left-2 -translate-y-1/2 border-[4px] border-transparent border-r-white/10" />
                        <p className="text-white font-bold mb-1">{region.name}</p>
                        <p className="text-slate-400 text-[10px] leading-relaxed">{region.status}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* Footer */}
      <footer className="py-20 border-t border-white/5 text-center text-slate-700 text-[10px] tracking-[0.8em] uppercase font-bold">
        © 2070 KOREA HUNTER ASSOCIATION | DARK FANTASY RP
      </footer>
    </Layout>
  );
}
