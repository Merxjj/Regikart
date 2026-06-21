import React from 'react';
import { ArrowRight, Building, FileText, ShieldCheck, Percent } from 'lucide-react';

export default function Services({ onSelectService }) {
  const serviceCards = [
    {
      title: 'GST Registration',
      description: 'Quick government registration for new businesses, e-commerce sellers, and service providers.',
      price: '₹499',
      originalPrice: '₹1,499',
      features: ['GSTIN generated in 5-7 days', 'Qualified CA assistance', 'Free GST Invoice template set'],
      icon: Percent,
      cta: 'Get GST Now',
      popular: true,
      tag: 'gst',
    },
    {
      title: 'Company Incorporation',
      description: 'Incorporate your Private Limited, One Person Company (OPC), or LLP legally and fast.',
      price: '₹1,999',
      originalPrice: '₹4,999',
      features: ['Name Approval & DSC keys', 'SPICe+ Government filing', 'PAN & TAN certificates'],
      icon: Building,
      cta: 'Incorporate Now',
      popular: false,
      tag: 'company',
    },
    {
      title: 'GST Return Filing',
      description: 'Monthly/quarterly tax preparation, reconciliations, and filing (GSTR-1, GSTR-3B).',
      price: '₹999/mo',
      originalPrice: '₹2,499',
      features: ['Monthly sales reconciliation', 'Input Tax Credit (ITC) check', 'Zero penalty filing guarantee'],
      icon: FileText,
      cta: 'Start Filing',
      popular: false,
      tag: 'gst-filing',
    },
  ];

  return (
    <div id="services" className="py-20 md:py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0F172A]">
            Our Core Compliance Services
          </h2>
          <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
            Choose the right starting point for your business. We offer fixed pricing with zero hidden CAs fees.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {serviceCards.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`relative flex flex-col justify-between p-8 rounded-3xl border transition-all duration-300 transform hover:-translate-y-1.5 hover:border-[#0F9D58] hover:shadow-lg ${
                  service.popular
                    ? 'bg-[#FFFFFF] border-[#0F9D58] shadow-md shadow-[#0F9D58]/5'
                    : 'bg-[#FFFFFF] border-[#E2E8F0]'
                }`}
              >
                {service.popular && (
                  <span className="absolute top-0 right-8 -translate-y-1/2 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#0F9D58] text-white shadow-md shadow-[#0F9D58]/20">
                    Most Popular
                  </span>
                )}

                <div className="space-y-6">
                  {/* Icon & Details */}
                  <div className="flex items-center gap-4">
                    <div className="p-3.5 rounded-2xl bg-light-green-bg text-[#0F9D58] border border-light-green-bg">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-[#0F172A]">{service.title}</h3>
                      <div className="flex items-baseline gap-1.5 mt-0.5">
                        <span className="text-sm text-[#475569] line-through">{service.originalPrice}</span>
                        <span className="text-xl font-bold text-[#0F172A] font-display">{service.price}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[#475569] text-sm leading-relaxed">
                    {service.description}
                  </p>

                  <hr className="border-[#E2E8F0]" />

                  {/* Bullet points */}
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-[#475569]">
                        <ShieldCheck className="h-4.5 w-4.5 text-[#0F9D58] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <button
                    onClick={() => onSelectService(service.tag)}
                    className={`w-full inline-flex items-center justify-center gap-1.5 py-3.5 rounded-2xl text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                      service.popular
                        ? 'bg-[#0F9D58] hover:bg-[#0B7A44] text-white shadow-lg'
                        : 'bg-[#F8FAFC] hover:bg-slate-100 text-[#0F172A] border border-[#E2E8F0]'
                    }`}
                  >
                    {service.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
