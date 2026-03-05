
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function generateCarouselContent(topic: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `أنشئ محتوى لكاروسيل انستقرام احترافي باللغة العربية حول موضوع: "${topic}". 
    يجب أن يتكون من 5 شرائح.
    كل شريحة تحتاج إلى: عنوان جذاب، عنوان فرعي، وصف قصير، ورابط موقع وهمي.
    اجعل الأسلوب تقني وعصري مشابه لأسلوب شركات التقنية الكبرى.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            subtitle: { type: Type.STRING },
            description: { type: Type.STRING },
            website: { type: Type.STRING },
            price: { type: Type.STRING },
            originalPrice: { type: Type.STRING }
          },
          required: ["title", "subtitle", "description", "website"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    return null;
  }
}
