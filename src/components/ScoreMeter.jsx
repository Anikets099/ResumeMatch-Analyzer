import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const ScoreMeter = ({ score }) => {
  const circleRef = useRef(null);
  const textRef = useRef(null);
  const countRef = useRef({ val: 0 });

  useEffect(() => {
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (score / 100) * circumference;

    gsap.to(circleRef.current, {
      strokeDashoffset: offset,
      duration: 2,
      ease: 'power3.out',
    });

    gsap.to(countRef.current, {
      val: score,
      duration: 2,
      ease: 'power3.out',
      onUpdate: () => {
        if (textRef.current) {
          textRef.current.innerText = Math.round(countRef.current.val).toString();
        }
      },
    });
  }, [score]);

  return (
    <div className="relative flex items-center justify-center w-48 h-48">
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="96"
          cy="96"
          r="45"
          fill="transparent"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="8"
          className="w-full h-full"
        />
        <circle
          ref={circleRef}
          cx="96"
          cy="96"
          r="45"
          fill="transparent"
          stroke="url(#scoreGradient)"
          strokeWidth="8"
          strokeDasharray={2 * Math.PI * 45}
          strokeDashoffset={2 * Math.PI * 45}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute flex flex-col items-center">
        <div ref={textRef} className="text-5xl font-bold font-display">0</div>
        <div className="text-xs uppercase tracking-widest text-white/40 font-medium">ATS Score</div>
      </div>
    </div>
  );
};

export default ScoreMeter;
