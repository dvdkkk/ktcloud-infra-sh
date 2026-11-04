import React, { useRef, useState, useEffect } from 'react';
import { GraduationCap, Briefcase, Building, BookOpen, Star, Award, CheckCircle2 } from 'lucide-react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const Reveal: React.FC<RevealProps> = ({ children, className = "", delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export const InstructorSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  const satisfactionScores = [
    { label: '전반적 만족도', score: '4.9', highlight: true },
    { label: '훈련내용', score: '4.9' },
    { label: '훈련교사', score: '5.0' },
    { label: '훈련방법', score: '4.8' },
    { label: '시설장비', score: '4.6' },
    { label: '행정서비스', score: '4.9' },
    { label: '취업지원', score: '4.7' },
  ];

  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden border-t border-zinc-900">
      <div className="container mx-auto px-4 relative z-10">
        <Reveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-red-600 mb-4">
              <GraduationCap size={14} />
              <span className="text-xs font-bold tracking-wide uppercase">Instructor</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
              탄탄한 기술과<br />
              <span className="text-red-600">경험을 지닌 전문 강사</span>
            </h2>
          </div>
        </Reveal>

        <div className="max-w-5xl mx-auto bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl">
          {/* Header Profile */}
          <div className="text-center mb-8">
            <div className="relative w-36 h-36 mx-auto mb-5 rounded-full overflow-hidden border-2 border-red-600/60 bg-zinc-800 shadow-xl flex items-center justify-center">
              {!imgError ? (
                <img
                  src="https://postfiles.pstatic.net/MjAyNjExMDRfMjY5/MDAxNzkzNzc5Mjc2OTQ3.MuwfYeZHqUVquWbTvZbKnDiYzBZ-mBkpj6Dqpqg7bzog.hZ-Jv7Zq0kX_3f2zNsrOP4BTzWOwr2_7rikik4uuStsg.PNG/kbt_teacher1.png?type=w966"
                  alt="김범택 강사 사진"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-zinc-400 p-2 text-center">
                  <GraduationCap size={44} className="text-red-500 mb-1" />
                  <span className="text-xs font-bold text-zinc-300">김범택 강사</span>
                </div>
              )}
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-white flex items-center justify-center gap-2">
              김범택 <span className="text-red-500 font-bold text-lg">| 강사</span>
            </h3>
            <p className="text-zinc-300 font-medium text-sm md:text-base mt-2">
              클라우드 구축 및 컨설팅 전문가
            </p>
          </div>
          
          {/* Skill Badges */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {['클라우드 엔지니어링', '보안', '가상화', '인공지능'].map(skill => (
              <span key={skill} className="bg-zinc-800/90 text-zinc-200 border border-zinc-700/60 px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold">
                {skill}
              </span>
            ))}
          </div>

          {/* 고용24 수강 만족도 평가 카드 */}
          <div className="mb-12 bg-gradient-to-br from-zinc-900 to-zinc-950 border border-red-900/40 rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/80 pb-5 mb-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/70 border border-blue-800/60 text-blue-400 text-xs font-bold tracking-wide">
                  <Award size={14} className="text-blue-400" />
                  <span>고용24 공식 평가</span>
                </div>
                <span className="text-xs text-zinc-400 font-medium">수강생 훈련이수자 평가결과</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm text-zinc-300">
                <span className="text-zinc-400">
                  총 수강인원 <strong className="text-white font-bold">26명</strong>
                </span>
                <span className="text-zinc-600">|</span>
                <span className="text-zinc-400">
                  평가 참여인원 <strong className="text-white font-bold">23명</strong>
                </span>
                <span className="text-zinc-600">|</span>
                <span className="text-zinc-400">
                  평가 참여율 <strong className="text-emerald-400 font-bold">88.5%</strong>
                </span>
              </div>
            </div>

            {/* 평균 만족도 하이라이트 배너 */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-950/80 rounded-xl p-4 md:p-5 border border-zinc-800/80 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center shrink-0">
                  <Star className="text-red-500 fill-red-500" size={24} />
                </div>
                <div>
                  <p className="text-xs text-zinc-400 font-medium">HRD-Net / 고용24 훈련생 종합 평점</p>
                  <p className="text-lg md:text-xl font-black text-white">
                    총 수강 인원은 26명이며, 평균만족도는 <span className="text-red-500">4.9점</span>입니다.
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-3xl md:text-4xl font-black text-red-500">4.9</span>
                <span className="text-zinc-500 text-sm font-semibold"> / 5.0</span>
              </div>
            </div>

            {/* 항목별 만족도 표 / 그리드 */}
            <div>
              <p className="text-xs font-bold text-zinc-400 mb-3 uppercase tracking-wider">세부 평가 항목별 평점</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
                {satisfactionScores.map(item => (
                  <div
                    key={item.label}
                    className={`rounded-xl p-3 text-center border transition-all ${
                      item.highlight
                        ? 'bg-red-950/40 border-red-800/60 shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                        : 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    <div className="text-[11px] md:text-xs text-zinc-400 font-medium mb-1 truncate">
                      {item.label}
                    </div>
                    <div
                      className={`text-lg md:text-xl font-black flex items-center justify-center gap-0.5 ${
                        item.highlight ? 'text-red-400' : 'text-white'
                      }`}
                    >
                      {item.score}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Detailed Experience Grid */}
          <div className="grid md:grid-cols-3 gap-6 border-t border-zinc-800 pt-10">
            {/* 주요경력 */}
            <div className="bg-zinc-950/40 p-6 rounded-2xl border border-zinc-800/80">
              <h4 className="text-base md:text-lg font-bold text-white mb-4 flex items-center gap-2 border-b border-zinc-800 pb-3">
                <Briefcase size={18} className="text-red-500" />
                주요경력
              </h4>
              <div className="space-y-4 text-sm">
                <div>
                  <span className="inline-block bg-red-950/80 text-red-400 font-bold text-xs px-2 py-0.5 rounded border border-red-800/40 mb-2">현재 (現)</span>
                  <ul className="space-y-1.5 text-zinc-300 text-xs md:text-sm">
                    <li className="flex items-start gap-1.5">
                      <span className="text-red-500 font-bold">·</span>
                      <span>(現) kt Cloud 클라우드 인프라 전임강의</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-red-500 font-bold">·</span>
                      <span>(現) 클라우드분야 컨설팅 및 구축강의 프리랜서</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <span className="inline-block bg-zinc-800 text-zinc-400 font-bold text-xs px-2 py-0.5 rounded mb-2">이전 (前)</span>
                  <ul className="space-y-1.5 text-zinc-400 text-xs md:text-sm leading-relaxed">
                    <li className="flex items-start gap-1.5">
                      <span className="text-zinc-500 font-bold">·</span>
                      <span>(前) kt Cloud 클라우드 인프라 전임강의 (1회차, 4회차)</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-zinc-500 font-bold">·</span>
                      <span>(前) 하니웰 코리아 네트워크 보안 구축 및 운영</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-zinc-500 font-bold">·</span>
                      <span>(前) 시스코코리아 무선라우터 개발 및 최적화</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-zinc-500 font-bold">·</span>
                      <span>(前) 글로벌널리지 네트워크㈜ 네트워크, 서버, 가상화</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 기업 & 대학 강의 */}
            <div className="bg-zinc-950/40 p-6 rounded-2xl border border-zinc-800/80">
              <h4 className="text-base md:text-lg font-bold text-white mb-4 flex items-center gap-2 border-b border-zinc-800 pb-3">
                <Building size={18} className="text-red-500" />
                기업 & 대학 강의
              </h4>
              <div className="space-y-4 text-xs md:text-sm">
                <div>
                  <p className="font-bold text-zinc-200 mb-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    기업 강의
                  </p>
                  <ul className="space-y-1 text-zinc-300">
                    <li className="flex items-start gap-1.5">
                      <span className="text-red-500 font-bold">·</span>
                      <span>[KaKao] Kakao 클라우드 엔지니어링 과정</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-red-500 font-bold">·</span>
                      <span>[신세계아이엔씨] 클라우드 강의</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-red-500 font-bold">·</span>
                      <span>[CJ올리브네트웍스] 클라우드 강의</span>
                    </li>
                    <li className="flex items-start gap-1.5 text-zinc-400">
                      <span className="text-zinc-500 font-bold">·</span>
                      <span>AWS, 컨테이너, 쿠버네티스 강의</span>
                    </li>
                  </ul>
                </div>
                <div className="border-t border-zinc-800/80 pt-3">
                  <p className="font-bold text-zinc-200 mb-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    대학 강의
                  </p>
                  <p className="text-zinc-300 leading-relaxed font-medium">
                    강원대, 계명대, 전남대, 경기대, 아주대, 성균관대 등
                  </p>
                  <p className="text-zinc-400 text-xs mt-0.5">클라우드 전문 강의</p>
                </div>
              </div>
            </div>

            {/* 강의 경력 */}
            <div className="bg-zinc-950/40 p-6 rounded-2xl border border-zinc-800/80">
              <h4 className="text-base md:text-lg font-bold text-white mb-4 flex items-center gap-2 border-b border-zinc-800 pb-3">
                <BookOpen size={18} className="text-red-500" />
                강의 경력
              </h4>
              <ul className="space-y-2.5 text-xs md:text-sm text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-red-500 shrink-0 mt-0.5" />
                  <span>[IITP 혁신성장 인재 양성사업] 클라우드 강의</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-red-500 shrink-0 mt-0.5" />
                  <span>[한국폴리텍대학] 하이테크 프로젝트 진행</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-red-500 shrink-0 mt-0.5" />
                  <span>K-Software Empowerment BootCamp(KSEB)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-red-500 shrink-0 mt-0.5" />
                  <span>AWS 클라우드엔지니어링</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-red-500 shrink-0 mt-0.5" />
                  <span>SK텔레콤, 신한 등 기업 재직자 강의</span>
                </li>
                <li className="flex items-start gap-2 text-zinc-400">
                  <span className="text-red-500 font-bold ml-0.5">·</span>
                  <span>이외 다수 클라우드, 보안 관련 강의</span>
                </li>
              </ul>
            </div>
          </div>

          <p className="text-zinc-500 text-xs mt-8 text-center">
            ※ 운영상의 이유로 강사가 변경될 수 있습니다.
          </p>
        </div>
      </div>
    </section>
  );
};
