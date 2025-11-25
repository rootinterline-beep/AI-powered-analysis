import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Map, Zap, PieChart, FileText } from 'lucide-react';
import Button from '../components/Button';
import { IMAGES } from '../constants';

const yieldData = [
  { region: 'A구역', existing: 4.5, aiPredicted: 6.2 },
  { region: 'B구역', existing: 3.8, aiPredicted: 5.5 },
  { region: 'C구역', existing: 5.2, aiPredicted: 7.8 },
  { region: 'D구역', existing: 2.9, aiPredicted: 4.5 },
];

const trafficData = [
  { time: '09:00', flow: 1200 },
  { time: '12:00', flow: 3800 },
  { time: '15:00', flow: 2400 },
  { time: '18:00', flow: 5600 },
  { time: '21:00', flow: 4200 },
];

const RealEstateAnalysis: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.REAL_ESTATE} alt="Real Estate Analytics" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">부동산 AI 분석</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            단순한 시세 조회를 넘어, 빅데이터와 AI가 예측하는 미래 가치를 확인하세요.
            개발 타당성부터 수익률 시뮬레이션까지 원스톱으로 제공합니다.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        
        {/* Feature 1: Location Heatmap (Mock UI) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 items-center">
          <div>
            <div className="inline-flex items-center text-blue-600 font-semibold mb-2">
              <Map className="w-5 h-5 mr-2" />
              Location Intelligence
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">초정밀 입지 분석 히트맵</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              유동 인구, 상권 발달 정도, 교통 접근성을 종합하여 투자 유망 지역을 히트맵으로 시각화합니다. 
              숨겨진 알짜 입지를 AI가 0.5초 만에 찾아냅니다.
            </p>
            <ul className="space-y-3">
              {['실시간 유동인구 데이터 반영', '경쟁 업체 밀집도 분석', '미래 개발 호재 가중치 적용'].map((item, i) => (
                <li key={i} className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-100 rounded-2xl p-4 shadow-inner min-h-[400px] relative overflow-hidden group">
            <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-1 p-4">
              {Array.from({ length: 16 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`rounded-lg transition-all duration-1000 ${
                    [3, 6, 9, 14].includes(i) ? 'bg-red-500/80 animate-pulse' : 
                    [0, 5, 10, 15].includes(i) ? 'bg-blue-400/60' : 
                    'bg-slate-200'
                  }`}
                />
              ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-white/90 backdrop-blur px-6 py-3 rounded-xl shadow-lg border border-slate-200">
                <p className="text-sm font-bold text-slate-900">AI 추천 구역: B-04</p>
                <p className="text-xs text-blue-600">예상 수익률 +12.5%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 2: Profit Simulation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 items-center lg:flex-row-reverse">
          <div className="order-2 lg:order-1">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
              <h3 className="text-lg font-semibold mb-6">예상 수익률 비교 (기존 vs AI 최적화)</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={yieldData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="region" />
                    <YAxis unit="%" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="existing" name="기존 방식" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="aiPredicted" name="AI 솔루션" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center text-emerald-600 font-semibold mb-2">
              <PieChart className="w-5 h-5 mr-2" />
              Profit Simulation
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">수익률 극대화 시뮬레이션</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              건축비, 금리 변동, 공실률 리스크 등 50여 가지 변수를 고려하여 최적의 수익 모델을 제안합니다.
              단순한 추측이 아닌 데이터 기반의 확신을 드립니다.
            </p>
            <Button variant="secondary">무료 리포트 샘플 다운로드 <FileText className="ml-2 w-4 h-4" /></Button>
          </div>
        </div>

        {/* AI Report Section */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-3xl"></div>
          </div>
          <div className="relative z-10">
            <Zap className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">당신의 부동산, AI가 진단해드립니다</h2>
            <p className="text-slate-300 mb-8 max-w-xl mx-auto">
              주소지만 입력하면 AI가 1차적인 입지 분석과 개발 가능성을 즉시 진단해 드립니다.
              지금 바로 체험해보세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input 
                type="text" 
                placeholder="지번 주소를 입력하세요 (예: 강남구 역삼동 123-45)" 
                className="px-6 py-4 rounded-xl text-slate-900 w-full sm:w-96 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Button size="lg" className="whitespace-nowrap">분석 시작</Button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RealEstateAnalysis;