import React from 'react';
import { ArrowLeft, Star, Clock, MapPin, Calendar, Heart, MessageSquare, Phone, Video } from 'lucide-react';
import { motion } from 'motion/react';
import { doctors } from './data/mock';
import { cn } from './lib/utils';
import { useLanguage } from './LanguageContext';

export default function DoctorDetailPage({ doctorId, onBack }: { doctorId: string, onBack: () => void }) {
  const { t } = useLanguage();
  const doctor = doctors.find(d => d.id === doctorId) || doctors[0];

  return (
    <div className="min-h-screen bg-slate-50 pb-32">
      {/* Header */}
      <div className="relative h-80">
        <img 
          src={doctor.image} 
          alt={doctor.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
        <div className="absolute top-12 left-6 right-6 flex justify-between items-center">
          <button 
            onClick={onBack}
            className="p-3 rounded-2xl bg-white/20 backdrop-blur-md text-white border border-white/30"
          >
            <ArrowLeft size={20} />
          </button>
          <button className="p-3 rounded-2xl bg-white/20 backdrop-blur-md text-white border border-white/30">
            <Heart size={20} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative -mt-12 bg-slate-50 rounded-t-[3rem] px-6 pt-8">
        <div className="flex flex-col items-center text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-800 mb-1">{doctor.name}</h1>
          <p className="text-slate-500 font-medium mb-4">
            {t.specialties[doctor.specialty as keyof typeof t.specialties]}
          </p>
          
          <div className="flex gap-8">
            <div className="flex flex-col items-center">
              <span className="text-lg font-bold text-slate-800">{doctor.rating}</span>
              <span className="text-xs text-slate-400">{t.ratings}</span>
            </div>
            <div className="w-px h-10 bg-slate-200"></div>
            <div className="flex flex-col items-center">
              <span className="text-lg font-bold text-slate-800">{doctor.experience}</span>
              <span className="text-xs text-slate-400">{t.experience}</span>
            </div>
            <div className="w-px h-10 bg-slate-200"></div>
            <div className="flex flex-col items-center">
              <span className="text-lg font-bold text-slate-800">{doctor.reviews}</span>
              <span className="text-xs text-slate-400">{t.reviews}</span>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <section>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-bold text-slate-800">{t.about}</h2>
              <button className="text-indigo-500 text-sm font-semibold">{t.viewAll}</button>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              {doctor.about}
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-4">{t.detailAppointment}</h2>
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-500">
                  <User size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-800 text-sm">{t.inPerson}</h3>
                  <p className="text-xs text-slate-400">12 Nov, 2024 • 09:00 am</p>
                </div>
                <button className="text-indigo-500 text-sm font-semibold">{t.change}</button>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-500">
                  <Calendar size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-800 text-sm">{t.event}</h3>
                  <p className="text-xs text-slate-400">{t.healthCounseling}</p>
                </div>
                <button className="text-slate-400">
                  <ArrowLeft size={16} className="rotate-180" />
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-xl border-t border-slate-100 flex gap-4 items-center">
        <button className="p-4 rounded-2xl bg-indigo-50 text-indigo-500">
          <MessageSquare size={24} />
        </button>
        <button className="flex-1 py-4 bg-indigo-500 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200">
          {t.bookNow}
        </button>
      </div>
    </div>
  );
}

function User(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
