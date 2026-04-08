import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CheckCircle2, AlertCircle, TrendingUp, Award, Zap, FileText } from 'lucide-react';
import ScoreMeter from './ScoreMeter';

const Dashboard = ({ analysis, suggestions, onReset }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.dash-card', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.from('.progress-bar-inner', {
        width: 0,
        duration: 1.5,
        ease: 'power3.out',
        delay: 0.5,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h2 className="text-4xl font-bold font-display mb-2">Analysis Results</h2>
          <p className="text-white/40">Deep dive into your resume's performance</p>
        </div>
        <button
          onClick={onReset}
          className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all text-sm font-medium"
        >
          New Analysis
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Score Card */}
        <div className="dash-card glass rounded-3xl p-8 flex flex-col items-center justify-center">
          <ScoreMeter score={analysis.score} />
          <div className="mt-6 text-center">
            <p className="text-sm text-white/40 uppercase tracking-widest mb-2">Overall Strength</p>
            <div className={`text-xl font-bold ${analysis.score > 70 ? 'text-emerald-400' : 'text-amber-400'}`}>
              {analysis.score > 80 ? 'Exceptional' : analysis.score > 60 ? 'Strong' : 'Needs Work'}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="dash-card glass rounded-3xl p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-blue-500/10">
                <TrendingUp className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="font-bold text-lg">Metrics</h3>
            </div>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white/60">Keyword Match</span>
                  <span className="font-bold">{Math.round(analysis.matchScore)}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="progress-bar-inner h-full bg-blue-500" 
                    style={{ width: `${analysis.matchScore}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white/60">Action Verbs</span>
                  <span className="font-bold">{Math.round(analysis.verbScore)}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="progress-bar-inner h-full bg-emerald-500" 
                    style={{ width: `${analysis.verbScore}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white/60">Section Optimization</span>
                  <span className="font-bold">{Math.round(analysis.sectionScore)}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="progress-bar-inner h-full bg-purple-500" 
                    style={{ width: `${analysis.sectionScore}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="dash-card glass rounded-3xl p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-amber-500/10">
                <Zap className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="font-bold text-lg">Quick Stats</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="text-2xl font-bold mb-1">{analysis.details.wordCount}</div>
                <div className="text-xs text-white/40 uppercase tracking-wider">Words</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="text-2xl font-bold mb-1">{analysis.details.skillCount}</div>
                <div className="text-xs text-white/40 uppercase tracking-wider">Skills Found</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="text-2xl font-bold mb-1">{analysis.details.verbCount}</div>
                <div className="text-xs text-white/40 uppercase tracking-wider">Action Verbs</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="text-2xl font-bold mb-1">{Math.round(analysis.skillDensity)}%</div>
                <div className="text-xs text-white/40 uppercase tracking-wider">Skill Density</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Missing Skills */}
        <div className="dash-card glass rounded-3xl p-8">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <AlertCircle className="text-amber-400" />
            Missing Skills
          </h3>
          <div className="space-y-6">
            {analysis.missingSkills.critical.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-red-400 uppercase tracking-widest mb-3">Critical Missing</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.missingSkills.critical.map(skill => (
                    <span key={skill} className="px-3 py-1 rounded-lg bg-red-500/10 border border-red-500/20 text-xs font-medium text-red-400">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {analysis.missingSkills.recommended.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-3">Recommended</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.missingSkills.recommended.map(skill => (
                    <span key={skill} className="px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs font-medium text-amber-400">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {analysis.matchedSkills.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-3">Matched Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.matchedSkills.map(skill => (
                    <span key={skill} className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-400">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Suggestions */}
        <div className="dash-card glass rounded-3xl p-8">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Zap className="text-blue-400" />
            AI Suggestions
          </h3>
          <div className="space-y-4">
            {suggestions.map((suggestion, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex gap-4">
                <div className={`mt-1 shrink-0 ${
                  suggestion.type === 'improvement' ? 'text-blue-400' : 
                  suggestion.type === 'warning' ? 'text-amber-400' : 'text-emerald-400'
                }`}>
                  {suggestion.type === 'improvement' ? <TrendingUp className="w-5 h-5" /> : 
                   suggestion.type === 'warning' ? <AlertCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
                </div>
                <div>
                  <p className="text-sm text-white/80 leading-relaxed">{suggestion.message}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${
                      suggestion.impact === 'high' ? 'bg-red-500/20 text-red-400' :
                      suggestion.impact === 'medium' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {suggestion.impact} Impact
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
