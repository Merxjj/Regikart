import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials({ testimonialsList }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-[#F8FAFC]">
      {testimonialsList.map((item, index) => (
        <div
          key={index}
          className="relative group p-8 rounded-3xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0F9D58]/30 transition-all duration-300 shadow-md flex flex-col justify-between"
        >
          <div className="absolute top-6 right-8 text-slate-100 group-hover:text-indigo-50 transition-colors">
            <Quote className="h-10 w-10 transform scale-x-[-1]" />
          </div>

          <div className="space-y-4 z-10">
            {/* Stars */}
            <div className="flex gap-1 text-[#F59E0B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4.5 w-4.5 fill-current" />
              ))}
            </div>

            {/* Testimonial body */}
            <p className="text-[#475569] text-sm leading-relaxed italic">
              "{item.text}"
            </p>
          </div>

          {/* Author */}
          <div className="flex items-center gap-3 pt-6 mt-6 border-t border-[#E2E8F0]">
            <div className="h-11 w-11 rounded-full bg-gradient-to-br from-[#0F9D58] to-[#22C55E] flex items-center justify-center font-display font-semibold text-white">
              {item.name.charAt(0)}
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm text-[#0F172A]">{item.name}</h4>
              <p className="text-xs text-[#475569]">{item.role}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
