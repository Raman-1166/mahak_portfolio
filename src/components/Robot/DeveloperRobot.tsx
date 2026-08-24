import { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RobotAction, SECTION_BADGES } from './types';

interface DeveloperRobotProps {
  action: RobotAction;
  sectionKey: string;
  isScrolling: boolean;
  scrollDirection: 'down' | 'up' | 'none';
  velocity: number;
  onDismiss: () => void;
}

export const DeveloperRobot = memo(function DeveloperRobot({
  action,
  sectionKey,
  isScrolling,
  scrollDirection,
  velocity,
  onDismiss,
}: DeveloperRobotProps) {
  const currentBadge = SECTION_BADGES[sectionKey] || SECTION_BADGES.hero;
  const { themeColor, glowColor, text } = currentBadge;

  // Dynamic chassis tilt based on scroll velocity and direction
  const tiltAngle =
    scrollDirection === 'down'
      ? Math.min(18, 5 + velocity * 120)
      : scrollDirection === 'up'
      ? Math.max(-18, -5 - velocity * 120)
      : 0;

  // Flame intensity
  const flameIntensity = isScrolling ? 1.2 + Math.min(0.6, velocity * 40) : 0.85;

  return (
    <div className="relative flex flex-col items-center select-none group">
      {/* --- SINGLE SUBTLE HOLOGRAPHIC BADGE --- */}
      <div className="mb-2 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={text}
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.92 }}
            transition={{ duration: 0.3 }}
            className="px-3 py-1 rounded-full backdrop-blur-md border shadow-lg flex items-center gap-2 text-[11px] font-mono whitespace-nowrap"
            style={{
              borderColor: `${themeColor}40`,
              backgroundColor: 'rgba(10, 15, 26, 0.85)',
              color: themeColor,
              boxShadow: `0 0 12px ${glowColor}`,
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse shrink-0"
              style={{ backgroundColor: themeColor }}
            />
            <span className="tracking-wide">{text}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* --- MAIN FREESTANDING HOVER-BOT AVATAR (Click to Remove) --- */}
      <motion.div
        onClick={onDismiss}
        animate={{
          rotate: tiltAngle,
          y: isScrolling ? 0 : [-3, 3, -3],
        }}
        transition={{
          rotate: { duration: 0.25, ease: 'easeOut' },
          y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="relative w-32 h-44 cursor-pointer"
        style={{
          filter: `drop-shadow(0 0 14px ${glowColor})`,
        }}
        title="Click to hide robot (Double-click anywhere to restore)"
      >
        {/* Soft Ambient Core Glow */}
        <div
          className="absolute inset-4 rounded-full blur-xl pointer-events-none -z-10 opacity-30 transition-colors duration-500"
          style={{ backgroundColor: themeColor }}
        />

        {/* --- ORBITING SPRING/JAVA NODES IN SKILLS MODE --- */}
        {action === 'SKILLS_ORBS' && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 pointer-events-none"
          >
            <div className="w-4 h-4 rounded-full border border-purple-400/80 bg-purple-950/80 shadow-md absolute -top-2 left-4 flex items-center justify-center text-[8px] font-mono text-purple-300">
              ☕
            </div>
            <div className="w-4 h-4 rounded-full border border-cyan-400/80 bg-cyan-950/80 shadow-md absolute -bottom-2 right-4 flex items-center justify-center text-[8px] font-mono text-cyan-300">
              🌱
            </div>
          </motion.div>
        )}

        {/* --- SCANNING SONAR IN ABOUT MODE --- */}
        {action === 'SCANNING' && (
          <motion.div
            animate={{ scale: [0.8, 1.6], opacity: [0.5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
            className="absolute -inset-4 rounded-full border border-blue-400/40 pointer-events-none"
          />
        )}

        {/* --- VECTOR HOVER-BOT CHASSIS --- */}
        <svg
          viewBox="0 0 120 140"
          className="w-full h-full overflow-visible"
        >
          <defs>
            <linearGradient id="stealthHull" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="60%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
            <linearGradient id="titaniumSeams" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="50%" stopColor="#334155" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
            <linearGradient id="plasmaThrust" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor={themeColor} />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>

          {/* --- ANTI-GRAV REPVLSOR THRUSTERS --- */}
          <g>
            {/* Left Thruster Pod */}
            <rect x="36" y="96" width="12" height="14" rx="4" fill="url(#titaniumSeams)" stroke="#475569" strokeWidth="1" />
            <g style={{ transform: `scaleY(${flameIntensity})`, transformOrigin: '42px 110px' }}>
              <polygon points="37,110 47,110 42,128" fill="url(#plasmaThrust)" />
            </g>

            {/* Right Thruster Pod */}
            <rect x="72" y="96" width="12" height="14" rx="4" fill="url(#titaniumSeams)" stroke="#475569" strokeWidth="1" />
            <g style={{ transform: `scaleY(${flameIntensity})`, transformOrigin: '78px 110px' }}>
              <polygon points="73,110 83,110 78,128" fill="url(#plasmaThrust)" />
            </g>
          </g>

          {/* --- MAIN AERODYNAMIC CHASSIS --- */}
          <rect
            x="32"
            y="46"
            width="56"
            height="52"
            rx="14"
            fill="url(#stealthHull)"
            stroke="#334155"
            strokeWidth="1.8"
          />

          {/* Chest Circuit Accents */}
          <path
            d="M 40 56 L 80 56 L 74 84 L 46 84 Z"
            fill="#090d16"
            stroke={themeColor}
            strokeWidth="1.2"
            strokeOpacity="0.8"
          />

          {/* Micro Reactor Core */}
          <circle cx="60" cy="70" r="6.5" fill="#020617" stroke={themeColor} strokeWidth="1.5" />
          <circle
            cx="60"
            cy="70"
            r="3.5"
            fill={themeColor}
            className="animate-pulse"
            style={{ filter: `drop-shadow(0 0 6px ${themeColor})` }}
          />

          {/* --- SLEEK VISOR & SENSOR HEAD --- */}
          <g>
            <rect x="54" y="38" width="12" height="10" rx="3" fill="#1e293b" />
            {/* Curved Helmet */}
            <rect
              x="34"
              y="12"
              width="52"
              height="30"
              rx="12"
              fill="url(#stealthHull)"
              stroke="#475569"
              strokeWidth="1.8"
            />
            {/* Glass Sensor Visor */}
            <rect
              x="38"
              y="16"
              width="44"
              height="18"
              rx="7"
              fill="#030712"
              stroke={themeColor}
              strokeWidth="1.2"
            />

            {/* Glowing Sensor Eyes */}
            <g>
              <rect x="44" y="21" width="8" height="6" rx="2" fill={themeColor} />
              <rect x="68" y="21" width="8" height="6" rx="2" fill={themeColor} />
              <circle cx="48" cy="24" r="1.2" fill="#ffffff" />
              <circle cx="72" cy="24" r="1.2" fill="#ffffff" />
            </g>
          </g>

          {/* --- FLOATING HOLOGRAPHIC CODE DATAPAD --- */}
          <g>
            {/* Holographic Tablet Screen */}
            <polygon
              points="44,52 76,52 76,72 44,72"
              fill="rgba(6, 182, 212, 0.08)"
              stroke={themeColor}
              strokeWidth="1.2"
              strokeDasharray="2 1"
            />
            <line x1="48" y1="58" x2="66" y2="58" stroke={themeColor} strokeWidth="1.2" strokeOpacity="0.9" />
            <line x1="48" y1="63" x2="72" y2="63" stroke="#38bdf8" strokeWidth="1.2" strokeOpacity="0.7" />
            <line x1="48" y1="68" x2="62" y2="68" stroke="#8b5cf6" strokeWidth="1.2" strokeOpacity="0.7" />

            {/* Articulated Cyber Hands */}
            <circle cx="42" cy="62" r="3" fill="#334155" stroke={themeColor} strokeWidth="1" />
            <circle cx="78" cy="62" r="3" fill="#334155" stroke={themeColor} strokeWidth="1" />
          </g>
        </svg>

        {/* Hover Hint on Bot */}
        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] font-mono text-muted-foreground/70 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          click to dismiss
        </div>
      </motion.div>
    </div>
  );
});
