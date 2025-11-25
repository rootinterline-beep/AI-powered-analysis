import { Building2, Code2, Youtube, Users, BarChart3, Globe2 } from 'lucide-react';
import { NavItem, ServiceItem, Testimonial } from './types';

export const APP_NAME = "AI Open World";

export const NAV_ITEMS: NavItem[] = [
  { label: '홈', path: '/' },
  { label: '부동산 AI 분석', path: '/real-estate-analysis' },
  { label: '솔루션', path: '/solutions' },
  { label: '회사 소개', path: '/about' },
  { label: '문의하기', path: '/contact' },
];

export const IMAGES = {
  HERO: "https://loremflickr.com/1600/900/smartcity,technology",
  REAL_ESTATE: "https://loremflickr.com/1600/900/architecture,blueprint",
  DEV: "https://loremflickr.com/1600/900/coding,monitor",
  MEDIA: "https://loremflickr.com/1600/900/youtube,studio",
};

export const SERVICES: ServiceItem[] = [
  {
    title: "부동산 AI 분석",
    description: "빅데이터 기반으로 개발 타당성과 투자 가치를 정밀하게 예측합니다.",
    icon: Building2,
    link: "/real-estate-analysis"
  },
  {
    title: "IT 프로그램 개발",
    description: "업무 자동화 봇과 맞춤형 소프트웨어로 비즈니스 효율을 극대화합니다.",
    icon: Code2,
    link: "/solutions"
  },
  {
    title: "유튜브/미디어 성장",
    description: "AI 알고리즘 분석을 통해 채널 성장 전략과 콘텐츠 최적화를 제공합니다.",
    icon: Youtube,
    link: "/solutions"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "김민수",
    role: "부동산 시행사 대표",
    company: "미래 개발",
    content: "기존의 감에 의존하던 분석과는 차원이 다릅니다. AI 예측 데이터 덕분에 리스크를 20% 이상 줄일 수 있었습니다.",
    rating: 5
  },
  {
    name: "이영희",
    role: "크리에이터",
    company: "Tech Reviewer",
    content: "유튜브 알고리즘 분석 서비스 이용 후 구독자가 3개월 만에 2배로 증가했습니다. 정말 놀라운 경험입니다.",
    rating: 5
  },
  {
    name: "박준형",
    role: "CEO",
    company: "J&H Logistics",
    content: "업무 자동화 프로그램 도입으로 직원들의 단순 반복 업무가 사라지고 창의적인 일에 집중할 수 있게 되었습니다.",
    rating: 5
  }
];