import React from 'react';
import { Search, MoreVertical, Check, Clock } from 'lucide-react';
import { doctors } from './data/mock';
import { useLanguage } from './LanguageContext';

export default function ChatsPage() {
  const { t } = useLanguage();
  
  const chats = [
    { id: '1', doctor: doctors[0], lastMessage: t.language === 'uz' ? "Arzimaydi, yordam berganimdan xursandman..." : "Не за что, рад был помочь...", time: '06:30 pm', unread: 2 },
    { id: '2', doctor: doctors[2], lastMessage: t.language === 'uz' ? "Muammo yo'q, yordam bera olganimdan xursandman." : "Без проблем, рад был помочь.", time: '08:45 am', unread: 4 },
    { id: '3', doctor: doctors[3], lastMessage: t.language === 'uz' ? "Siz : Ofis manzilini olsam bo'ladimi?" : "Вы : Можно получить адрес офиса?", time: '11:15 am', unread: 0 },
    { id: '4', doctor: doctors[1], lastMessage: t.language === 'uz' ? "Har doim yordamga tayyorman, bemalol murojaat qiling..." : "Всегда готов помочь, обращайтесь...", time: '02:00 pm', unread: 0 },
  ];

  return (
    <div className="pb-24">
      <header className="px-6 pt-12 pb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">{t.chats}</h1>
        <button className="p-2 rounded-xl bg-white shadow-sm">
          <MoreVertical size={20} className="text-slate-600" />
        </button>
      </header>

      <div className="px-6 mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder={t.searchChat}
            className="w-full pl-12 pr-4 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm outline-none"
          />
        </div>
      </div>

      <div className="px-6 space-y-6">
        <section>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">{t.upcoming}</h2>
          <div className="space-y-4">
            {chats.map((chat) => (
              <div key={chat.id} className="flex gap-4 items-center">
                <div className="relative">
                  <img src={chat.doctor.image} alt={chat.doctor.name} className="w-14 h-14 rounded-2xl object-cover" />
                  {chat.doctor.isOnline && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-slate-800 truncate">{chat.doctor.name}</h3>
                    <span className="text-[10px] text-slate-400 font-medium">{chat.time}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-slate-500 truncate pr-4">{chat.lastMessage}</p>
                    {chat.unread > 0 && (
                      <span className="bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">{t.completed}</h2>
          <div className="space-y-4 opacity-70">
            <div className="flex gap-4 items-center">
              <img src={doctors[1].image} alt={doctors[1].name} className="w-14 h-14 rounded-2xl object-cover grayscale" />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-slate-800 truncate">{doctors[1].name}</h3>
                  <span className="text-[10px] text-slate-400 font-medium">06:30 pm</span>
                </div>
                <p className="text-xs text-slate-500 truncate">{t.language === 'uz' ? "Siz : Rahmat, doktor" : "Вы : Спасибо, доктор"}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
