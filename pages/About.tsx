import React from 'react';
import { Target, Users, Cpu } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-20">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">We Open the World with AI</h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            우리는 기술을 통해 더 나은 세상을 만듭니다.<br/>
            복잡한 데이터를 명쾌한 인사이트로 바꾸고, 비효율적인 프로세스를 자동화하여
            고객의 비즈니스 가치를 극대화하는 것이 우리의 미션입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Vision</h3>
            <p className="text-slate-600">누구나 쉽게 고도화된 데이터 기술을 활용하여 부의 기회를 창출하는 세상</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">People</h3>
            <p className="text-slate-600">부동산 전문가, 풀스택 개발자, 데이터 사이언티스트가 모여 최상의 시너지를 냅니다.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Cpu className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Tech</h3>
            <p className="text-slate-600">Google Gemini, Big Data Processing, React & Node.js 등 최신 기술 스택 보유</p>
          </div>
        </div>

        <div className="bg-slate-50 rounded-3xl p-12 border border-slate-100">
          <h2 className="text-2xl font-bold mb-8 text-center">History</h2>
          <div className="space-y-8 max-w-2xl mx-auto">
            <div className="flex">
              <div className="w-24 font-bold text-blue-600 flex-shrink-0">2024.03</div>
              <div className="text-slate-700">AI 부동산 분석 솔루션 'LandSight' 베타 오픈</div>
            </div>
            <div className="flex">
              <div className="w-24 font-bold text-blue-600 flex-shrink-0">2023.11</div>
              <div className="text-slate-700">유튜브 알고리즘 분석 서비스 런칭 및 100개 채널 컨설팅</div>
            </div>
             <div className="flex">
              <div className="w-24 font-bold text-blue-600 flex-shrink-0">2023.05</div>
              <div className="text-slate-700">법인 설립 및 시드 투자 유치</div>
            </div>
             <div className="flex">
              <div className="w-24 font-bold text-blue-600 flex-shrink-0">2023.01</div>
              <div className="text-slate-700">핵심 팀 결성 (부동산/개발/마케팅 전문가 그룹)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;