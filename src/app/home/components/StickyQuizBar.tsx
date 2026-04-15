'use client';

import React, { useEffect, useRef, useState } from 'react';

const questions = [
  {
    id: 'space',
    question: 'Where will your garden live?',
    options: ['Kitchen countertop', 'Dining area or sideboard', 'Dedicated growing space'],
  },
  {
    id: 'plants',
    question: 'What do you want to grow?',
    options: ['Fresh herbs only', 'Salad greens and herbs', 'Vegetables and full crops'],
  },
  {
    id: 'harvest',
    question: 'How often do you cook?',
    options: ['A few times per week', 'Daily meals at home', 'Meal prep and batch cooking'],
  },
];

const recommendations: Record<string, string> = {
  '000': 'Lumina Mini — Perfect for starting small.',
  '001': 'Lumina Mini — Just enough for casual cooking.',
  '010': 'Lumina Home — Room for variety.',
  '011': 'Lumina Home — Keep up with daily harvests.',
  '100': 'Lumina Home — Great centerpiece for your space.',
  '101': 'Lumina Pro — Serious growing potential.',
  '110': 'Lumina Pro — Maximum yield for enthusiasts.',
  '111': 'Lumina Pro — Farm-level production at home.',
  default: 'Lumina Home — Our most versatile garden.',
};

export default function StickyQuizBar() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState('');
  const dismissed = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (dismissed.current) return;
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnswer = (idx: number) => {
    const newAnswers = [...answers, idx > 0 ? 1 : 0];
    if (step < questions.length - 1) {
      setAnswers(newAnswers);
      setStep(step + 1);
    } else {
      const key = newAnswers.map(String).join('');
      setResult(recommendations[key] || recommendations.default);
      setAnswers(newAnswers);
      setStep(questions.length);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setResult('');
  };

  const dismiss = () => {
    dismissed.current = true;
    setVisible(false);
    setOpen(false);
  };

  const current = questions[step];

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 sticky-quiz ${visible ? 'visible' : ''}`}
    >
      <div
        className={`bg-cream border-t border-indigo/10 shadow-soft-xl transition-all duration-500 overflow-hidden ${
          open ? 'max-h-[400px]' : 'max-h-0'
        }`}
      >
        <div className="max-w-2xl mx-auto px-6 py-8">
          {step < questions.length ? (
            <div>
              <div className="flex items-center gap-2 mb-6">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-0.5 flex-1 rounded-full transition-colors duration-300 ${
                      i <= step ? 'bg-coral' : 'bg-indigo/20'
                    }`}
                  />
                ))}
              </div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-indigo font-semibold mb-3">
                Question {step + 1} of {questions.length}
              </p>
              <h3 className="font-serif text-xl text-charcoal mb-6">{current.question}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {current.options.map((opt, i) => (
                  <button
                    key={opt}
                    onClick={() => handleAnswer(i)}
                    className="text-left px-4 py-3.5 rounded-xl border border-indigo/15 text-sm text-charcoal hover:border-coral hover:bg-coral/5 transition-all duration-200 font-medium"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-[0.4em] text-indigo font-semibold mb-3">Your Match</p>
              <p className="font-serif text-2xl text-charcoal mb-5">{result}</p>
              <div className="flex items-center justify-center gap-4">
                <a href="#shop" className="btn-accent px-6 py-3 rounded-full text-sm font-semibold tracking-[0.12em] uppercase">
                  See This Garden
                </a>
                <button onClick={reset} className="text-sm text-charcoal-light hover:text-charcoal transition-colors font-medium underline underline-offset-4">
                  Retake quiz
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-cream border-t border-indigo/10 px-4 py-2 flex items-center justify-between gap-3 shadow-soft-sm">
        <div className="flex items-center gap-2">
          <span className="sensor-dot w-1.5 h-1.5 rounded-full bg-coral flex-shrink-0" />
          <p className="text-xs font-medium text-charcoal">
            Not sure which garden fits?
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => setOpen(!open)}
            className="btn-primary px-4 py-1.5 rounded-full text-[10px] font-semibold tracking-[0.12em] uppercase"
          >
            {open ? 'Close' : 'Take Quiz'}
          </button>
          <button
            onClick={dismiss}
            className="w-5 h-5 rounded-full border border-indigo/20 flex items-center justify-center text-charcoal-light hover:text-charcoal hover:border-charcoal/30 transition-colors"
            aria-label="Dismiss"
          >
            <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5" stroke="currentColor" strokeWidth="1.5">
              <path d="M2 2l8 8M10 2l-8 8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}