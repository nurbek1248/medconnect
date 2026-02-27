import React, { useState } from 'react';
import { Home, Calendar, MessageSquare, User, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import HomePage from './HomePage';
import DoctorDetailPage from './DoctorDetailPage';
import DoctorListPage from './DoctorListPage';
import ChatsPage from './ChatsPage';
import VideoCallPage from './VideoCallPage';
import { cn } from './lib/utils';
import { LanguageProvider, useLanguage } from './LanguageContext';

type Tab = 'home' | 'book' | 'my-doctor' | 'chat' | 'profile';

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>(null);
  const [isVideoCallActive, setIsVideoCallActive] = useState(false);
  const { t } = useLanguage();

  const renderContent = () => {
    if (selectedDoctorId) {
      return (
        <DoctorDetailPage 
          doctorId={selectedDoctorId} 
          onBack={() => setSelectedDoctorId(null)} 
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return <HomePage onDoctorSelect={setSelectedDoctorId} />;
      case 'book':
        return <DoctorListPage onDoctorSelect={setSelectedDoctorId} />;
      case 'chat':
        return <ChatsPage />;
      case 'my-doctor':
        return (
          <div className="flex flex-col items-center justify-center h-[80vh] px-6 text-center">
            <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-500 mb-6">
              <User size={48} />
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">{t.myDoctors}</h2>
            <p className="text-slate-500">{t.noDoctors}</p>
            <button 
              onClick={() => setActiveTab('book')}
              className="mt-8 px-8 py-4 bg-indigo-500 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100"
            >
              {t.findDoctorBtn}
            </button>
          </div>
        );
      case 'profile':
        return (
          <div className="px-6 pt-12">
            <div className="flex items-center gap-4 mb-8">
              <img 
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200" 
                className="w-20 h-20 rounded-3xl object-cover"
                alt="Profile"
              />
              <div>
                <h2 className="text-xl font-bold text-slate-800">John Doe</h2>
                <p className="text-slate-500">Patient ID: #12345</p>
              </div>
            </div>
            <div className="space-y-4">
              <button 
                onClick={() => setIsVideoCallActive(true)}
                className="w-full p-4 bg-indigo-50 rounded-2xl text-indigo-600 font-bold flex items-center justify-center gap-2"
              >
                {t.testVideo}
              </button>
            </div>
          </div>
        );
      default:
        return <HomePage onDoctorSelect={setSelectedDoctorId} />;
    }
  };

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen relative shadow-2xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedDoctorId ? 'detail' : activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Navigation */}
      {!selectedDoctorId && !isVideoCallActive && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-xl border-t border-slate-100 px-6 py-4 flex justify-between items-center bottom-nav-shadow z-40">
          <NavButton 
            active={activeTab === 'home'} 
            onClick={() => setActiveTab('home')} 
            icon={<Home size={24} />} 
            label={t.home} 
          />
          <NavButton 
            active={activeTab === 'book'} 
            onClick={() => setActiveTab('book')} 
            icon={<Search size={24} />} 
            label={t.book} 
          />
          <NavButton 
            active={activeTab === 'my-doctor'} 
            onClick={() => setActiveTab('my-doctor')} 
            icon={<Calendar size={24} />} 
            label={t.myDoctor} 
          />
          <NavButton 
            active={activeTab === 'chat'} 
            onClick={() => setActiveTab('chat')} 
            icon={<MessageSquare size={24} />} 
            label={t.chat} 
          />
          <NavButton 
            active={activeTab === 'profile'} 
            onClick={() => setActiveTab('profile')} 
            icon={<User size={24} />} 
            label={t.profile} 
          />
        </nav>
      )}

      {/* Video Call Overlay */}
      {isVideoCallActive && (
        <VideoCallPage onEnd={() => setIsVideoCallActive(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 transition-all",
        active ? "text-indigo-500" : "text-slate-400"
      )}
    >
      <div className={cn(
        "p-1 rounded-xl transition-all",
        active && "bg-indigo-50"
      )}>
        {icon}
      </div>
      <span className="text-[10px] font-bold">{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-dot"
          className="w-1 h-1 bg-indigo-500 rounded-full"
        />
      )}
    </button>
  );
}
