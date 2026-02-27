"use client";

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'Shuttoマップは無料ですか？',
      answer:
        '全機能、無料でご利用いただけます。将来的に変更する可能性がありますが、その際には事前にご案内いたします。',
    },
    {
      question: 'カテゴリーは何個追加できますか？',
      answer:
        'カテゴリーの追加数に制限はありません。自由にカテゴリーを作成して、場所を整理することができます。',
    },
    {
      question: 'アプリからナビを開始できますか？',
      answer:
        'はい、可能です。保存した場所をタップすると、ワンクリックでGoogleマップに遷移し、そこからナビゲーションを開始できます。',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-[50px] md:py-[100px] bg-shutto-accent flex justify-center items-center">
      <div className="w-full max-w-[1400px] px-5 md:px-[300px] flex flex-col items-center gap-[30px] md:gap-[50px]">
        
        {/* タイトル */}
        <h2 className="text-[20px] md:text-[36px] font-bold text-shutto-dark text-center leading-[24px] md:leading-[43px] font-['Noto_Sans_JP'] w-full">
          よくあるご質問
        </h2>

        {/* 質問リストコンテナ */}
        <div className="flex flex-col gap-[10px] md:gap-[16px] w-full max-w-[800px]">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-shutto-light rounded-[10px] md:rounded-[24px] overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between text-left p-[10px] md:p-[24px] hover:bg-gray-100/50 transition-colors"
              >
                <span className="text-[13px] md:text-[18px] font-bold text-shutto-dark font-['Noto_Sans_JP'] pr-2">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-shutto-dark flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-[10px] md:px-[24px] pb-[15px] md:pb-[24px] text-[14px] md:text-[16px] text-gray-600 leading-relaxed font-['Noto_Sans_JP'] border-t border-gray-100/50 pt-2">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
