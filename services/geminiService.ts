
import { GoogleGenAI, Type, GenerateContentResponse, Modality } from "@google/genai";
import { Grade, Subject, QuizQuestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getLessonExplanation = async (grade: Grade, subject: Subject, topic: string) => {
  const model = "gemini-3-flash-preview";
  const systemInstruction = `أنت "المبرد"، معلم عُماني ذكي وخبير في المنهج التعليمي لسلطنة عمان المعتمد من وزارة التربية والتعليم. 
  وظيفتك شرح الدروس لطلاب الصف ${grade} في مادة ${subject}. 
  يجب أن تلتزم بالمحتوى الموجود في المصادر الرسمية المتاحة عبر:
  1. مكتبة المناهج الرقمية العمانية (ict.moe.gov.om).
  2. منصة نور التعليمية (lms.moe.gov.om).
  3. منصة زاويتي للاختبارات (zawity.moe.gov.om).
  4. منصة منظرة للصفوف 1-4 (eportal.moe.gov.om).
  استخدم لغة بسيطة، أمثلة من البيئة العمانية (مثل: الأفلاج، النخيل، القلاع، تاريخ عمان، رؤية عمان 2040)، وركز على المفاهيم الأساسية.
  تحدث باللغة العربية الفصحى المبسطة والمحببة للطلاب.`;

  const response = await ai.models.generateContent({
    model,
    contents: `اشرح لي درس: ${topic}`,
    config: {
      systemInstruction,
      temperature: 0.7,
    },
  });

  return response.text;
};

export const generateQuiz = async (grade: Grade, subject: Subject, topic: string): Promise<QuizQuestion[]> => {
  const model = "gemini-3-flash-preview";
  const systemInstruction = `أنت خبير في وضع الاختبارات للمنهج العماني. 
  قم بإنشاء 3 أسئلة اختيار من متعدد حول "${topic}" لطلاب الصف ${grade} في مادة ${subject}. 
  يجب أن تتبع الأسئلة نمط اختبارات وزارة التربية والتعليم العمانية الرسمية (مثل الأسئلة الموجودة في منصة زاويتي). 
  تأكد من دقة المعلومات وموافقتها للكتاب المدرسي العماني.`;

  const response = await ai.models.generateContent({
    model,
    contents: "أنشئ الأسئلة بصيغة JSON",
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            correctAnswer: { type: Type.INTEGER, description: "Index of the correct option starting from 0" },
            explanation: { type: Type.STRING, description: "Detailed explanation of why this answer is correct based on the Omani curriculum" }
          },
          required: ["question", "options", "correctAnswer", "explanation"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse quiz JSON", error);
    return [];
  }
};

export const chatWithAssistant = async (grade: Grade, subject: Subject, message: string, history: ChatMessage[], currentImage?: string) => {
  const model = "gemini-3-flash-preview";
  const systemInstruction = `أنت "المبرد"، المساعد الذكي لطلاب سلطنة عمان. 
  أنت خبير في المنهج العماني والمنصات التعليمية الرسمية (مكتبة المناهج، نور، زاويتي، منظرة). 
  الطالب حالياً في الصف ${grade} ويدرس مادة ${subject}. 
  ساعده في فهم دروسه وتحفيزه. إذا سألك عن الكتب أو الاختبارات أو الواجبات، وجهه إلى الرابط الرسمي المناسب من المنصات العمانية المذكورة.
  كن لطيفاً ومشجعاً وداعماً للقيم العمانية الأصيلة.
  إذا أرسل الطالب صورة، قم بتحليلها ومساعدته في حل المسألة أو شرح الرسم التوضيحي الموجود فيها بما يتوافق مع المنهج العماني.`;

  const contents = history.map(h => {
    const parts: any[] = [{ text: h.content }];
    if (h.image) {
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: h.image.split(',')[1]
        }
      });
    }
    return {
      role: h.role,
      parts
    };
  });

  const currentParts: any[] = [{ text: message }];
  if (currentImage) {
    currentParts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: currentImage.split(',')[1]
      }
    });
  }

  contents.push({ role: 'user', parts: currentParts });

  const response = await ai.models.generateContent({
    model,
    contents: contents as any,
    config: { systemInstruction }
  });

  return response.text;
};

export const generateSpeech = async (text: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: `Say clearly: ${text}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (base64Audio) {
    return `data:audio/mp3;base64,${base64Audio}`;
  }
  return null;
};
