// ✅ components/vip/VipFaq.tsx
'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface VipFaqProps {
  faqs?: Array<{
    id: number;
    question: string;
    answer: string;
  }>;
}

const VipFaq: React.FC<VipFaqProps> = ({
  faqs = [
    {
      id: 1,
      question: "How do I become a VIP member?",
      answer: "To become a VIP member, you need to reach the required betting amount for each level. The more you bet, the higher your VIP level becomes."
    },
    {
      id: 2,
      question: "What are the benefits of VIP membership?",
      answer: "VIP members enjoy exclusive bonuses, higher withdrawal limits, dedicated customer support, personalized promotions, and special rewards based on their level."
    },
    {
      id: 3,
      question: "How do I check my VIP progress?",
      answer: "You can check your VIP progress in the VIP Club section. It shows your current level, progress to the next level, and all available benefits."
    },
    {
      id: 4,
      question: "Are VIP rewards permanent?",
      answer: "VIP rewards are based on your current level. If you maintain your betting activity, you'll keep your level and benefits. Inactive accounts may see level adjustments."
    },
    {
      id: 5,
      question: "Can I lose my VIP status?",
      answer: "VIP status is based on your betting activity. If you become inactive for extended periods, your level may be adjusted, but you can always regain it through active betting."
    }
  ]
}) => {
  const [openFaqs, setOpenFaqs] = useState<number[]>([]);

  const toggleFaq = (id: number) => {
    setOpenFaqs(prev => 
      prev.includes(id) 
        ? prev.filter(faqId => faqId !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
      <div className="space-y-3">
        {faqs.map((faq) => (
          <div key={faq.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleFaq(faq.id)}
              className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-900">{faq.question}</span>
              {openFaqs.includes(faq.id) ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>
            {openFaqs.includes(faq.id) && (
              <div className="px-4 pb-3">
                <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default VipFaq; 