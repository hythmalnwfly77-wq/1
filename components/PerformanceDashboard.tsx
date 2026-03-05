
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, Award, Target, BookOpen } from 'lucide-react';
import { SUBJECTS } from '../constants';

const data = SUBJECTS.slice(0, 6).map(sub => ({
  name: sub,
  score: Math.floor(Math.random() * 30) + 70, // Simulated scores 70-100
  questions: Math.floor(Math.random() * 50) + 20
}));

const PerformanceDashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
            <Target size={24} />
          </div>
          <div>
            <p className="text-gray-500 text-sm">متوسط الدرجات</p>
            <p className="text-2xl font-black text-gray-900">88%</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
            <BookOpen size={24} />
          </div>
          <div>
            <p className="text-gray-500 text-sm">دروس مكتملة</p>
            <p className="text-2xl font-black text-gray-900">24</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center">
            <Award size={24} />
          </div>
          <div>
            <p className="text-gray-500 text-sm">النقاط</p>
            <p className="text-2xl font-black text-gray-900">1,250</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-gray-500 text-sm">المستوى</p>
            <p className="text-2xl font-black text-gray-900">متفوق</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold mb-8 text-gray-800 flex items-center gap-2">تحليل مستوى المواد</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 'bold'}} />
              <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip 
                cursor={{fill: '#f3f4f6'}} 
                contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
              />
              <Bar dataKey="score" radius={[8, 8, 0, 0]} barSize={40}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.score > 90 ? '#059669' : '#0d9488'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <h4 className="font-bold text-gray-800 mb-4">نقاط القوة</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 p-3 bg-green-50 rounded-xl text-green-700">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              مستوى ممتاز في التعبير الكتابي واللغة العربية
            </li>
            <li className="flex items-center gap-3 p-3 bg-green-50 rounded-xl text-green-700">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              سرعة عالية في حل المسائل الحسابية الأساسية
            </li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <h4 className="font-bold text-gray-800 mb-4">توصيات المراجعة</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl text-amber-700">
              <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
              تحتاج للتركيز أكثر على المصطلحات العلمية في مادة العلوم
            </li>
            <li className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl text-amber-700">
              <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
              راجع خريطة سلطنة عمان وأهم التضاريس الجغرافية
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PerformanceDashboard;
