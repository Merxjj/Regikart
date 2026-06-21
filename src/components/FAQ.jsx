import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ({ questions }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4 max-w-3xl mx-auto bg-[#FFFFFF] p-6 rounded-3xl border border-[#E2E8F0] shadow-sm">
      {questions.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="border-b border-[#E2E8F0] last:border-0 overflow-hidden transition-all duration-300"
          >
            <button
              onClick={() => toggle(index)}
              className="w-full flex items-center justify-between py-5 text-left font-display font-semibold text-[#0F172A] hover:text-[#0F9D58] transition-colors"
            >
              <span>{faq.question}</span>
              <span className={`ml-4 shrink-0 p-1.5 rounded-lg transition-colors ${isOpen ? 'text-[#0F9D58] bg-light-green-bg' : 'text-slate-400 bg-slate-50'}`}>
                {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </span>
            </button>
            <div
              className={`transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-60 pb-5' : 'max-h-0'
              } overflow-hidden`}
            >
              <div className="text-sm leading-relaxed text-[#475569]">
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
