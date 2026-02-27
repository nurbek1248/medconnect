import React from 'react';
import { Search, Filter, MapPin, Star, Heart } from 'lucide-react';
import { doctors } from './data/mock';
import { useLanguage } from './LanguageContext';

export default function DoctorListPage({ onDoctorSelect }: { onDoctorSelect: (id: string) => void }) {
  const { t } = useLanguage();

  return (
    <div className="pb-24">
      <header className="px-6 pt-12 pb-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">{t.findDoctor}</h1>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder={t.searchDoctor}
              className="w-full pl-12 pr-4 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm outline-none"
            />
          </div>
          <button className="p-3 bg-indigo-500 text-white rounded-2xl shadow-lg shadow-indigo-100">
            <Filter size={20} />
          </button>
        </div>
      </header>

      <div className="px-6 space-y-4">
        {doctors.map((doctor) => (
          <div 
            key={doctor.id}
            onClick={() => onDoctorSelect(doctor.id)}
            className="bg-white rounded-3xl p-4 shadow-sm border border-slate-50 cursor-pointer hover:shadow-md transition-all"
          >
            <div className="flex gap-4 mb-4">
              <div className="relative">
                <img src={doctor.image} alt={doctor.name} className="w-20 h-20 rounded-2xl object-cover" />
                {doctor.isOnline && (
                  <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-800">{doctor.name}</h3>
                    <p className="text-xs text-slate-500">
                      {t.specialties[doctor.specialty as keyof typeof t.specialties]}
                    </p>
                  </div>
                  <button className="text-slate-300 hover:text-red-500 transition-colors">
                    <Heart size={18} />
                  </button>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold text-slate-700">{doctor.rating}</span>
                  <span className="text-[10px] text-slate-400">({doctor.reviews})</span>
                  <span className="mx-2 text-slate-200">|</span>
                  <span className="text-[10px] text-slate-500 font-medium">16.8km</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin size={14} />
                <span className="text-[10px] font-medium truncate max-w-[150px]">{doctor.location}</span>
              </div>
              <button className="text-indigo-500 text-[10px] font-bold flex items-center gap-1">
                {t.viewAll}
                <span className="text-lg">›</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
