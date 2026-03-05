
import React from 'react';
import { Award, Star, Zap, Shield, Trophy } from 'lucide-react';

const AWARDS = [
  { id: 1, title: 'المستكشف العماني', desc: 'أكملت دراسة 10 دروس', icon: Trophy, color: 'text-amber-500', bg: 'bg-amber-100', completed: true },
  { id: 2, title: 'بطل الرياضيات', desc: 'حصلت على 100% في اختبار رياضيات', icon: Zap, color: 'text-blue-500', bg: 'bg-blue-100', completed: true },
  { id: 3, title: 'المتحدث البليغ', desc: 'أكملت تحدي القراءة العربية', icon: Star, color: 'text-purple-500', bg: 'bg-purple-100', completed: false },
  { id: 4, title: 'صديق سند', desc: 'تحدثت مع سند لأكثر من ساعة', icon: Shield, color: 'text-green-500', bg: 'bg-green-100', completed: true },
  { id: 5, title: 'الطالب المثالي', desc: 'درست يومياً لمدة أسبوع كامل', icon: Award, color: 'text-red-500', bg: 'bg-red-100', completed: false },
];

const Awards: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="bg-gradient-to-r from-amber-500 to-amber-600 p-8 rounded-[40px] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-amber-200">
        <div className="text-center md:text-right">
          <h2 className="text-3xl font-black mb-2">خزانة الأوسمة</h2>
          <p className="text-amber-100 text-lg">كل درس تتعلمه يقربك من وسام جديد!</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white/20 p-4 rounded-3xl backdrop-blur-md text-center">
            <p className="text-2xl font-black">3/5</p>
            <p className="text-xs uppercase tracking-widest font-bold">الأوسمة</p>
          </div>
          <div className="bg-white/20 p-4 rounded-3xl backdrop-blur-md text-center">
            <p className="text-2xl font-black">450</p>
            <p className="text-xs uppercase tracking-widest font-bold">نقطة متبقية</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {AWARDS.map((award) => (
          <div 
            key={award.id} 
            className={`p-6 rounded-[32px] border-2 transition-all group ${
              award.completed ? 'bg-white border-gray-100 shadow-sm hover:shadow-md' : 'bg-gray-100 border-transparent grayscale opacity-60'
            }`}
          >
            <div className={`w-16 h-16 ${award.bg} ${award.color} rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
              <award.icon size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{award.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">{award.desc}</p>
            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
              <div className={`h-full ${award.completed ? 'bg-green-500' : 'bg-gray-300'} w-full`}></div>
            </div>
            {award.completed && (
              <p className="text-green-600 text-[10px] font-bold mt-2 uppercase flex items-center gap-1">
                <Star size={10} fill="currentColor" /> مكتمل
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Awards;
