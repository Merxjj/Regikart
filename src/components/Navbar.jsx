import React, { useState, useRef } from 'react';
import { ShieldCheck, Menu, X, ArrowRight, ChevronDown, Building, Percent, FileText, Briefcase, Users, ShieldAlert } from 'lucide-react';

export default function Navbar({ currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(true);
    }, 200); // 200ms intentional hover delay
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(false);
    }, 150); // 150ms exit delay
  };

  const servicesList = [
    {
      category: 'Registrations',
      items: [
        { name: 'Company Incorporation', desc: 'Pvt Ltd, LLP, and OPC setup', icon: Building },
        { name: 'GST Registration', desc: 'Secure new GSTIN in 5 days', icon: Percent },
      ]
    },
    {
      category: 'Taxes & ROC',
      items: [
        { name: 'GST Filing', desc: 'Monthly/quarterly returns filing', icon: FileText },
        { name: 'ROC Compliance', desc: 'Annual MCA filings & KYC support', icon: ShieldCheck },
      ]
    },
    {
      category: 'Finance Stack',
      items: [
        { name: 'Virtual CFO', desc: 'Corporate tax advisory & MIS', icon: Briefcase },
        { name: 'Payroll & TDS', desc: 'Salary rollouts & tax payments', icon: Users },
      ]
    }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-borders/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo (Acts as Home route to reduce header clutter) */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setCurrentPage('home'); setIsOpen(false); setIsDropdownOpen(false); }}>
            <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-primary-green shadow-lg shadow-primary-green/20">
              <ShieldCheck className="h-6 w-6 text-white" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-primary-text">
              Regikart
            </span>
          </div>

          {/* Desktop Nav Links (Clean & SaaS-focused) */}
          <div className="hidden md:flex items-center gap-8">
            
            {/* Services Dropdown Container with Hover Debounce */}
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`inline-flex items-center gap-1 text-sm font-semibold py-3 focus:outline-none transition-colors ${
                  isDropdownOpen || currentPage === 'gst' ? 'text-primary-green' : 'text-primary-text hover:text-primary-green'
                }`}
              >
                Services <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Mega Dropdown Menu */}
              {isDropdownOpen && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[640px] bg-white border border-borders rounded-3xl shadow-2xl p-6 grid grid-cols-3 gap-6 z-50 animate-in fade-in slide-in-from-top-2 duration-250"
                >
                  {servicesList.map((cat, idx) => (
                    <div key={idx} className="space-y-3">
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{cat.category}</h4>
                      <div className="space-y-1">
                        {cat.items.map((item, itemIdx) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={itemIdx}
                              onClick={() => {
                                setCurrentPage('gst');
                                setIsDropdownOpen(false);
                              }}
                              className="w-full text-left p-2.5 rounded-xl hover:bg-light-green-bg/60 group transition-all duration-300"
                            >
                              <div className="flex items-center gap-2">
                                <div className="p-1.5 rounded-lg bg-slate-50 text-slate-500 group-hover:bg-white group-hover:text-primary-green border border-slate-100 transition-colors">
                                  <Icon className="h-4 w-4" />
                                </div>
                                <span className="text-xs font-bold text-primary-text group-hover:text-dark-green transition-colors">{item.name}</span>
                              </div>
                              <p className="text-[10px] text-secondary-text mt-1 pl-8 leading-snug">{item.desc}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => { setCurrentPage('home'); setIsDropdownOpen(false); }}
              className="text-sm font-semibold text-primary-text hover:text-primary-green transition-colors"
            >
              Pricing
            </button>
            <button
              onClick={() => { setCurrentPage('home'); setIsDropdownOpen(false); }}
              className="text-sm font-semibold text-primary-text hover:text-primary-green transition-colors"
            >
              Blog
            </button>
            <button
              onClick={() => { setCurrentPage('home'); setIsDropdownOpen(false); }}
              className="text-sm font-semibold text-primary-text hover:text-primary-green transition-colors"
            >
              Contact
            </button>
          </div>

          {/* Desktop CTA Action Panel */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => { setCurrentPage('login'); setIsDropdownOpen(false); }}
              className="text-sm font-semibold text-primary-text hover:text-primary-green transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={() => { setCurrentPage('gst'); setIsDropdownOpen(false); }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-primary-green hover:bg-dark-green shadow-md shadow-primary-green/10 hover:shadow-primary-green/20 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-secondary-text hover:text-primary-text hover:bg-slate-50 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-borders px-4 pt-2 pb-6 space-y-4 shadow-lg max-h-[85vh] overflow-y-auto">
          {servicesList.map((cat, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 py-1.5">{cat.category}</div>
              {cat.items.map((item, itemIdx) => (
                <button
                  key={itemIdx}
                  onClick={() => {
                    setCurrentPage('gst');
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-6 py-2.5 rounded-xl text-sm font-medium text-secondary-text hover:text-primary-green hover:bg-light-green-bg/50 transition-all"
                >
                  {item.name}
                </button>
              ))}
            </div>
          ))}
          
          {/* Mobile General Links */}
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-1">
            <button onClick={() => { setCurrentPage('home'); setIsOpen(false); }} className="w-full text-left px-4 py-2 text-sm font-semibold text-primary-text hover:text-primary-green">Pricing</button>
            <button onClick={() => { setCurrentPage('home'); setIsOpen(false); }} className="w-full text-left px-4 py-2 text-sm font-semibold text-primary-text hover:text-primary-green">Blog</button>
            <button onClick={() => { setCurrentPage('home'); setIsOpen(false); }} className="w-full text-left px-4 py-2 text-sm font-semibold text-primary-text hover:text-primary-green">Contact</button>
          </div>

          <div className="pt-4 border-t border-borders space-y-3">
            <button
              onClick={() => { setCurrentPage('login'); setIsOpen(false); }}
              className="block w-full text-center px-4 py-3 rounded-xl text-base font-medium text-primary-text hover:bg-slate-50 transition-all"
            >
              Sign In
            </button>
            <button
              onClick={() => { setCurrentPage('gst'); setIsOpen(false); }}
              className="block w-full text-center px-4 py-3 rounded-xl text-base font-semibold text-white bg-primary-green hover:bg-dark-green transition-all"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
