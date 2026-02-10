import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import quotesData from '../content/quotes.json';

interface Quote {
  id: string;
  text: string;
  author: string;
}

export function QuoteWidget() {
  const [quote, setQuote] = useState<Quote | null>(null);

  useEffect(() => {
    // 随机选择一条金句
    const randomIndex = Math.floor(Math.random() * quotesData.length);
    setQuote(quotesData[randomIndex]);
  }, []);

  if (!quote) return null;

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-8 z-[60] max-w-[200px] md:max-w-[320px] text-right pointer-events-none select-none">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="flex flex-col gap-1"
        >
          <p className="text-xs md:text-sm font-serif italic leading-relaxed text-[#111]/40 tracking-wide">
            {quote.text}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
