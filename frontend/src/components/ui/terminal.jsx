import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function Terminal({ commands = [], outputs = {}, typingSpeed = 50, delayBetweenCommands = 1000 }) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (currentCommandIndex >= commands.length) {
      setIsTyping(false);
      return;
    }

    let textIndex = 0;
    const command = commands[currentCommandIndex];
    const fullText = command + '\n' + (outputs[currentCommandIndex]?.join('\n') || '');

    const interval = setInterval(() => {
      if (textIndex < fullText.length) {
        setDisplayedText(prev => prev + fullText[textIndex]);
        textIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setCurrentCommandIndex(prev => prev + 1);
        }, delayBetweenCommands);
      }
    }, typingSpeed);

    return () => clearInterval(interval);
  }, [currentCommandIndex, commands, outputs, typingSpeed, delayBetweenCommands]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[#1e1e1e] border border-[#849495] rounded-lg p-4 font-mono text-sm text-green-500 w-full h-80 overflow-hidden flex flex-col"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
      </div>
      <div className="flex-1 overflow-y-auto">
        <pre className="text-green-500 whitespace-pre-wrap break-words">
          {displayedText}
          {isTyping && <span className="animate-pulse">▋</span>}
        </pre>
      </div>
    </motion.div>
  );
}
