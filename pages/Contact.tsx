import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, Sparkles } from 'lucide-react';
import Button from '../components/Button';
import { generateAnalysis } from '../services/geminiService';
import { AnalysisStatus } from '../types';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    category: 'real-estate',
    message: ''
  });
  
  // AI Analysis State
  const [aiInput, setAiInput] = useState('');
  const [aiStatus, setAiStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [aiResult, setAiResult] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("상담 신청이 접수되었습니다. 담당자가 빠른 시일 내에 연락드리겠습니다.");
    setFormData({ name: '', contact: '', category: 'real-estate', message: '' });
  };

  const handleAiDiagnosis = async () => {
    if (!aiInput.trim()) return;
    
    setAiStatus(AnalysisStatus.LOADING);
    setAiResult('');
    
    // Map the form category to the service type
    const typeMap: Record<string, 'real-estate' | 'development' | 'youtube'> = {
      'real-estate': 'real-estate',
      'development': 'development',
      'youtube': 'youtube'
    };
    
    try {
      const result = await generateAnalysis(aiInput, typeMap[formData.category] || 'real-estate');
      setAiResult(result);
      setAiStatus(AnalysisStatus.SUCCESS);
    } catch (e) {
      setAiStatus(AnalysisStatus.ERROR);
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-slate-50">
      <div className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">문의하기 & AI 진단</h1>
          <p className="text-blue-100 max-w-2xl mx-auto">
            전문가 상담을 신청하거나, AI에게 간단한 사전 진단을 받아보세요.<br/>
            여러분의 비즈니스 고민을 데이터 기술로 해결해 드립니다.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">전문가 상담 신청</h2>
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">이름 / 회사명</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="홍길동 / (주)OOO"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">연락처</label>
                <input 
                  type="text" 
                  name="contact"
                  value={formData.contact}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="010-1234-5678"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">관심 분야</label>
                <select 
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="real-estate">부동산 투자 분석</option>
                  <option value="development">프로그램/앱 개발</option>
                  <option value="youtube">유튜브/미디어 컨설팅</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">문의 내용</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="구체적인 문의 내용을 적어주시면 더 정확한 상담이 가능합니다."
                ></textarea>
              </div>
              <Button type="submit" className="w-full">상담 신청하기 <Send className="ml-2 w-4 h-4" /></Button>
            </form>
          </div>

          {/* AI Quick Diagnosis */}
          <div className="flex flex-col h-full">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 shadow-xl text-white flex-grow">
              <div className="flex items-center mb-6">
                <Sparkles className="w-6 h-6 text-yellow-400 mr-2" />
                <h2 className="text-2xl font-bold">AI 간편 사전 진단</h2>
              </div>
              <p className="text-slate-300 mb-6">
                Google Gemini 기술을 활용하여 궁금한 점을 즉시 분석해드립니다.<br/>
                <span className="text-sm opacity-70">* 좌측 '관심 분야' 선택에 따라 AI 전문가 페르소나가 변경됩니다.</span>
              </p>

              <div className="space-y-4">
                <textarea
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder={
                    formData.category === 'real-estate' ? "예: 강남구 역삼동 100평 대지 개발 시 수익성이 어떨까요?" :
                    formData.category === 'development' ? "예: 쇼핑몰 자동 주문처리 봇을 만들고 싶은데 어떤 기술이 필요한가요?" :
                    "예: 30대 남성을 타겟으로 한 테크 리뷰 채널 성장 전략을 알려주세요."
                  }
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none text-white placeholder-slate-400"
                ></textarea>
                <Button 
                  onClick={handleAiDiagnosis} 
                  disabled={aiStatus === AnalysisStatus.LOADING || !aiInput.trim()}
                  className="w-full bg-blue-500 hover:bg-blue-400 border-none"
                >
                  {aiStatus === AnalysisStatus.LOADING ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> 분석 중...</>
                  ) : (
                    'AI 분석 실행'
                  )}
                </Button>
              </div>

              {/* AI Result Area */}
              {aiResult && (
                <div className="mt-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700 animate-fade-in max-h-[300px] overflow-y-auto custom-scrollbar">
                  <h3 className="font-bold text-blue-300 mb-2">AI 분석 결과:</h3>
                  <div className="text-slate-300 text-sm whitespace-pre-wrap leading-relaxed">
                    {aiResult}
                  </div>
                </div>
              )}
            </div>

            {/* Office Info */}
            <div className="mt-8 bg-white p-6 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-4">오시는 길</h3>
              <div className="space-y-3 text-slate-600">
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 mr-3 text-blue-600 flex-shrink-0 mt-1" />
                  <span>서울특별시 강남구 테헤란로 123, AI 타워 10층</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 mr-3 text-blue-600 flex-shrink-0" />
                  <span>02-1234-5678</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 mr-3 text-blue-600 flex-shrink-0" />
                  <span>contact@aiopenworld.com</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;