
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles, Volume2, Loader2, Image as ImageIcon, X } from 'lucide-react';
import { ChatMessage, Grade, Subject } from '../types';
import { SUBJECTS } from '../constants';
import { chatWithAssistant, generateSpeech } from '../services/geminiService';

interface ChatBotProps {
  grade: Grade;
}

const ChatBot: React.FC<ChatBotProps> = ({ grade }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      content: 'مرحباً بك يا بطل! أنا "المبرد" معلمك الذكي. اختر مادة أو اسألني أي سؤال عن دروسك وسأساعدك بكل سرور.',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentSubject, setCurrentSubject] = useState<Subject>(SUBJECTS[0]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const playSpeech = async (text: string, messageId: string) => {
    if (isPlaying === messageId) {
      if (audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(null);
      }
      return;
    }

    try {
      setIsPlaying(messageId);
      const audioData = await generateSpeech(text);
      if (audioData) {
        if (audioRef.current) {
          audioRef.current.src = audioData;
          audioRef.current.play();
        } else {
          const audio = new Audio(audioData);
          audioRef.current = audio;
          audio.play();
        }
        audioRef.current!.onended = () => setIsPlaying(null);
      } else {
        setIsPlaying(null);
      }
    } catch (error) {
      console.error("Speech error:", error);
      setIsPlaying(null);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if ((!input.trim() && !selectedImage) || isTyping) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      image: selectedImage || undefined,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    const currentImage = selectedImage;
    setInput('');
    setSelectedImage(null);
    setIsTyping(true);

    try {
      const response = await chatWithAssistant(grade, currentSubject, currentInput, messages, currentImage || undefined);
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: response || 'عذراً، حدث خطأ ما. حاول مرة أخرى.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
      
      // Auto-play the response
      if (response) {
        playSpeech(response, botMsg.id);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] md:h-[calc(100vh-100px)] bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b bg-teal-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
            <Bot className="text-white" />
          </div>
          <div>
            <h2 className="font-bold text-teal-900">المبرد - المعلم الذكي</h2>
            <p className="text-xs text-teal-600 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              متصل الآن للمساعدة
            </p>
          </div>
        </div>
        <select 
          value={currentSubject}
          onChange={(e) => setCurrentSubject(e.target.value as Subject)}
          className="bg-white border-2 border-teal-100 rounded-xl px-3 py-1.5 text-sm font-bold focus:outline-none focus:border-teal-500"
        >
          {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-6 bg-gradient-to-b from-white to-gray-50"
      >
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
              msg.role === 'user' ? 'bg-teal-100 text-teal-700' : 'bg-gray-100 text-gray-700'
            }`}>
              {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
            </div>
            <div className={`max-w-[80%] p-4 rounded-2xl text-lg leading-relaxed shadow-sm relative group ${
              msg.role === 'user' 
                ? 'bg-teal-600 text-white rounded-tr-none' 
                : 'bg-white border border-gray-100 text-gray-800 rounded-tl-none'
            }`}>
              {msg.image && (
                <img 
                  src={msg.image} 
                  alt="Uploaded content" 
                  className="max-w-full rounded-lg mb-3 border border-white/20"
                  referrerPolicy="no-referrer"
                />
              )}
              {msg.content}
              
              {msg.role === 'model' && (
                <button 
                  onClick={() => playSpeech(msg.content, msg.id)}
                  className={`absolute -left-12 top-2 p-2 rounded-full transition-all ${
                    isPlaying === msg.id 
                      ? 'bg-teal-100 text-teal-600 animate-pulse' 
                      : 'bg-gray-100 text-gray-400 hover:bg-teal-50 hover:text-teal-600 opacity-0 group-hover:opacity-100'
                  }`}
                  title="استمع للنص"
                >
                  {isPlaying === msg.id ? <Loader2 size={16} className="animate-spin" /> : <Volume2 size={16} />}
                </button>
              )}

              <p className={`text-[10px] mt-2 opacity-60 text-left ${msg.role === 'user' ? 'text-teal-100' : 'text-gray-400'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
              <Bot size={20} className="text-gray-400" />
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t bg-white">
        {selectedImage && (
          <div className="mb-3 relative inline-block">
            <img 
              src={selectedImage} 
              alt="Preview" 
              className="w-20 h-20 object-cover rounded-xl border-2 border-teal-500"
              referrerPolicy="no-referrer"
            />
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg hover:bg-red-600 transition-colors"
            >
              <X size={12} />
            </button>
          </div>
        )}
        <div className="flex gap-2 relative">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageSelect}
            accept="image/*"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-12 h-12 bg-gray-50 text-gray-400 rounded-2xl flex items-center justify-center hover:bg-teal-50 hover:text-teal-600 transition-all border-2 border-gray-100"
            title="إرفاق صورة"
          >
            <ImageIcon size={24} />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="اسأل المبرد عن أي شيء..."
            className="flex-1 pr-4 pl-14 py-4 rounded-2xl border-2 border-gray-100 focus:border-teal-500 focus:outline-none transition-colors text-lg"
          />
          <button
            onClick={handleSend}
            disabled={(!input.trim() && !selectedImage) || isTyping}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-teal-600 text-white rounded-xl flex items-center justify-center hover:bg-teal-700 transition-all disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-[10px] text-center mt-2 text-gray-400 flex items-center justify-center gap-1">
          <Sparkles size={10} />
          المبرد يستخدم الذكاء الاصطناعي لمساعدتك في المنهج العماني
        </p>
      </div>
    </div>
  );
};

export default ChatBot;
