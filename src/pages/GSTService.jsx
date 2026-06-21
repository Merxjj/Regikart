import React, { useState } from 'react';
import FAQ from '../components/FAQ';
import Testimonials from '../components/Testimonials';
import { ArrowRight, CheckCircle2, ShieldCheck, Send, Sparkles } from 'lucide-react';

export default function GSTService() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', businessType: 'Proprietorship' });

  const gstBenefits = [
    {
      title: 'Claim Input Tax Credit (ITC)',
      description: 'Offset the GST paid on purchases (raw materials, office equipment, services) against the tax due on sales.',
    },
    {
      title: 'Legally Sell Interstate',
      description: 'Expand your market beyond state borders. Registration is mandatory for selling goods to other states.',
    },
    {
      title: 'List on E-commerce Portals',
      description: 'Sell on Amazon, Flipkart, Myntra, or your own Shopify store. Having a GSTIN is a mandatory gateway.',
    },
    {
      title: 'Open Current Bank Accounts',
      description: 'Having a GST certificate is widely accepted by banks as valid proof of business registration to open current accounts.',
    },
  ];

  const gstTimeline = [
    {
      step: '01',
      title: 'Submit Basic Docs',
      description: 'Upload PAN, Aadhaar, photo, and business address proof on our secure dashboard.',
      time: 'Day 1',
    },
    {
      step: '02',
      title: 'Application Preparation',
      description: 'Our dedicated CAs review your documents, select the correct HSN/SAC codes, and draft the application.',
      time: 'Day 1-2',
    },
    {
      step: '03',
      title: 'Portal Submission',
      description: 'The GST application is submitted on the government portal. We generate the ARN (Application Reference Number).',
      time: 'Day 2-3',
    },
    {
      step: '04',
      title: 'GSTIN Approval & Issuance',
      description: 'Government officers verify the documents and approve your GSTIN certificate.',
      time: 'Day 5-7',
    },
  ];

  const pricingPackages = [
    {
      name: 'Basic Registration',
      price: '₹499',
      govtFees: '₹0 (Government fees are nil for GST)',
      popular: true,
      features: [
        'Dedicated CA Specialist',
        'HSN / SAC Code Selection Support',
        'GST application drafting & portal filing',
        'ARN generation and updates tracking',
        'GST registration certificate delivery',
      ],
    },
    {
      name: 'Registration + 3 Months Filings',
      price: '₹2,499',
      govtFees: '₹0 (Plus filing charges included)',
      popular: false,
      features: [
        'Everything in Basic Registration',
        '3 Months of GSTR-1 & GSTR-3B filings',
        'Monthly Input Tax Credit (ITC) reconciliation',
        'TDS credit checks & adjustments',
        'Dedicated tax advisor support',
      ],
    },
  ];

  const gstFAQs = [
    {
      question: 'Who is required to register for GST in India?',
      answer: 'Any business whose aggregate turnover exceeds ₹40 Lakhs (for goods) or ₹20 Lakhs (for services) in a financial year must register. However, registration is mandatory regardless of turnover for e-commerce sellers, interstate sellers, and casual taxable persons.',
    },
    {
      question: 'What documents are required for GST Registration?',
      answer: 'You will need: (1) PAN card of the owner/partnership/company, (2) Aadhaar card, (3) Photograph of the promoter/partner, (4) Proof of business address (electricity bill/rent agreement + NOC), and (5) Bank account details (cancelled cheque or statement).',
    },
    {
      question: 'Is physical presence required for GST registration?',
      answer: 'No, the entire process is 100% online and paperless. You can securely upload scan copies of your documents from anywhere in India.',
    },
    {
      question: 'How long is the GST Certificate valid?',
      answer: 'Once issued, a GST registration certificate is valid permanently unless it is surrendered by the taxpayer or cancelled by government authorities.',
    },
  ];

  const gstTestimonials = [
    {
      name: 'Rajesh Nair',
      role: 'Director, Nair Exporters',
      text: 'Our GSTIN was approved within 5 days! The CA guided us perfectly through the address proof NOC requirement. No hidden fees.',
    },
    {
      name: 'Preeti Kapoor',
      role: 'E-commerce Seller, LoomCraft',
      text: 'I needed a GSTIN to register on Amazon. Regikart handled it within a week. Highly professional support.',
    },
    {
      name: 'Devendra Jha',
      role: 'Founder, Jha Consulting',
      text: 'Amazing pricing. Other offline consultants quote 3x of what Regikart charges. Excellent service and clean dashboard.',
    },
  ];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone) {
      setFormSubmitted(true);
    }
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] min-h-screen pt-20">
      
      {/* GST Hero */}
      <section className="relative py-16 md:py-24 overflow-hidden bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-green-bg border border-[#0F9D58]/20 text-xs font-semibold text-[#0F9D58]">
                <Sparkles className="h-3.5 w-3.5" /> Instant Filing Assistance
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0F172A] leading-tight">
                Get Your GST Registration <br />
                <span className="text-[#0F9D58]">In 5-7 Days flat.</span>
              </h1>
              <p className="text-[#475569] text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Legally register your proprietorship, partnership, or company under GST. Upload documents online, track updates, and consult certified CAs. Complete packages starting at just ₹499.
              </p>
              
              <div className="flex flex-wrap gap-6 justify-center lg:justify-start pt-2">
                <div className="flex items-center gap-2 text-sm text-[#475569]">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#0F9D58]" />
                  <span>ARN generated in 48 hours</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#475569]">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#0F9D58]" />
                  <span>100% online & paperless</span>
                </div>
              </div>
            </div>

            {/* Right Form Card (Background: White #FFFFFF, borders: #E2E8F0) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[420px] rounded-3xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 shadow-2xl relative">
                
                {formSubmitted ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="h-16 w-16 rounded-full bg-light-green-bg text-[#0F9D58] flex items-center justify-center mx-auto border border-[#0F9D58]/20">
                      <ShieldCheck className="h-8 w-8" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0F172A]">Application Received!</h3>
                    <p className="text-[#475569] text-sm leading-relaxed">
                      A dedicated compliance expert will call you on <strong className="text-[#0F172A]">{formData.phone}</strong> in the next 15 minutes to start your paperwork.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <h3 className="font-display text-lg font-bold text-[#0F172A] mb-2">Speak to a CA Partner</h3>
                    
                    <div>
                      <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-1.5">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-slate-50 text-[#0F172A] text-sm focus:outline-none focus:border-[#0F9D58] focus:ring-4 focus:ring-[#DFF7EA] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-1.5">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-slate-50 text-[#0F172A] text-sm focus:outline-none focus:border-[#0F9D58] focus:ring-4 focus:ring-[#DFF7EA] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="9876543210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-slate-50 text-[#0F172A] text-sm focus:outline-none focus:border-[#0F9D58] focus:ring-4 focus:ring-[#DFF7EA] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-1.5">Business Type</label>
                      <select
                        value={formData.businessType}
                        onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] text-sm focus:outline-none focus:border-[#0F9D58] transition-colors"
                      >
                        <option value="Proprietorship">Proprietorship</option>
                        <option value="Partnership">Partnership</option>
                        <option value="Pvt Ltd Company">Private Limited Company</option>
                        <option value="LLP">LLP</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-1.5 py-4 rounded-xl text-sm font-semibold text-white bg-[#0F9D58] hover:bg-[#0B7A44] transition-all duration-300 cursor-pointer mt-2 shadow-lg shadow-[#0F9D58]/10"
                    >
                      Request Callback <Send className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Benefits Section (Cards: #FFFFFF, borders: #E2E8F0) */}
      <section className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              Benefits of GST Registration
            </h2>
            <p className="text-[#475569] text-sm">
              Registering for GST unlocks multiple business growth pathways and tax efficiencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {gstBenefits.map((benefit, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0F9D58]/20 transition-all duration-300 shadow-sm">
                <h3 className="font-display font-semibold text-[#0F172A] text-lg mb-3 flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#0F9D58]" /> {benefit.title}
                </h3>
                <p className="text-[#475569] text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GST Timeline (Background: #DFF7EA, Step Numbers: #0F9D58, content cards: #FFFFFF) */}
      <section className="py-20 md:py-28 bg-[#DFF7EA] border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              GST Registration Process
            </h2>
            <p className="text-[#475569] text-sm">
              Our streamlined onboarding ensures your GSTIN certificate is active in 4 simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {gstTimeline.map((step, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] relative shadow-sm">
                <div className="absolute top-4 right-6 text-[#0F9D58] font-display font-extrabold text-sm">{step.time}</div>
                <div className="font-display text-4xl font-extrabold text-[#0F9D58]/20 mb-3">{step.step}</div>
                <h3 className="font-display font-semibold text-[#0F172A] text-sm mb-2">{step.title}</h3>
                <p className="text-[#475569] text-xs leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Cards (Cards: #FFFFFF, borders: #E2E8F0) */}
      <section className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              Transparent GST Plans
            </h2>
            <p className="text-[#475569] text-sm">
              No hourly billings. No complex pricing structures. Choose the pack that suits your scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {pricingPackages.map((pack, idx) => (
              <div
                key={idx}
                className={`relative flex flex-col justify-between p-8 rounded-3xl border transition-all duration-300 ${
                  pack.popular
                    ? 'bg-[#FFFFFF] border-[#0F9D58] shadow-2xl'
                    : 'bg-[#FFFFFF] border-[#E2E8F0] hover:border-slate-300'
                }`}
              >
                {pack.popular && (
                  <span className="absolute top-0 right-8 -translate-y-1/2 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#0F9D58] text-white shadow-md shadow-[#0F9D58]/10">
                    Recommended
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#0F172A]">{pack.name}</h3>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className="text-3xl font-extrabold text-[#0F172A] font-display">{pack.price}</span>
                      <span className="text-xs text-[#475569]">Fixed Fee</span>
                    </div>
                    <p className="text-xs text-[#475569] mt-1">{pack.govtFees}</p>
                  </div>

                  <hr className="border-[#E2E8F0]" />

                  <ul className="space-y-3">
                    {pack.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-[#475569]">
                        <ShieldCheck className="h-4.5 w-4.5 text-[#0F9D58] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <a
                    href="#contact"
                    className={`w-full inline-flex items-center justify-center gap-1.5 py-4 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 ${
                      pack.popular
                        ? 'bg-[#0F9D58] hover:bg-[#0B7A44] text-white shadow-lg shadow-[#0F9D58]/10'
                        : 'bg-[#F8FAFC] hover:bg-slate-200 text-[#0F172A] border border-[#E2E8F0]'
                    }`}
                  >
                    Select Plan <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials (Background: #F8FAFC) */}
      <section className="py-20 md:py-28 bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              Approved & Active Reviews
            </h2>
            <p className="text-[#475569] text-sm">
              Read how we assist micro-sellers and exporters with GST filings and approvals.
            </p>
          </div>

          <Testimonials testimonialsList={gstTestimonials} />
        </div>
      </section>

      {/* FAQs (Background: #FFFFFF) */}
      <section className="py-20 md:py-28 bg-[#FFFFFF] border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              GST Registration FAQs
            </h2>
            <p className="text-[#475569] text-sm">
              Still confused about HSN codes, turnover limits, or penalty charges? Check our answers.
            </p>
          </div>

          <FAQ questions={gstFAQs} />
        </div>
      </section>
    </div>
  );
}
