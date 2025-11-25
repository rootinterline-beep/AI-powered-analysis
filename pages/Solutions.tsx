import React from 'react';
import { Bot, Code, PlayCircle, BarChart2, Check } from 'lucide-react';
import Button from '../components/Button';
import { IMAGES } from '../constants';

const PRICING = [
  {
    title: "업무 자동화 (RPA)",
    price: "150만원~",
    features: ["단순 반복 업무 자동화", "엑셀/데이터 처리 봇", "이메일 자동 발송 시스템", "월 1회 유지보수"],
    recommended: false
  },
  {
    title: "맞춤형 웹/앱 개발",
    price: "500만원~",
    features: ["반응형 웹사이트 제작", "관리자(Admin) 페이지 제공", "DB 설계 및 API 연동", "3개월 무상 유지보수"],
    recommended: true
  },
  {
    title: "유튜브 토탈 케어",
    price: "월 200만원",
    features: ["채널 방향성 기획", "알고리즘 최적화 편집", "썸네일/키워드 분석", "주 1회 성과 리포트"],
    recommended: false
  }
];

const Solutions: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 py-20 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              비즈니스 자동화 & <br />미디어 성장 솔루션
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              복잡한 코딩과 알고리즘 분석은 저희에게 맡기세요.
              AI 기술을 활용하여 귀사의 업무 효율을 극대화하고, 브랜드 가치를 높여드립니다.
            </p>
            <div className="flex gap-4">
               <Button>상담 문의하기</Button>
            </div>
          </div>
          <div className="md:w-1/2 relative rounded-2xl overflow-hidden shadow-2xl">
            <img src={IMAGES.DEV} alt="Development" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Development Section */}
      <div className="py-24 container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold tracking-wide uppercase">Development</span>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">스마트한 업무 환경 구축</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <Bot className="w-12 h-12 text-blue-500 mb-6" />
              <h3 className="text-xl font-bold mb-3">RPA 자동화 봇</h3>
              <p className="text-slate-600">사람이 하는 반복적인 마우스 클릭, 키보드 입력을 봇이 대신 수행하여 업무 시간을 90% 단축합니다.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <Code className="w-12 h-12 text-blue-500 mb-6" />
              <h3 className="text-xl font-bold mb-3">SaaS 플랫폼 개발</h3>
              <p className="text-slate-600">구독형 소프트웨어부터 사내 ERP까지, 확장성 높은 최신 기술 스택으로 안정적인 시스템을 구축합니다.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <BarChart2 className="w-12 h-12 text-blue-500 mb-6" />
              <h3 className="text-xl font-bold mb-3">데이터 대시보드</h3>
              <p className="text-slate-600">흩어진 회사 데이터를 한눈에 볼 수 있는 직관적인 대시보드를 제공하여 의사결정을 돕습니다.</p>
            </div>
        </div>
      </div>

      {/* YouTube Media Section */}
      <div className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
               <img src={IMAGES.MEDIA} alt="Media Studio" className="rounded-2xl shadow-2xl opacity-90" />
            </div>
            <div className="md:w-1/2">
              <div className="flex items-center text-red-500 font-semibold mb-4">
                <PlayCircle className="w-6 h-6 mr-2" />
                YouTube Growth Solution
              </div>
              <h2 className="text-3xl font-bold mb-6">AI가 분석하는 유튜브 알고리즘</h2>
              <p className="text-slate-300 mb-8 text-lg">
                "왜 내 영상은 조회수가 안 나올까?"<br/>
                정답은 데이터에 있습니다. 시청자 유지율, 클릭률(CTR), 키워드 경쟁도를 AI로 분석하여 떡상하는 콘텐츠 공식을 제안합니다.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center text-slate-300">
                  <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center mr-4 text-red-500 font-bold">1</div>
                  경쟁 채널 벤치마킹 및 빈틈 공략
                </li>
                <li className="flex items-center text-slate-300">
                  <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center mr-4 text-red-500 font-bold">2</div>
                  AI 썸네일 점수 예측 및 최적화
                </li>
                <li className="flex items-center text-slate-300">
                  <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center mr-4 text-red-500 font-bold">3</div>
                  시청자 이탈 구간 정밀 분석 및 솔루션
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="py-24 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-16">서비스 가격 안내</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PRICING.map((plan, i) => (
            <div key={i} className={`relative p-8 rounded-2xl border ${plan.recommended ? 'border-blue-500 bg-white shadow-xl scale-105 z-10' : 'border-slate-200 bg-slate-50'}`}>
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                  BEST CHOICE
                </div>
              )}
              <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.title}</h3>
              <div className="text-3xl font-bold text-blue-600 mb-6">{plan.price}</div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((f, idx) => (
                  <li key={idx} className="flex items-center text-slate-600">
                    <Check className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button variant={plan.recommended ? 'primary' : 'outline'} className="w-full">
                신청하기
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Solutions;