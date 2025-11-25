import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, BarChart, CheckCircle2, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Button from '../components/Button';
import { SERVICES, TESTIMONIALS, IMAGES } from '../constants';

const data = [
  { name: 'Jan', value: 3000 },
  { name: 'Feb', value: 4500 },
  { name: 'Mar', value: 3800 },
  { name: 'Apr', value: 6000 },
  { name: 'May', value: 5200 },
  { name: 'Jun', value: 7800 },
  { name: 'Jul', value: 9000 },
];

const MainPage: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-slate-900/40 z-10" />
            <img 
              src={IMAGES.HERO} 
              alt="Background" 
              className="w-full h-full object-cover opacity-50"
            />
        </div>
        <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="max-w-3xl">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm font-medium mb-6 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-blue-400 mr-2 animate-pulse"></span>
              AI 기반 통합 비즈니스 솔루션
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white tracking-tight mb-6 leading-tight">
              데이터로 투시하고,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                기술로 혁신하다.
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed">
              부동산 투자의 불확실성을 데이터로 해결하고, 반복적인 업무는 기술로 자동화하세요.
              여러분의 비즈니스와 자산 가치를 AI 기술로 극대화해 드립니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
              <Link to="/contact">
                <Button size="lg" className="w-full sm:w-auto">
                  AI 무료 진단 신청하기 <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/solutions">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-slate-600 text-slate-200 hover:text-white hover:border-white">
                  서비스 더 알아보기
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">3대 핵심 솔루션</h2>
            <p className="text-slate-600">
              복잡한 문제를 AI 기술로 단순하고 명확하게 해결합니다.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-blue-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Icon className="w-24 h-24 text-blue-600" />
                  </div>
                  <div className="bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                    <Icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                  <Link to={service.link} className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700">
                    자세히 보기 <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Data Proof Section */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-sm font-medium mb-6">
                <TrendingUp className="w-4 h-4 mr-2" />
                압도적인 성과
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                데이터는 거짓말을<br />하지 않습니다.
              </h2>
              <p className="text-slate-400 mb-8 text-lg">
                AI 분석 시스템 도입 후 고객들의 평균 투자 수익률과 업무 효율성은 비약적으로 상승했습니다.
                직관이 아닌 데이터에 기반한 의사결정이 만드는 차이를 확인하세요.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "부동산 투자 리스크 35% 감소",
                  "업무 처리 속도 400% 향상",
                  "유튜브 채널 성장 속도 2.5배 가속"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/real-estate-analysis">
                <Button variant="primary">성과 데이터 자세히 보기</Button>
              </Link>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold">고객 성장 지표</h3>
                  <p className="text-sm text-slate-400">AI 솔루션 도입 전후 비교</p>
                </div>
                <BarChart className="text-blue-500 w-6 h-6" />
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                      itemStyle={{ color: '#60a5fa' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#3B82F6" fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">고객 성공 사례</h2>
            <p className="text-slate-600">이미 많은 분들이 AI Open World와 함께 성공을 경험하고 있습니다.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                <div className="flex items-center mb-4 text-amber-400">
                  {[...Array(t.rating)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-700 italic mb-6">"{t.content}"</p>
                <div>
                  <div className="font-bold text-slate-900">{t.name}</div>
                  <div className="text-sm text-slate-500">{t.role}, {t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">지금 바로 데이터 기반 혁신을 시작하세요</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            망설이는 시간에도 데이터는 변화하고 있습니다. <br/>
            AI 무료 진단을 통해 당신의 비즈니스 잠재력을 확인해보세요.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 shadow-xl border-none">
              AI 무료 진단 신청하기
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default MainPage;