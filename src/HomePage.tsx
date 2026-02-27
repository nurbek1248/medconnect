import React, { useState } from 'react';
import { Home, Calendar, Users, MessageSquare, User, Search, MapPin, ChevronRight, Bell, Heart, Activity, Wind, Eye, Brain, Thermometer, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { specialties, doctors } from './data/mock';
import { cn } from './lib/utils';
import { useLanguage } from './LanguageContext';
import { Language } from './translations';

const iconMap: Record<string, any> = {
  Heart,
  Activity,
  Wind,
  Stomach: Thermometer,
  Eye,
  Brain
};

export default function HomePage({ onDoctorSelect }: { onDoctorSelect: (id: string) => void }) {
  const { t, language, setLanguage } = useLanguage();
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isDateModalOpen, setIsDateModalOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('tashkent');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const cities = ['tashkent', 'samarkand', 'bukhara', 'fergana', 'andijan', 'namangan'];
  
  // Generate next 7 days
  const getNextDays = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const nextDays = getNextDays();

  return (
    <div className="pb-24">
      {/* Header */}
      <header className="px-6 pt-12 pb-6 flex justify-between items-center">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-slate-500">
            <MapPin size={16} className="text-indigo-500" />
            <span className="text-sm font-medium">{t.cities[selectedCity]}, O'zbekiston</span>
            <ChevronRight size={14} />
          </div>
          {/* Language Switcher */}
          <div className="flex gap-2 bg-white p-1 rounded-xl shadow-sm w-fit">
            {(['uz', 'ru', 'en'] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={cn(
                  "px-2 py-1 text-[10px] font-bold rounded-lg transition-all",
                  language === lang ? "bg-indigo-500 text-white" : "text-slate-400 hover:bg-slate-50"
                )}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <button className="relative p-2 rounded-full bg-white shadow-sm">
          <Bell size={20} className="text-slate-700" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </header>

      {/* Search Section */}
      <section className="px-6 mb-8">
        <div className="bg-white rounded-3xl p-6 shadow-sm space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder={t.searchPlaceholder}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-2 px-4 py-3 bg-slate-50 rounded-2xl text-[10px] font-bold text-slate-600 text-left overflow-hidden"
            >
              <MapPin size={18} className="text-indigo-500 shrink-0" />
              <span className="truncate">{selectedCity ? t.cities[selectedCity] : t.location}</span>
            </button>
            <button 
              onClick={() => setIsDateModalOpen(true)}
              className="flex items-center gap-2 px-4 py-3 bg-slate-50 rounded-2xl text-[10px] font-bold text-slate-600 text-left overflow-hidden"
            >
              <Calendar size={18} className="text-indigo-500 shrink-0" />
              <span className="truncate">{selectedDate ? selectedDate : t.date}</span>
            </button>
          </div>
          
          <button className="w-full py-4 bg-indigo-500 text-white rounded-2xl font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-600 transition-colors">
            {t.findResults}
          </button>
        </div>
      </section>

      {/* Modals */}
      <AnimatePresence>
        {isLocationModalOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm">
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-white w-full max-w-md rounded-t-[3rem] p-8 pb-12"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-slate-800">{t.selectCity}</h3>
                <button onClick={() => setIsLocationModalOpen(false)} className="p-2 bg-slate-100 rounded-full">
                  <X size={20} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => {
                      setSelectedCity(city);
                      setIsLocationModalOpen(false);
                    }}
                    className={cn(
                      "p-4 rounded-2xl border-2 transition-all flex items-center justify-between",
                      selectedCity === city ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-slate-100 text-slate-600"
                    )}
                  >
                    <span className="font-bold">{t.cities[city]}</span>
                    {selectedCity === city && <Check size={16} />}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {isDateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm">
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-white w-full max-w-md rounded-t-[3rem] p-8 pb-12"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-slate-800">{t.selectDate}</h3>
                <button onClick={() => setIsDateModalOpen(false)} className="p-2 bg-slate-100 rounded-full">
                  <X size={20} />
                </button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {nextDays.map((date, idx) => {
                  const dateStr = date.toLocaleDateString(language === 'en' ? 'en-US' : language === 'ru' ? 'ru-RU' : 'uz-UZ', { day: 'numeric', month: 'short' });
                  const isSelected = selectedDate === dateStr;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedDate(dateStr);
                        setIsDateModalOpen(false);
                      }}
                      className={cn(
                        "flex flex-col items-center p-3 rounded-2xl border-2 transition-all",
                        isSelected ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-slate-100 text-slate-600"
                      )}
                    >
                      <span className="text-[10px] font-bold opacity-60 uppercase">
                        {date.toLocaleDateString(language === 'en' ? 'en-US' : language === 'ru' ? 'ru-RU' : 'uz-UZ', { weekday: 'short' })}
                      </span>
                      <span className="text-sm font-bold">{date.getDate()}</span>
                      <span className="text-[10px] font-medium">{date.toLocaleDateString(language === 'en' ? 'en-US' : language === 'ru' ? 'ru-RU' : 'uz-UZ', { month: 'short' })}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Specialties */}
      <section className="px-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-800">{t.allSpecialties}</h2>
          <button className="text-indigo-500 text-sm font-semibold">{t.viewAll}</button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {specialties.map((specialty) => {
            const Icon = iconMap[specialty.icon] || Activity;
            return (
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                key={specialty.id} 
                className="flex flex-col items-center gap-2"
              >
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm", specialty.color)}>
                  <Icon size={28} />
                </div>
                <span className="text-xs font-semibold text-slate-600">
                  {t.specialties[specialty.name as keyof typeof t.specialties]}
                </span>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Upcoming Appointment */}
      <section className="px-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-800">{t.upcomingAppointment}</h2>
        </div>
        <div className="bg-indigo-500 rounded-3xl p-5 text-white flex items-center gap-4">
          <img 
            src={doctors[0].image} 
            alt={doctors[0].name} 
            className="w-14 h-14 rounded-2xl object-cover border-2 border-white/30"
          />
          <div className="flex-1">
            <h3 className="font-bold text-sm">{doctors[0].name}</h3>
            <p className="text-xs text-indigo-100">
              {t.specialties[doctors[0].specialty as keyof typeof t.specialties]}
            </p>
            <div className="flex items-center gap-2 mt-2 text-[10px] font-medium opacity-90">
              <Calendar size={12} />
              <span>12 Nov, 2024 • 09:00 am</span>
            </div>
          </div>
          <div className="bg-white/20 p-2 rounded-xl">
            <Activity size={20} />
          </div>
        </div>
      </section>

      {/* Recommended Doctors */}
      <section className="px-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-800">{t.recommendedDoctors}</h2>
          <button className="text-indigo-500 text-sm font-semibold">{t.viewAll}</button>
        </div>
        <div className="space-y-4">
          {doctors.slice(1).map((doctor) => (
            <div 
              key={doctor.id} 
              onClick={() => onDoctorSelect(doctor.id)}
              className="bg-white rounded-3xl p-4 flex gap-4 items-center shadow-sm cursor-pointer hover:shadow-md transition-shadow"
            >
              <img src={doctor.image} alt={doctor.name} className="w-16 h-16 rounded-2xl object-cover" />
              <div className="flex-1">
                <h3 className="font-bold text-slate-800">{doctor.name}</h3>
                <p className="text-xs text-slate-500">
                  {t.specialties[doctor.specialty as keyof typeof t.specialties]}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-xs font-bold text-amber-500">★ {doctor.rating}</span>
                  <span className="text-[10px] text-slate-400">({doctor.reviews} {t.reviews})</span>
                </div>
              </div>
              <button className="p-2 rounded-xl bg-slate-50 text-indigo-500">
                <Heart size={18} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
