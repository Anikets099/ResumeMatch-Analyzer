import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrainCircuit, ChevronRight, Sparkles, Target, FileSearch, BarChart3 } from 'lucide-react';
import jobRoles from './data/jobRoles.json';
import ResumeUpload from './components/ResumeUpload';
import Dashboard from './components/Dashboard';
import { processText } from './utils/textProcessor';
import { calculateATSScore } from './utils/atsCalculator';
import { generateSuggestions } from './utils/suggestionEngine';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [step, setStep] = useState('landing');
  const [selectedRole, setSelectedRole] = useState(jobRoles[0]);
  const [analysis, setAnalysis] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const heroRef = useRef(null);

  useEffect(() => {
    if (step === 'landing') {
      const ctx = gsap.context(() => {
        gsap.from('.hero-title', {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power4.out',
        });
        gsap.from('.hero-subtitle', {
          y: 30,
          opacity: 0,
          duration: 1,
          delay: 0.2,
          ease: 'power4.out',
        });
        gsap.from('.hero-cta', {
          y: 20,
          opacity: 0,
          duration: 1,
          delay: 0.4,
          ease: 'power4.out',
        });
        gsap.from('.feature-card', {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.features-grid',
            start: 'top 80%',
          },
        });
      }, heroRef);
      return () => ctx.revert();
    }
  }, [step]);

  const handleAnalyze = (text) => {
    setIsAnalyzing(true);
    
    // Simulate AI processing delay
    setTimeout(() => {
      const processed = processText(text);
      const results = calculateATSScore(processed, selectedRole.requiredSkills);
      const generatedSuggestions = generateSuggestions(results);
      
      setAnalysis(results);
      setSuggestions(generatedSuggestions);
      setIsAnalyzing(false);
      setStep('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
  };

  const renderContent = () => {
    switch (step) {
      case 'results':
        return analysis ? (
          <Dashboard 
            analysis={analysis} 
            suggestions={suggestions} 
            onReset={() => setStep('landing')} 
          />
        ) : null;

      case 'how-it-works':
        return (
          <div className="max-w-4xl mx-auto px-8 py-20">
            <h2 className="text-5xl font-bold font-display mb-12 text-center">How It <span className="gradient-text">Works</span></h2>
            <div className="space-y-12">
              {[
                { step: "01", title: "Upload Resume", desc: "Upload your resume in PDF, DOCX, or plain text format. Our system extracts the content instantly." },
                { step: "02", title: "Choose Your Role", desc: "Select the job role you're applying for to get personalized analysis." },
                { step: "03", title: "AI Analysis", desc: "Our rule-based engine scans for keywords, action verbs, and formatting issues using local datasets." },
                { step: "04", title: "Get Results", desc: "Receive a detailed ATS score, missing skills report, and actionable suggestions to improve your resume." }
              ].map((item, i) => (
                <div key={i} className="flex gap-8 items-start dash-card glass p-8 rounded-3xl">
                  <div className="text-4xl font-bold text-emerald-500/20 font-display">{item.step}</div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                    <p className="text-white/40 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <button onClick={() => setStep('upload')} className="px-10 py-4 rounded-2xl gradient-bg text-white font-bold">Start Now</button>
            </div>
          </div>
        );

      case 'pricing':
        return (
          <div className="max-w-6xl mx-auto px-8 py-20">
            <h2 className="text-5xl font-bold font-display mb-12 text-center">Simple <span className="gradient-text">Pricing</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Free", price: "$0", features: ["3 Analysis / month", "Basic ATS Scoring", "Skill Gap Detection"], cta: "Current Plan", active: false },
                { name: "Pro", price: "$19", features: ["Unlimited Analysis", "Advanced Suggestions", "Priority Support", "PDF Export"], cta: "Upgrade to Pro", active: true },
                { name: "Team", price: "$49", features: ["Everything in Pro", "Team Collaboration", "Custom Benchmarks", "API Access"], cta: "Contact Sales", active: false }
              ].map((plan, i) => (
                <div key={i} className={`dash-card glass p-8 rounded-3xl flex flex-col ${plan.active ? 'border-emerald-500/50 scale-105' : ''}`}>
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold mb-6">{plan.price}<span className="text-sm text-white/40 font-normal">/mo</span></div>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {plan.features.map((f, j) => (
                      <li key={j} className="text-sm text-white/60 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-emerald-500" /> {f}
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3 rounded-xl font-bold transition-all ${plan.active ? 'gradient-bg text-white' : 'bg-white/5 hover:bg-white/10 text-white'}`}>
                    {plan.cta}
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'enterprise':
        return (
          <div className="max-w-4xl mx-auto px-8 py-20 text-center">
            <div className="w-20 h-20 rounded-3xl gradient-bg flex items-center justify-center mx-auto mb-8">
              <BrainCircuit className="text-white w-12 h-12" />
            </div>
            <h2 className="text-5xl font-bold font-display mb-6">ResuMatch for <span className="gradient-text">Enterprise</span></h2>
            <p className="text-xl text-white/40 mb-12 leading-relaxed">
              Scale your hiring process with our custom AI solutions. 
              Built for high-volume recruitment teams and HR tech platforms.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-12">
              {[
                "Custom Skill Ontologies",
                "White-label Integration",
                "Bulk Resume Processing",
                "Advanced Analytics Dashboard",
                "Dedicated Account Manager",
                "SLA & Priority Support"
              ].map((item, i) => (
                <div key={i} className="glass p-4 rounded-xl flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-emerald-500" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
            <button className="px-10 py-4 rounded-2xl gradient-bg text-white font-bold text-lg">Contact Sales Team</button>
          </div>
        );

      case 'upload':
        return (
          <main className="max-w-4xl mx-auto px-8 py-12">
            {isAnalyzing ? (
              <div className="flex flex-col items-center justify-center py-32">
                <div className="relative w-24 h-24 mb-8">
                  <div className="absolute inset-0 border-4 border-emerald-500/20 rounded-full" />
                  <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                  <BrainCircuit className="absolute inset-0 m-auto w-10 h-10 text-emerald-500" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Analyzing Resume...</h2>
                <p className="text-white/40">Our rule-based engine is processing your data</p>
              </div>
            ) : (
              <div className="space-y-12">
                <div className="text-center">
                  <h2 className="text-4xl font-bold font-display mb-4">Choose Your Role</h2>
                  <p className="text-white/40 mb-8">Select the job role you're applying for to get personalized analysis.</p>
                  <div className="flex flex-wrap justify-center gap-3">
                    {jobRoles.map((role) => (
                      <button
                        key={role.id}
                        onClick={() => setSelectedRole(role)}
                        className={`px-6 py-3 rounded-2xl text-sm font-bold transition-all ${
                          selectedRole.id === role.id 
                            ? 'gradient-bg text-white shadow-lg shadow-emerald-500/20' 
                            : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'
                        }`}
                      >
                        {role.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-8 border-t border-white/5">
                  <ResumeUpload onUpload={handleAnalyze} />
                </div>
              </div>
            )}
          </main>
        );

      default:
        return (
          <main ref={heroRef}>
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 px-4 text-center overflow-hidden">
              <div className="max-w-4xl mx-auto">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-emerald-400 uppercase tracking-widest mb-8">
                  <Sparkles className="w-3 h-3" />
                  Next-Gen ATS Analysis
                </div>
                <h1 className="hero-title text-6xl md:text-8xl font-bold font-display leading-[1.1] mb-8">
                  Optimize Your Resume for <span className="gradient-text">Success</span>
                </h1>
                <p className="hero-subtitle text-lg md:text-xl text-white/40 max-w-2xl mx-auto mb-12 leading-relaxed">
                  Our rule-based AI engine analyzes your resume against industry standards, 
                  detecting missing skills and providing actionable improvements in seconds.
                </p>
                <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button 
                    onClick={() => setStep('upload')}
                    className="w-full sm:w-auto px-10 py-4 rounded-2xl gradient-bg text-white font-bold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-xl shadow-emerald-500/20"
                  >
                    Analyze My Resume <ChevronRight className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => setStep('how-it-works')}
                    className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 transition-all"
                  >
                    View Sample
                  </button>
                </div>
              </div>
            </section>

            {/* Features Grid */}
            <section className="max-w-7xl mx-auto px-8 py-24">
              <div className="features-grid grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="feature-card glass rounded-3xl p-8 glass-hover">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6">
                    <Target className="text-emerald-400 w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">ATS Scoring</h3>
                  <p className="text-white/40 leading-relaxed">
                    Get a comprehensive score based on keyword matching, formatting, and content density.
                  </p>
                </div>
                <div className="feature-card glass rounded-3xl p-8 glass-hover">
                  <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6">
                    <FileSearch className="text-blue-400 w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Skill Gap Analysis</h3>
                  <p className="text-white/40 leading-relaxed">
                    Identify exactly which technical and soft skills are missing from your profile for specific roles.
                  </p>
                </div>
                <div className="feature-card glass rounded-3xl p-8 glass-hover">
                  <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6">
                    <BarChart3 className="text-purple-400 w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Smart Suggestions</h3>
                  <p className="text-white/40 leading-relaxed">
                    Receive dynamic, actionable advice to improve your resume's impact and readability.
                  </p>
                </div>
              </div>
            </section>
          </main>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] selection:bg-emerald-500/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setStep('landing')}>
          <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <BrainCircuit className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold font-display tracking-tight">ResuMatch <span className="text-emerald-500">AI</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
          <button onClick={() => setStep('how-it-works')} className="hover:text-white transition-colors">How it works</button>
          <button onClick={() => setStep('pricing')} className="hover:text-white transition-colors">Pricing</button>
          <button onClick={() => setStep('enterprise')} className="hover:text-white transition-colors">Enterprise</button>
        </div>
        <button 
          onClick={() => setStep('upload')}
          className="px-6 py-2.5 rounded-full bg-white text-black text-sm font-bold hover:bg-white/90 transition-all"
        >
          Get Started
        </button>
      </nav>

      {renderContent()}

      {/* Footer */}
      <footer className="py-12 px-8 border-t border-white/5 text-center">
        <p className="text-white/20 text-sm">© 2026 ResuMatch AI. Built for the future of hiring.</p>
      </footer>
    </div>
  );
}
