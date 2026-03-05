
import React, { useRef } from 'react';
import { UserProfile } from '../types';
import { AVATARS, GRADES } from '../constants';
import { User, Image, GraduationCap, Save, Upload, Trash2 } from 'lucide-react';

interface SettingsProps {
  user: UserProfile;
  onUpdate: (updatedUser: Partial<UserProfile>) => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onUpdate }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({ avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const isCustomAvatar = !AVATARS.includes(user.avatar);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold mb-8 text-gray-800 flex items-center gap-2">
          <span className="w-2 h-8 bg-teal-500 rounded-full inline-block"></span>
          إعدادات الملف الشخصي
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Avatar Section */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-700 flex items-center gap-2">
              <Image size={20} className="text-teal-600" />
              صورة الحساب
            </h3>
            
            <div className="flex flex-wrap gap-4">
              {/* Device Upload Button */}
              <div className="relative">
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
                <button
                  onClick={triggerFileUpload}
                  className={`w-24 h-24 rounded-3xl border-4 border-dashed flex flex-col items-center justify-center gap-2 transition-all group ${
                    isCustomAvatar 
                      ? 'border-teal-500 bg-teal-50 shadow-lg shadow-teal-100' 
                      : 'border-gray-200 hover:border-teal-300 hover:bg-teal-50/30'
                  }`}
                >
                  {isCustomAvatar ? (
                    <img src={user.avatar} alt="Custom" className="w-full h-full object-cover rounded-[20px]" />
                  ) : (
                    <>
                      <Upload size={24} className="text-gray-400 group-hover:text-teal-500" />
                      <span className="text-[10px] font-bold text-gray-400 group-hover:text-teal-500">من هاتفك</span>
                    </>
                  )}
                  {isCustomAvatar && (
                    <div className="absolute -top-2 -right-2 bg-teal-500 text-white p-1 rounded-full shadow-md">
                      <Save size={12} />
                    </div>
                  )}
                </button>
                {isCustomAvatar && (
                  <button 
                    onClick={() => onUpdate({ avatar: AVATARS[0] })}
                    className="mt-2 w-full flex items-center justify-center gap-1 text-[10px] text-red-500 font-bold hover:underline"
                  >
                    <Trash2 size={10} /> حذف الصورة
                  </button>
                )}
              </div>

              {/* Default Avatars */}
              {AVATARS.map((url, idx) => (
                <button
                  key={idx}
                  onClick={() => onUpdate({ avatar: url })}
                  className={`relative w-24 h-24 rounded-3xl overflow-hidden border-4 transition-all ${
                    user.avatar === url 
                      ? 'border-teal-500 scale-110 shadow-lg shadow-teal-100' 
                      : 'border-transparent opacity-60 hover:opacity-100 hover:border-teal-100'
                  }`}
                >
                  <img src={url} alt={`Avatar ${idx}`} className="w-full h-full object-cover" />
                  {user.avatar === url && (
                    <div className="absolute inset-0 bg-teal-500/10 flex items-center justify-center">
                      <div className="bg-white rounded-full p-1 shadow-sm">
                        <Save size={12} className="text-teal-600" />
                      </div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-700 flex items-center gap-2">
                <User size={20} className="text-teal-600" />
                المعلومات الأساسية
              </h3>
              <div>
                <label className="block text-sm font-bold text-gray-500 mb-2 mr-1">الاسم الكامل</label>
                <input
                  type="text"
                  value={user.name}
                  onChange={(e) => onUpdate({ name: e.target.value })}
                  className="w-full p-4 rounded-2xl border-2 border-gray-100 focus:border-teal-500 focus:outline-none transition-colors text-lg font-medium"
                  placeholder="أدخل اسمك هنا..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-500 mb-2 mr-1 flex items-center gap-2">
                  <GraduationCap size={16} />
                  الصف الدراسي
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {GRADES.map(g => (
                    <button
                      key={g}
                      onClick={() => onUpdate({ grade: g })}
                      className={`p-3 rounded-xl font-bold transition-all ${
                        user.grade === g 
                          ? 'bg-teal-600 text-white shadow-md' 
                          : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100">
              <p className="text-amber-800 text-sm font-medium leading-relaxed">
                يتم حفظ تغييراتك تلقائياً. هذه المعلومات تساعد "المبرد" على تقديم شرح مخصص يتناسب مع مستواك الدراسي واحتياجاتك التعليمية في المنهج العماني.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
