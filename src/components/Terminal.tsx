import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface TerminalProps {
  lines: string[];
  typingSpeed?: number;
  className?: string;
}

/**
 * Typewriter-style terminal component.
 * Lines are typed out one by one with a blinking cursor.
 * Reduced to a simple static display when motion is not preferred.
 */
export function Terminal({ lines, typingSpeed = 45, className }: TerminalProps) {
  const [displayedLines, setDisplayedLines] = useState<string[]>(['']);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [done, setDone] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (currentLine >= lines.length) {
      setDone(true);
      return;
    }

    const target = lines[currentLine];

    if (currentChar < target.length) {
      intervalRef.current = setInterval(() => {
        setCurrentChar((prev) => {
          const next = prev + 1;
          setDisplayedLines((dl) => {
            const updated = [...dl];
            updated[currentLine] = target.slice(0, next);
            return updated;
          });
          if (next >= target.length) {
            clearInterval(intervalRef.current!);
            // Short pause then move to next line
            setTimeout(() => {
              setCurrentLine((l) => l + 1);
              setCurrentChar(0);
              setDisplayedLines((dl) => [...dl, '']);
            }, 400);
          }
          return next;
        });
      }, typingSpeed);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [currentLine, currentChar, lines, typingSpeed]);

  return (
    <div
      className={`font-mono text-sm bg-background/60 border border-border/40 rounded-xl overflow-hidden ${className ?? ''}`}
      role="status"
      aria-live="polite"
      aria-label="Terminal status output"
    >
      {/* Terminal title bar */}
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/30 bg-muted/20">
        <span className="w-3 h-3 rounded-full bg-red-500/70" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
        <span className="w-3 h-3 rounded-full bg-green-500/70" />
        <span className="ml-2 text-xs text-muted-foreground">terminal</span>
      </div>

      {/* Terminal body */}
      <div className="p-4 space-y-1 min-h-[120px]">
        {displayedLines.map((line, i) => {
          const isLast = i === displayedLines.length - 1;
          const isPrompt = lines[i]?.startsWith('$');
          return (
            <div key={i} className="flex items-start gap-2">
              {isPrompt ? (
                <span className="text-primary select-none shrink-0">$</span>
              ) : (
                <span className="text-muted-foreground/40 select-none shrink-0">›</span>
              )}
              <span
                className={
                  isPrompt
                    ? 'text-foreground'
                    : 'text-primary/80'
                }
              >
                {isPrompt ? line.slice(2) : line}
              </span>
              {isLast && !done && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block w-[2px] h-4 bg-primary ml-0.5 mt-0.5 shrink-0"
                />
              )}
            </div>
          );
        })}
        {done && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-2 mt-1"
          >
            <span className="text-primary select-none">$</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="inline-block w-[2px] h-4 bg-primary"
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
