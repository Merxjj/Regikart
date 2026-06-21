import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Star, Users, Check, FileCheck } from 'lucide-react';

export default function Hero({ onGetStarted }) {
  const trustMetrics = [
    { title: '5,000+ Businesses', desc: 'Registered and compliance-ready', icon: Users },
    { title: '98% Satisfaction', desc: 'Rating across Google reviews', icon: Star },
    { title: '10+ Years Experience', desc: 'Managed by veteran CA partners', icon: ShieldCheck }
  ];

  return (
    <div className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-page-bg">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-primary-green/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-green-bg border border-primary-green/20 text-xs font-semibold text-primary-green">
              <Sparkles className="h-3.5 w-3.5" /> India's Premium Compliance Platform
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary-text leading-[1.1]">
              Launch & Manage <br />
              Your Business <span className="text-primary-green">Success</span>
            </h1>

            {/* Subheading */}
            <p className="text-secondary-text text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              We handle company registration, automated GST returns, tax filings, and legal compliance. Professional CAs at transparent fixed pricing. Achieve total peace of mind.
            </p>

            {/* Social Proof Above the fold */}
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-800">
                    {['A', 'S', 'V', 'K'][i]}
                  </div>
                ))}
              </div>
              <div className="text-left text-xs">
                <div className="flex gap-0.5 text-warning">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-secondary-text mt-0.5">Approved by 5000+ founders across India</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onGetStarted}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-sm font-semibold text-white bg-primary-green hover:bg-dark-green shadow-xl shadow-primary-green/10 transition-all duration-300 cursor-pointer"
              >
                Register GST Online <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-sm font-semibold text-primary-green hover:text-white border-2 border-primary-green bg-white hover:bg-primary-green transition-all duration-300 shadow-sm"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Journey Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[420px] rounded-3xl border border-borders bg-white p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-light-green-bg rounded-bl-full pointer-events-none" />
              
              <h3 className="font-display font-bold text-sm text-primary-text mb-6">Regikart Digital Compliance Journey</h3>
              
              {/* Vertical steps representing the automated product flow */}
              <div className="space-y-6 relative">
                <div className="absolute left-[17px] top-2 bottom-2 w-0.5 bg-slate-100" />

                <div className="flex gap-4 items-start relative">
                  <div className="h-9 w-9 rounded-full bg-light-green-bg text-primary-green border border-primary-green/20 flex items-center justify-center shrink-0">
                    <FileCheck className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-primary-text">1. Fast Document Upload</h4>
                    <p className="text-[11px] text-secondary-text mt-0.5">Upload PAN, Aadhaar and bills securely</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start relative">
                  <div className="h-9 w-9 rounded-full bg-light-green-bg text-primary-green border border-primary-green/20 flex items-center justify-center shrink-0">
                    <Users className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-primary-text">2. CA Audited Drafting</h4>
                    <p className="text-[11px] text-secondary-text mt-0.5">Qualified experts complete HSN mapping</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start relative">
                  <div className="h-9 w-9 rounded-full bg-primary-green text-white flex items-center justify-center shrink-0 shadow-md shadow-primary-green/20">
                    <Check className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-primary-text flex items-center gap-1.5">
                      3. Live Certification
                      <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase bg-light-green-bg text-primary-green">Active</span>
                    </h4>
                    <p className="text-[11px] text-secondary-text mt-0.5">GSTIN approved & ready to download</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-borders mt-6 pt-4 flex items-center justify-between text-xs text-secondary-text">
                <span>Avg. process time: <strong className="text-primary-text">5 Days</strong></span>
                <span className="text-primary-green font-semibold">100% Guaranteed Filing</span>
              </div>
            </div>
          </div>

        </div>

        {/* Visual Cards representing Trust Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 md:mt-24 border-t border-borders/80 pt-12">
          {trustMetrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div key={idx} className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-borders shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3 rounded-xl bg-light-green-bg text-primary-green">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-primary-text">{metric.title}</h4>
                  <p className="text-xs text-secondary-text mt-0.5 leading-relaxed">{metric.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
