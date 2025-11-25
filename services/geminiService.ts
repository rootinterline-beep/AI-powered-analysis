import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
// Initialize only if key exists to avoid immediate errors, though usage will be guarded
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateAnalysis = async (userInput: string, type: 'real-estate' | 'development' | 'youtube'): Promise<string> => {
  if (!ai) {
    // Fallback for demo purposes if no key is provided
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`[데모 모드] API 키가 설정되지 않아 데모 응답을 반환합니다.\n\n요청하신 "${userInput}"에 대한 ${type === 'real-estate' ? '부동산' : type === 'development' ? '개발' : '유튜브'} 분석 결과입니다. 실제 AI 분석을 위해서는 유효한 API 키가 필요합니다. 이 시스템은 입력된 데이터를 바탕으로 잠재적인 성장 가능성과 리스크 요인을 종합적으로 검토하여 최적의 전략을 제안합니다.`);
      }, 1500);
    });
  }

  try {
    const model = ai.models;
    let prompt = "";

    switch (type) {
      case 'real-estate':
        prompt = `당신은 전문 부동산 투자 분석가입니다. 다음 사용자 입력에 대해 투자 가치, 잠재적 리스크, 예상 수익률 관점에서 간단한 분석 리포트를 작성해주세요: "${userInput}"`;
        break;
      case 'development':
        prompt = `당신은 시니어 소프트웨어 아키텍트입니다. 다음 사용자 요구사항에 대해 기술적 실현 가능성, 추천 기술 스택, 예상 개발 기간을 포함한 조언을 해주세요: "${userInput}"`;
        break;
      case 'youtube':
        prompt = `당신은 유튜브 알고리즘 전문가입니다. 다음 채널 또는 콘텐츠 아이디어에 대해 성장 전략, 타겟 시청자 분석, 콘텐츠 최적화 방안을 제안해주세요: "${userInput}"`;
        break;
    }

    const response = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "분석 결과를 생성할 수 없습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "죄송합니다. 현재 AI 분석 서비스를 이용할 수 없습니다. 잠시 후 다시 시도해주세요.";
  }
};