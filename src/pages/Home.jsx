import React, { useState } from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import { ArrowRight, ShieldCheck, Zap, Users, CreditCard, Lock, Clock, MapPin, Send, HelpCircle } from 'lucide-react';

export default function Home({ setCurrentPage }) {
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteForm, setQuoteForm] = useState({ name: '', phone: '', email: '', service: 'GST Registration / Filing', city: 'Kolkata' });

  const whyChooseUs = [
    {
      title: 'Qualified CAs Only',
      description: 'Your applications are prepared, audited, and submitted by qualified Chartered Accountants.',
      icon: Users,
    },
    {
      title: 'Fixed Transparent Fees',
      description: 'We charge zero hidden fees. What you see is what you pay, including all government charges.',
      icon: CreditCard,
    },
    {
      title: 'Fast Digital Vault',
      description: 'Secure 100% digital onboarding with 256-bit encryption for all legal docs.',
      icon: Lock,
    },
    {
      title: 'Automated Status Track',
      description: 'Real-time alerts via email/WhatsApp on your application status directly from MCA & GST portal.',
      icon: Zap,
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Submit Details',
      description: 'Upload basic documents (PAN, Aadhaar, electricity bill) through our secure form.',
    },
    {
      step: '02',
      title: 'CA Review',
      description: 'A dedicated Chartered Accountant audits your papers and files the portal request.',
    },
    {
      step: '03',
      title: 'Get Certificate',
      description: 'Your registered GSTIN / Incorporation papers are delivered straight to your inbox.',
    },
  ];

  const homeTestimonials = [
    {
      name: 'Ananya Sharma',
      role: 'Founder, ZestStudio',
      text: 'Regikart made our private limited setup completely painless. The entire setup was finished in 8 days flat. Highly recommend!',
    },
    {
      name: 'Rohan Deshmukh',
      role: 'CEO, E-Kart Logistics',
      text: 'GST registration was completed and approved within 4 days. Transparent pricing and prompt response from the CA.',
    },
    {
      name: 'Vikram Aditya',
      role: 'Founder, CloudSaaS',
      text: 'Their Virtual CFO and monthly ROC filings save us hours of work every week. Perfect compliance stack for tech startups.',
    },
  ];

  const homeFAQs = [
    {
      question: 'What is Regikart?',
      answer: 'Regikart is an online platform that partners with qualified Chartered Accountants and Company Secretaries to offer company registration, GST registration, tax filing, and corporate compliance services across India.',
    },
    {
      question: 'Will a qualified professional handle my files?',
      answer: 'Yes, absolutely. All business filings, company formations, and audits are audited and submitted by verified Chartered Accountants (CAs) and legal experts.',
    },
    {
      question: 'How long does company registration take?',
      answer: 'Private Limited company registration typically takes about 7 to 10 working days, depending on government processing speeds and approval of name availability.',
    },
    {
      question: 'Are government fees included in the price?',
      answer: 'No, government fees vary based on your state and authorized capital. We list the exact CA service fee separately, and government fees are charged at actuals with receipt transparency.',
    },
  ];

  const handleGetStarted = (tag) => {
    if (tag === 'gst' || tag === 'gst-filing') {
      setCurrentPage('gst');
    } else {
      setCurrentPage('gst');
    }
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    if (quoteForm.name && quoteForm.phone) {
      setQuoteSubmitted(true);
    }
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      {/* Hero */}
      <Hero onGetStarted={() => setCurrentPage('gst')} />

      {/* Trust Portals Badge Bar */}
      <div className="bg-white border-y border-[#E2E8F0] py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-[11px] font-bold text-[#475569] uppercase tracking-widest">
            We file across India's key compliance portals
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-xs font-semibold text-[#0F172A]">
            <span className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-100">ICAI Member Firm</span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-100">MCA / ROC Portal</span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-100">GSTN System</span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-100">Income Tax Dept</span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-100">MSME / Udyam</span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-100">EPFO & ESIC</span>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <Services onSelectService={handleGetStarted} />

      {/* Get a Free Quote Lead Form Section */}
      <section className="py-20 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-green-bg border border-[#0F9D58]/20 text-xs font-semibold text-[#0F9D58]">
                <Clock className="h-3.5 w-3.5" /> Support Mon–Sat, 9:30 AM–7 PM IST
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
                Get a Free compliance Quote Today
              </h2>
              <p className="text-[#475569] text-sm leading-relaxed">
                Tell us what your business needs. Our Chartered Accountant partners review your details and send a customized legal compliance proposal within business hours.
              </p>

              {/* Office Cities */}
              <div className="space-y-4 pt-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Our Physical Offices</p>
                <div className="grid grid-cols-2 gap-4 text-sm font-semibold text-[#0F172A]">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4.5 w-4.5 text-[#0F9D58]" /> Kolkata (HQ)
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4.5 w-4.5 text-[#0F9D58]" /> New Delhi
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4.5 w-4.5 text-[#0F9D58]" /> Gurugram
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4.5 w-4.5 text-[#0F9D58]" /> Pune
                  </div>
                </div>
              </div>
            </div>

            {/* Quote Form Container */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-[480px] rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 shadow-lg">
                {quoteSubmitted ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="h-16 w-16 rounded-full bg-light-green-bg text-[#0F9D58] flex items-center justify-center mx-auto border border-[#0F9D58]/20">
                      <ShieldCheck className="h-8 w-8" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0F172A]">Proposal Requested!</h3>
                    <p className="text-[#475569] text-sm leading-relaxed">
                      Thank you <strong className="text-[#0F172A]">{quoteForm.name}</strong>. A CA will call you back on <strong className="text-[#0F172A]">{quoteForm.phone}</strong> with a detailed quote shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} className="space-y-4">
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">Request a Quote</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-1.5">Full Name</label>
                        <input
                          type="text"
                          required
                          placeholder="John Doe"
                          value={quoteForm.name}
                          onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] text-xs focus:outline-none focus:border-[#0F9D58] focus:ring-4 focus:ring-[#DFF7EA] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-1.5">Phone / WhatsApp</label>
                        <input
                          type="tel"
                          required
                          placeholder="9876543210"
                          value={quoteForm.phone}
                          onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] text-xs focus:outline-none focus:border-[#0F9D58] focus:ring-4 focus:ring-[#DFF7EA] transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-1.5">Email Address (Optional)</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={quoteForm.email}
                        onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] text-xs focus:outline-none focus:border-[#0F9D58] focus:ring-4 focus:ring-[#DFF7EA] transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-1.5">Service Needed</label>
                        <select
                          value={quoteForm.service}
                          onChange={(e) => setQuoteForm({ ...quoteForm, service: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] text-xs focus:outline-none focus:border-[#0F9D58]"
                        >
                          <option value="GST Registration / Filing">GST Registration / Filing</option>
                          <option value="Accounting & Bookkeeping">Accounting & Bookkeeping</option>
                          <option value="Income Tax / ITR">Income Tax / ITR</option>
                          <option value="Payroll">Payroll</option>
                          <option value="ROC / MCA Compliance">ROC / MCA Compliance</option>
                          <option value="Business Registration">Business Registration</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-1.5">City</label>
                        <select
                          value={quoteForm.city}
                          onChange={(e) => setQuoteForm({ ...quoteForm, city: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] text-xs focus:outline-none focus:border-[#0F9D58]"
                        >
                          <option value="Kolkata">Kolkata</option>
                          <option value="Delhi">Delhi</option>
                          <option value="Gurugram">Gurugram</option>
                          <option value="Pune">Pune</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-1.5 py-4 rounded-xl text-xs font-semibold text-white bg-[#0F9D58] hover:bg-[#0B7A44] transition-all duration-300 cursor-pointer shadow-lg shadow-[#0F9D58]/10 mt-2"
                    >
                      Request My Quote &rarr;
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0F172A]">
              Why Indian Startups Trust Regikart
            </h2>
            <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
              We combine the expertise of qualified Chartered Accountants with custom dashboard tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {whyChooseUs.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0F9D58]/30 transition-all duration-300 shadow-sm">
                  <div className="p-3 w-fit rounded-xl bg-light-green-bg text-[#0F9D58] border border-light-green-bg mb-5">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display font-semibold text-[#0F172A] text-base mb-2">{item.title}</h3>
                  <p className="text-[#475569] text-xs leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process / Timeline Section */}
      <section className="py-20 md:py-28 bg-[#DFF7EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0F172A]">
              Compliance Made Simple
            </h2>
            <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
              Get registered in three straightforward steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Visual connector line */}
            <div className="hidden md:block absolute top-[68px] left-20 right-20 h-0.5 bg-[#0F9D58] z-0" />
            
            {processSteps.map((step, idx) => (
              <div key={idx} className="relative z-10 p-8 rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-md space-y-4 text-center md:text-left">
                <div className="font-display text-4xl font-extrabold text-[#0F9D58]">{step.step}</div>
                <h3 className="font-display font-bold text-[#0F172A] text-lg">{step.title}</h3>
                <p className="text-[#475569] text-sm leading-relaxed max-w-sm mx-auto md:mx-0">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0F172A]">
              What Our Clients Say
            </h2>
            <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
              Real testimonials from founders and small business owners across India.
            </p>
          </div>

          <Testimonials testimonialsList={homeTestimonials} />
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 md:py-28 bg-[#FFFFFF] border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0F172A]">
              Frequently Asked Questions
            </h2>
            <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
              Have questions about our service model or compliance? Here are the answers.
            </p>
          </div>

          <FAQ questions={homeFAQs} />
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-20 bg-[#F8FAFC] relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="relative rounded-3xl bg-gradient-to-r from-[#0F9D58] to-[#22C55E] p-10 md:p-16 text-center space-y-6 md:space-y-8 shadow-2xl">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Ready to Launch Your Business?
            </h2>
            <p className="text-white/90 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Get in touch with us to file GST or incorporate your startup today. Speak with our qualified Chartered Accountant partners for a free 15-minute consultation.
            </p>
            <div>
              <button
                onClick={() => setCurrentPage('gst')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-semibold text-[#0F9D58] bg-white hover:bg-slate-50 shadow-xl transition-all duration-300 cursor-pointer"
              >
                Get Started Now <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
