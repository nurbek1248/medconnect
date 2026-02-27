import React from 'react';
import { Mic, Video, Phone, X, MessageSquare, MoreHorizontal } from 'lucide-react';
import { doctors } from './data/mock';
import { useLanguage } from './LanguageContext';

export default function VideoCallPage({ onEnd }: { onEnd: () => void }) {
  const { t } = useLanguage();
  const doctor = doctors[0];

  return (
    <div className="fixed inset-0 bg-slate-900 z-50 flex flex-col">
      {/* Doctor Video (Full Screen) */}
      <div className="relative flex-1">
        <img 
          src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=1080" 
          alt="Doctor" 
          className="w-full h-full object-cover opacity-80"
        />
        
        {/* Top Overlay */}
        <div className="absolute top-12 left-6 right-6 flex justify-between items-center">
          <button onClick={onEnd} className="p-3 rounded-2xl bg-white/10 backdrop-blur-md text-white">
            <X size={20} />
          </button>
          <div className="bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-2">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            19:59 {t.timeLeft}
          </div>
        </div>

        {/* User Video (Picture in Picture) */}
        <div className="absolute bottom-32 right-6 w-32 h-44 rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300" 
            alt="User" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Doctor Info Overlay */}
        <div className="absolute bottom-32 left-6 text-white">
          <h2 className="text-xl font-bold">{doctor.name}</h2>
          <p className="text-sm opacity-80">
            {t.specialties[doctor.specialty as keyof typeof t.specialties]}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-t-[3rem] p-8 flex justify-between items-center">
        <button className="p-4 rounded-2xl bg-slate-50 text-slate-600">
          <Mic size={24} />
        </button>
        <button className="p-4 rounded-2xl bg-slate-50 text-slate-600">
          <Video size={24} />
        </button>
        <button className="p-4 rounded-2xl bg-slate-50 text-slate-600">
          <MessageSquare size={24} />
        </button>
        <button 
          onClick={onEnd}
          className="p-5 rounded-full bg-red-500 text-white shadow-xl shadow-red-200"
        >
          <Phone size={28} className="rotate-[135deg]" />
        </button>
      </div>
    </div>
  );
}
