
import React from 'react';
import { UserProfile } from '../types';
import { BookOpen, BarChart2, MessageSquare, Award, LogOut, GraduationCap, Settings, School } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  user: UserProfile;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, activeTab, setActiveTab, onLogout }) => {
  const navItems = [
    { id: 'study', icon: BookOpen, label: 'دراسة' },
    { id: 'chat', icon: MessageSquare, label: 'المساعد الذكي' },
    { id: 'school', icon: School, label: 'ركن الوزارة' },
    { id: 'stats', icon: BarChart2, label: 'أدائي' },
    { id: 'awards', icon: Award, label: 'إنجازاتي' },
    { id: 'settings', icon: Settings, label: 'الإعدادات' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-teal-800 text-white p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-teal-300 p-2 rounded-xl">
            <GraduationCap size={30} className="text-teal-900" />
          </div>
          <h1 className="text-2xl font-black tracking-tight">المبرد</h1>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id ? 'bg-teal-700 shadow-inner scale-105' : 'hover:bg-teal-700/50 text-teal-100 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span className="text-lg font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-teal-700">
          <div className="flex items-center gap-3 mb-6 p-2 rounded-xl bg-teal-900/30">
            <img src={user.avatar} alt="Avatar" className="w-12 h-12 rounded-full border-2 border-teal-400 object-cover" />
            <div className="overflow-hidden">
              <p className="font-bold text-sm truncate">{user.name}</p>
              <p className="text-xs text-teal-300">الصف {user.grade}</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2 text-red-300 hover:text-red-100 transition-colors"
          >
            <LogOut size={18} />
            <span>تسجيل الخروج</span>
          </button>
          <div className="mt-4 pt-4 border-t border-teal-700/50 text-center">
            <p className="text-[10px] text-teal-400 font-medium">إعداد هيثم أحمد محمد النوفلي</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24 md:pb-0">
        <header className="bg-white border-b p-4 flex justify-between items-center md:hidden sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <GraduationCap size={30} className="text-teal-600" />
            <h1 className="text-xl font-black text-teal-900">المبرد</h1>
          </div>
          <img 
            src={user.avatar} 
            alt="Avatar" 
            className="w-10 h-10 rounded-full border border-gray-200 object-cover" 
            onClick={() => setActiveTab('settings')}
          />
        </header>
        
        <div className="p-4 md:p-8 max-w-6xl mx-auto">
          {children}
        </div>
      </main>

      {/* Mobile Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around p-3 md:hidden z-10 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
              activeTab === item.id ? 'text-teal-600' : 'text-gray-400'
            }`}
          >
            <item.icon size={20} />
            <span className="text-[10px] font-bold">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
