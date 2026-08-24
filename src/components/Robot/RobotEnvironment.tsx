import { forwardRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RobotState, PortfolioSection } from './types';
import { DeveloperRobot } from './DeveloperRobot';
import { RobotEffects } from './RobotEffects';
import { MotionValue } from 'framer-motion';
import { Eye, EyeOff, Terminal } from 'lucide-react';

interface RobotEnvironmentProps {
  state: RobotState;
  debugPhase: 'ERROR' | 'THINKING' | 'FIXING' | 'SUCCESS';
  section: PortfolioSection;
  facing: 'left' | 'right';
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  lookSpringX: MotionValue<number>;
  lookSpringY: MotionValue<number>;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

export const RobotEnvironment = forwardRef<HTMLDivElement, RobotEnvironmentProps>(
  function RobotEnvironment(
    {
      state,
      debugPhase,
      section,
      facing,
      springX,
      springY,
      lookSpringX,
      lookSpringY,
      isHovered,
      onHoverStart,
      onHoverEnd,
    },
    ref
  ) {
    const [isMinimized, setIsMinimized] = useState(false);

    return (
      <aside
        aria-label="Interactive developer companion"
        className="fixed right-4 lg:right-12 xl:right-20 top-1/2 -translate-y-1/2 z-20 pointer-events-none hidden md:block select-none"
      >
        <motion.div
          ref={ref}
          onMouseEnter={onHoverStart}
          onMouseLeave={onHoverEnd}
          initial={{ opacity: 0, scale: 0.9, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative pointer-events-auto w-80 h-96 rounded-2xl bg-card/40 border border-border/40 backdrop-blur-md shadow-2xl p-4 flex flex-col justify-between overflow-hidden"
          style={{
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 0 20px rgba(6, 182, 212, 0.04)',
          }}
        >
          {/* --- TOP STATUS BAR --- */}
          <div className="flex items-center justify-between z-10 border-b border-border/40 pb-2.5">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-[10px] font-mono font-bold tracking-wider text-muted-foreground uppercase">
                COMPANION // {section}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
              </span>
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1 rounded-md hover:bg-muted/40 text-muted-foreground hover:text-foreground transition-colors focus:outline-none"
                aria-label="Toggle robot environment visibility"
              >
                {isMinimized ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* --- CENTRAL ROBOT WORKSPACE --- */}
          <AnimatePresence>
            {!isMinimized && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="relative flex-1 flex items-center justify-center my-2"
              >
                {/* Environmental Props & Effects */}
                <RobotEffects
                  state={state}
                  debugPhase={debugPhase}
                  section={section}
                />

                {/* Main Interactive Robot Avatar */}
                <DeveloperRobot
                  state={state}
                  facing={facing}
                  springX={springX}
                  springY={springY}
                  lookSpringX={lookSpringX}
                  lookSpringY={lookSpringY}
                  isHovered={isHovered}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* --- BOTTOM TELEMETRY FOOTER --- */}
          <div className="flex items-center justify-between z-10 border-t border-border/40 pt-2 text-[10px] font-mono text-muted-foreground">
            <span className="text-cyan-400/90 font-medium">STATE: {state}</span>
            <span className="text-foreground/70">DEV_ROBOT_v2.4</span>
          </div>
        </motion.div>
      </aside>
    );
  }
);
