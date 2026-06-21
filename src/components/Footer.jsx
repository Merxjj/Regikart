import React from 'react';
import { ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer({ setCurrentPage }) {
  return (
    <footer className="bg-[#0F172A] border-t border-slate-800 text-[#CBD5E1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-primary-green">
                <ShieldCheck className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-lg font-bold text-white">Regikart</span>
            </div>
            <p className="text-sm leading-relaxed text-[#CBD5E1]/80">
              India's online corporate compliance, tax filing, and registration stack. Driven by technology, verified by qualified Chartered Accountants.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="text-[#CBD5E1] hover:text-[#22C55E] transition-colors" aria-label="LinkedIn">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="#" className="text-[#CBD5E1] hover:text-[#22C55E] transition-colors" aria-label="Twitter">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="text-[#CBD5E1] hover:text-[#22C55E] transition-colors" aria-label="Facebook">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Registration Services</h3>
            <ul className="space-y-2.5 text-sm">
              <li><button onClick={() => setCurrentPage('gst')} className="hover:text-[#22C55E] text-left transition-colors">GST Registration</button></li>
              <li><a href="#" className="hover:text-[#22C55E] transition-colors">Private Limited Company</a></li>
              <li><a href="#" className="hover:text-[#22C55E] transition-colors">LLP Registration</a></li>
              <li><a href="#" className="hover:text-[#22C55E] transition-colors">One Person Company</a></li>
            </ul>
          </div>

          {/* Compliance & Tax */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Tax & Compliance</h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-[#22C55E] transition-colors">GST Filing (GSTR-1, 3B)</a></li>
              <li><a href="#" className="hover:text-[#22C55E] transition-colors">Income Tax Returns (ITR)</a></li>
              <li><a href="#" className="hover:text-[#22C55E] transition-colors">ROC Compliance</a></li>
              <li><a href="#" className="hover:text-[#22C55E] transition-colors">Virtual CFO</a></li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="space-y-3.5 text-sm">
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">Contact Info</h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="h-5 w-5 text-[#22C55E] shrink-0 mt-0.5" />
              <span>Salt Lake Sector V, Kolkata, WB, 700091</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-5 w-5 text-[#22C55E] shrink-0" />
              <span>+91-70444-94804</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-5 w-5 text-[#22C55E] shrink-0" />
              <span>hello@regikart.com</span>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#CBD5E1]/60">
          <p>© {new Date().getFullYear()} Regikart Private Limited. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
