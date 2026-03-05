
import React from 'react';
import { Twitter, Instagram, Youtube, Globe, Mail, Phone, MapPin, Share2, ExternalLink, ShieldCheck } from 'lucide-react';

const SOCIAL_LINKS = [
  { id: 'x', name: 'منصة X (تويتر)', icon: Twitter, color: 'bg-black', url: 'https://x.com/EduGovOman', handle: '@EduGovOman' },
  { id: 'insta', name: 'إنستجرام', icon: Instagram, color: 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600', url: 'https://instagram.com/moe_oman', handle: '@moe_oman' },
  { id: 'youtube', name: 'يوتيوب', icon: Youtube, color: 'bg-red-600', url: 'https://www.youtube.com/omaneduportal', handle: 'بوابة سلطنة عمان التعليمية' },
  { id: 'web', name: 'الموقع الرسمي', icon: Globe, color: 'bg-teal-600', url: 'https://www.moe.gov.om', handle: 'moe.gov.om' },
];

const MubarradSchool: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Section */}
      <div className="relative overflow-hidden bg-teal-900 rounded-[40px] p-8 md:p-12 text-white shadow-2xl shadow-teal-200">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-800 rounded-full -mr-20 -mt-20 opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-700 rounded-full -ml-20 -mb-20 opacity-30 blur-2xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 bg-white rounded-3xl flex items-center justify-center shadow-inner overflow-hidden border-4 border-teal-700/30">
             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Logo_of_the_Ministry_of_Education_of_Oman.png/600px-Logo_of_the_Ministry_of_Education_of_Oman.png" alt="Logo" className="w-24 h-24 object-contain" />
          </div>
          <div className="text-center md:text-right space-y-2">
            <h1 className="text-4xl font-black">ركن وزارة التربية والتعليم</h1>
            <p className="text-teal-100 text-lg font-medium opacity-90 max-w-2xl">
              النافذة الرسمية لوزارة التربية والتعليم بسلطنة عمان. تابعوا آخر المستجدات والقرارات الوزارية والفعاليات التربوية التي تخدم المسيرة التعليمية في السلطنة.
            </p>
          </div>
        </div>
      </div>

      {/* Social Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className={`w-14 h-14 ${link.color} text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-gray-100`}>
              <link.icon size={28} />
            </div>
            <h3 className="font-bold text-gray-800 text-lg">{link.name}</h3>
            <p className="text-gray-400 font-medium mb-4">{link.handle}</p>
            <div className="flex items-center gap-2 text-teal-600 font-bold text-sm">
              <span>زيارة الحساب الرسمي</span>
              <ExternalLink size={14} className="group-hover:translate-x-[-2px] transition-transform" />
            </div>
          </a>
        ))}
      </div>

      {/* Contact & Info Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
              <Share2 className="text-teal-600" />
              تواصل مع الوزارة
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                <div className="w-12 h-12 bg-white text-teal-600 rounded-xl flex items-center justify-center shadow-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold">البريد الإلكتروني</p>
                  <p className="font-bold text-gray-700">moe@moe.gov.om</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                <div className="w-12 h-12 bg-white text-teal-600 rounded-xl flex items-center justify-center shadow-sm">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold">مركز الاتصال</p>
                  <p className="font-bold text-gray-700" dir="ltr">+968 24255555</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl md:col-span-2">
                <div className="w-12 h-12 bg-white text-teal-600 rounded-xl flex items-center justify-center shadow-sm">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold">الموقع الرئيسي</p>
                  <p className="font-bold text-gray-700">مسقط، حي الوزارات، سلطنة عمان</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-teal-50 rounded-[32px] p-8 border border-teal-100 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-black text-teal-900 mb-4 flex items-center gap-2">
              <ShieldCheck className="text-teal-600" />
              رؤية عمان 2040
            </h3>
            <p className="text-teal-700 font-medium leading-relaxed">
              "تعليم شامل، تعلم مستدام، وبحث علمي يقود إلى مجتمع معرفي وقدرات وطنية منافسة." تعمل الوزارة على تحقيق أهداف الرؤية من خلال تطوير منظومة التعليم وتجويد مخرجاته.
            </p>
          </div>
          <div className="mt-8 pt-8 border-t border-teal-200">
            <p className="text-xs text-teal-600 font-bold mb-4">اشترك في النشرة الإخبارية للوزارة</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="بريدك الإلكتروني" 
                className="flex-1 px-4 py-2 rounded-xl border border-teal-200 bg-white focus:outline-none focus:ring-2 ring-teal-300 text-sm"
              />
              <button className="bg-teal-600 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-md hover:bg-teal-700 transition-colors">
                اشترك
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MubarradSchool;
