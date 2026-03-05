
import React, { useState } from 'react';
import { Subject, Grade, QuizQuestion } from '../types';
import { SUBJECTS } from '../constants';
import { Search, ExternalLink, Book, HelpCircle, CheckCircle, Globe, Layout, Monitor, Volume2, Loader2 } from 'lucide-react';
import { getLessonExplanation, generateQuiz, generateSpeech } from '../services/geminiService';
import { useRef } from 'react';

interface StudyRoomProps {
  grade: Grade;
}

const StudyRoom: React.FC<StudyRoomProps> = ({ grade }) => {
  const [selectedSubject, setSelectedSubject] = useState<Subject>(SUBJECTS[0]);
  const [topic, setTopic] = useState('');
  const [explanation, setExplanation] = useState('');
  const [quiz, setQuiz] = useState<QuizQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playExplanation = async () => {
    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    try {
      setIsPlaying(true);
      const audioData = await generateSpeech(explanation);
      if (audioData) {
        if (audioRef.current) {
          audioRef.current.src = audioData;
          audioRef.current.play();
        } else {
          const audio = new Audio(audioData);
          audioRef.current = audio;
          audio.play();
        }
        audioRef.current!.onended = () => setIsPlaying(false);
      } else {
        setIsPlaying(false);
      }
    } catch (error) {
      console.error("Speech error:", error);
      setIsPlaying(false);
    }
  };

  const handleStudy = async () => {
    if (!topic) return;
    setIsLoading(true);
    setExplanation('');
    setShowQuiz(false);
    setQuiz([]);
    setSubmitted(false);
    setUserAnswers([]);
    
    try {
      const exp = await getLessonExplanation(grade, selectedSubject, topic);
      setExplanation(exp || 'عذراً، لم أتمكن من الحصول على الشرح حالياً.');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuiz = async () => {
    setIsLoading(true);
    try {
      const questions = await generateQuiz(grade, selectedSubject, topic);
      setQuiz(questions);
      setShowQuiz(true);
      setUserAnswers(new Array(questions.length).fill(-1));
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const submitQuiz = () => {
    setSubmitted(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Official Resources Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Library */}
        <div className="bg-teal-700 rounded-3xl p-5 text-white flex flex-col justify-between gap-4 shadow-lg shadow-teal-100 border border-teal-600">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2.5 rounded-xl">
              <Book size={24} />
            </div>
            <div>
              <h3 className="text-base font-bold">مكتبة المناهج</h3>
              <p className="text-teal-100 text-[10px]">الكتب المدرسية</p>
            </div>
          </div>
          <a href="https://ict.moe.gov.om/" target="_blank" rel="noopener noreferrer"
            className="bg-white text-teal-700 py-2 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-teal-50 transition-colors w-full text-xs">
            <ExternalLink size={14} />
            المكتبة الرقمية
          </a>
        </div>

        {/* Noor LMS */}
        <div className="bg-indigo-700 rounded-3xl p-5 text-white flex flex-col justify-between gap-4 shadow-lg shadow-indigo-100 border border-indigo-600">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2.5 rounded-xl">
              <Globe size={24} />
            </div>
            <div>
              <h3 className="text-base font-bold">منصة نور</h3>
              <p className="text-indigo-100 text-[10px]">نظام إدارة التعلم</p>
            </div>
          </div>
          <a href="https://lms.moe.gov.om/" target="_blank" rel="noopener noreferrer"
            className="bg-white text-indigo-700 py-2 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-50 transition-colors w-full text-xs">
            <ExternalLink size={14} />
            دخول المنصة
          </a>
        </div>

        {/* Zawity */}
        <div className="bg-amber-600 rounded-3xl p-5 text-white flex flex-col justify-between gap-4 shadow-lg shadow-amber-100 border border-amber-500">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2.5 rounded-xl">
              <Layout size={24} />
            </div>
            <div>
              <h3 className="text-base font-bold">زاويتي</h3>
              <p className="text-amber-100 text-[10px]">بنك الاختبارات</p>
            </div>
          </div>
          <a href="https://zawity.moe.gov.om/" target="_blank" rel="noopener noreferrer"
            className="bg-white text-amber-700 py-2 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-amber-50 transition-colors w-full text-xs">
            <ExternalLink size={14} />
            فتح زاويتي
          </a>
        </div>

        {/* Manthara */}
        <div className="bg-emerald-700 rounded-3xl p-5 text-white flex flex-col justify-between gap-4 shadow-lg shadow-emerald-100 border border-emerald-600">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2.5 rounded-xl">
              <Monitor size={24} />
            </div>
            <div>
              <h3 className="text-base font-bold">منصة منظرة</h3>
              <p className="text-emerald-100 text-[10px]">صفوف الحلقة الأولى</p>
            </div>
          </div>
          <a href="https://eportal.moe.gov.om/egov/Login?returnurl=%2fegov" target="_blank" rel="noopener noreferrer"
            className="bg-white text-emerald-700 py-2 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-50 transition-colors w-full text-xs">
            <ExternalLink size={14} />
            فتح منظرة
          </a>
        </div>
      </div>

      <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
          <span className="w-2 h-8 bg-teal-500 rounded-full inline-block"></span>
          اختر المادة والدرس
        </h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-6">
          {SUBJECTS.map((sub) => (
            <button
              key={sub}
              onClick={() => setSelectedSubject(sub)}
              className={`py-3 px-4 rounded-2xl text-sm font-bold transition-all ${
                selectedSubject === sub 
                  ? 'bg-teal-600 text-white shadow-lg shadow-teal-200 ring-2 ring-teal-100' 
                  : 'bg-teal-50 hover:bg-teal-100 text-teal-800'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="عن ماذا تريد أن تدرس اليوم؟ (مثال: جدول الضرب، قوانين نيوتن، غزوة بدر)"
              className="w-full pl-4 pr-12 py-4 rounded-2xl border-2 border-gray-100 focus:border-teal-500 focus:outline-none transition-colors text-right"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
          <button
            onClick={handleStudy}
            disabled={isLoading || !topic}
            className="bg-teal-600 text-white px-8 rounded-2xl font-bold hover:bg-teal-700 transition-colors disabled:opacity-50 shadow-lg shadow-teal-200"
          >
            {isLoading ? 'جاري التحميل...' : 'ابدأ الدراسة'}
          </button>
        </div>
      </section>

      {(explanation || isLoading) && (
        <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 min-h-[400px]">
          {isLoading && !showQuiz ? (
            <div className="flex flex-col items-center justify-center h-full py-20 space-y-4">
              <div className="w-16 h-16 border-4 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-teal-800 font-bold animate-pulse">أحضر لك المعلومات من المنهج العماني...</p>
            </div>
          ) : (
            <div className="prose prose-teal max-w-none">
              <div className="flex justify-between items-start mb-6 border-b pb-4">
                <div>
                  <h3 className="text-2xl font-black text-gray-900 mb-1">{topic}</h3>
                  <p className="text-gray-500 font-medium">الصف {grade} - مادة {selectedSubject}</p>
                </div>
                <div className="flex gap-2">
                   <button 
                    onClick={playExplanation}
                    disabled={!explanation || isLoading}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border font-bold transition-colors ${
                      isPlaying 
                        ? 'bg-teal-100 text-teal-700 border-teal-200 animate-pulse' 
                        : 'bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100'
                    }`}
                  >
                    {isPlaying ? <Loader2 size={18} className="animate-spin" /> : <Volume2 size={18} />}
                    {isPlaying ? 'جاري القراءة...' : 'استمع للشرح'}
                  </button>
                   <button onClick={handleQuiz} className="flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-2 rounded-xl border border-amber-200 hover:bg-amber-100 font-bold transition-colors">
                    <HelpCircle size={18} />
                    اختبر فهمك
                  </button>
                </div>
              </div>
              
              <div className="whitespace-pre-wrap leading-relaxed text-gray-700 text-lg text-right">
                {explanation}
              </div>

              {showQuiz && quiz.length > 0 && (
                <div className="mt-12 bg-gray-50 rounded-3xl p-6 border-2 border-dashed border-gray-200">
                  <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <CheckCircle className="text-green-600" />
                    اختبار قصير (نمط عماني)
                  </h4>
                  <div className="space-y-8">
                    {quiz.map((q, qIdx) => (
                      <div key={qIdx} className="space-y-4 text-right">
                        <p className="font-bold text-gray-800">{qIdx + 1}. {q.question}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {q.options.map((opt, oIdx) => (
                            <button
                              key={oIdx}
                              disabled={submitted}
                              onClick={() => {
                                const newAns = [...userAnswers];
                                newAns[qIdx] = oIdx;
                                setUserAnswers(newAns);
                              }}
                              className={`text-right p-4 rounded-xl border-2 transition-all ${
                                userAnswers[qIdx] === oIdx 
                                  ? 'border-teal-600 bg-teal-50' 
                                  : 'border-white bg-white hover:border-teal-200'
                              } ${
                                submitted && oIdx === q.correctAnswer ? 'bg-green-100 border-green-500' : ''
                              } ${
                                submitted && userAnswers[qIdx] === oIdx && oIdx !== q.correctAnswer ? 'bg-red-100 border-red-500' : ''
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                        {submitted && (
                          <div className="p-4 bg-blue-50 text-blue-800 rounded-xl text-sm italic">
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    ))}
                    {!submitted ? (
                      <button
                        onClick={submitQuiz}
                        className="w-full bg-teal-600 text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-teal-700 transition-colors"
                      >
                        تصحيح الاختبار
                      </button>
                    ) : (
                      <div className="text-center p-6 bg-green-50 rounded-2xl border border-green-200">
                        <p className="text-2xl font-black text-green-800">أحسنت! استمر في المحاولة والتعلم</p>
                        <p className="text-green-600">درجتك: {userAnswers.filter((a, i) => a === quiz[i].correctAnswer).length} من {quiz.length}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default StudyRoom;
