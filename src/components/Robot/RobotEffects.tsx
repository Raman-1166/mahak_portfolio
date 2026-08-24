import { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RobotState, PortfolioSection } from './types';

interface RobotEffectsProps {
  state: RobotState;
  debugPhase: 'ERROR' | 'THINKING' | 'FIXING' | 'SUCCESS';
  section: PortfolioSection;
}

export const RobotEffects = memo(function RobotEffects({
  state,
  debugPhase,
  section,
}: RobotEffectsProps) {
  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-visible">
      {/* --- DESK / WORKBENCH MAT BASE --- */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-72 h-3.5 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent rounded-full blur-[2px]" />
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent rounded-full shadow-[0_0_12px_rgba(6,182,212,0.4)]" />

      {/* --- COFFEE CUP & STEAM --- */}
      <div className="absolute bottom-8 left-8 flex flex-col items-center">
        {state === 'COFFEE_BREAK' && (
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0.3, 0.7, 0], y: [-2, -14], scale: [0.8, 1.2] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
            className="w-1.5 h-1.5 rounded-full bg-cyan-200/60 blur-[1px] mb-1"
          />
        )}
        <div className="w-5 h-6 rounded-b-md bg-slate-800 border border-slate-600 relative flex items-center justify-center shadow-lg">
          <div className="w-2.5 h-3 rounded-r-md border border-slate-600 absolute -right-2 top-1" />
          <span className="text-[7px] font-mono text-cyan-400 font-bold">☕</span>
        </div>
      </div>

      {/* --- DATABASE CYLINDER & API PACKETS (Active in Database / Backend state) --- */}
      {(state === 'DATABASE' || section === 'backend') && (
        <div className="absolute bottom-8 right-6 flex flex-col items-center">
          {/* Pulsing Database Tower */}
          <div className="w-10 h-16 rounded-lg bg-slate-900/90 border border-emerald-500/60 shadow-[0_0_15px_rgba(16,185,129,0.3)] flex flex-col justify-between p-1.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-[6px] font-mono text-emerald-400 font-bold">MYSQL</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="space-y-1">
              <div className="h-1 bg-emerald-500/40 rounded-full w-full animate-pulse" />
              <div className="h-1 bg-emerald-500/60 rounded-full w-4/5" />
              <div className="h-1 bg-emerald-500/30 rounded-full w-full" />
            </div>
            <span className="text-[6px] font-mono text-emerald-300/80 text-center">ACID: OK</span>
          </div>

          {/* Floating Data Flow Packets */}
          <motion.div
            animate={{
              x: [-40, 0],
              y: [-15, 0],
              opacity: [0, 1, 0],
            }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-6 -left-12 px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-400/50 text-[7px] font-mono text-cyan-300 shadow-md"
          >
            API ➔ DAO
          </motion.div>
        </div>
      )}

      {/* --- DEBUGGING HUD OVERHEAD --- */}
      <AnimatePresence>
        {state === 'DEBUGGING' && (
          <motion.div
            key={debugPhase}
            initial={{ opacity: 0, y: -6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute top-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-lg backdrop-blur-md shadow-xl border text-[9px] font-mono whitespace-nowrap"
            style={{
              borderColor:
                debugPhase === 'ERROR'
                  ? 'rgba(239, 68, 68, 0.7)'
                  : debugPhase === 'SUCCESS'
                  ? 'rgba(16, 185, 129, 0.7)'
                  : 'rgba(6, 182, 212, 0.7)',
              backgroundColor:
                debugPhase === 'ERROR'
                  ? 'rgba(40, 10, 10, 0.9)'
                  : debugPhase === 'SUCCESS'
                  ? 'rgba(10, 35, 20, 0.9)'
                  : 'rgba(10, 25, 40, 0.9)',
              color:
                debugPhase === 'ERROR'
                  ? '#f87171'
                  : debugPhase === 'SUCCESS'
                  ? '#34d399'
                  : '#38bdf8',
            }}
          >
            {debugPhase === 'ERROR' && <span>⚠️ NullPointerException in AuthController</span>}
            {debugPhase === 'THINKING' && <span>🔍 Analyzing Stack Trace &amp; Beans...</span>}
            {debugPhase === 'FIXING' && <span>⚡ Applying @Transactional Patch...</span>}
            {debugPhase === 'SUCCESS' && <span>✓ Test Suite Passed: 100% OK</span>}
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- SUCCESS / CELEBRATION SPARKLES --- */}
      {state === 'SUCCESS' && (
        <div className="absolute inset-0 flex items-center justify-center">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 1 }}
              animate={{
                scale: [0, 1.5, 0],
                x: [(Math.random() - 0.5) * 80, (Math.random() - 0.5) * 140],
                y: [(Math.random() - 0.5) * 80, (Math.random() - 0.5) * 140],
                opacity: [1, 0.8, 0],
              }}
              transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.25 }}
              className="absolute w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"
            />
          ))}
          <motion.div
            animate={{ scale: [0.95, 1.05, 0.95] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-2 px-3 py-1 rounded-lg bg-emerald-950/90 border border-emerald-400 text-[10px] font-mono font-bold text-emerald-300 shadow-xl"
          >
            READY TO BUILD // 100%
          </motion.div>
        </div>
      )}
    </div>
  );
});
