import { motion } from 'motion/react';
import { Character } from '../constants';
import { User, Activity, ShieldCheck, Target } from 'lucide-react';

export default function CharacterCard({ char }: { char: Character }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="glass group rounded-2xl overflow-hidden hover:border-red-500/30 transition-all duration-500"
    >
      <div className="aspect-[4/5] relative bg-slate-900 flex items-center justify-center overflow-hidden">
        <img
          src={`https://igx.kr/n/30/${char.code}/1`}
          referrerPolicy="no-referrer"
          alt={char.name}
          className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <div className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-bold tracking-widest uppercase text-red-500 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
            Rank {char.rank}
          </div>
          <div className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-bold tracking-widest uppercase text-sky-400">
            {char.mbti}
          </div>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-xl font-bold text-white">{char.name}</h3>
            <span className="text-xs text-slate-500">{char.gender} / {char.age}세</span>
          </div>
          <p className="text-xs text-red-400 font-medium">{char.role}</p>
        </div>

        <div className="space-y-3">
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500 shrink-0">
              <Activity size={16} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">이능: {char.ability}</p>
              <p className="text-xs text-slate-300 leading-relaxed line-clamp-1">{char.abilityDesc}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-500 shrink-0">
              <Target size={16} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">특징</p>
              <p className="text-xs text-slate-300 leading-relaxed line-clamp-1">{char.description}</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-white/5">
          <div className="flex flex-wrap gap-1.5">
            {char.personality.map((tag) => (
              <span key={tag} className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-slate-400">#{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
