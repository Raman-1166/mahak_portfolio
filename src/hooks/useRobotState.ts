import { useState, useEffect, useRef } from 'react';
import { RobotState, PortfolioSection } from '@/components/Robot/types';

interface UseRobotStateProps {
  activeSection: PortfolioSection;
  isMoving: boolean;
  isNear: boolean;
  isHovered: boolean;
}

export function useRobotState({
  activeSection,
  isMoving,
  isNear,
  isHovered,
}: UseRobotStateProps) {
  const [currentState, setCurrentState] = useState<RobotState>('IDLE');
  const [debugPhase, setDebugPhase] = useState<'ERROR' | 'THINKING' | 'FIXING' | 'SUCCESS'>('ERROR');

  // Periodic coffee break or idle animation trigger
  useEffect(() => {
    const interval = setInterval(() => {
      // Periodic coffee break when in hero or about section
      if (activeSection === 'hero' || activeSection === 'about') {
        setCurrentState('COFFEE_BREAK');
        setTimeout(() => {
          setCurrentState('IDLE');
        }, 4000);
      }
    }, 25000);

    return () => clearInterval(interval);
  }, [activeSection]);

  // Section-driven primary default activity
  useEffect(() => {
    if (isHovered) {
      setCurrentState('LOOKING');
      return;
    }

    if (isMoving) {
      setCurrentState('WALKING');
      return;
    }

    switch (activeSection) {
      case 'hero':
        setCurrentState('CODING');
        break;
      case 'about':
        setCurrentState('IDLE');
        break;
      case 'skills':
        setCurrentState('DEBUGGING');
        break;
      case 'backend':
        setCurrentState('DATABASE');
        break;
      case 'projects':
        setCurrentState('CODING');
        break;
      case 'contact':
        setCurrentState('SUCCESS');
        break;
      default:
        setCurrentState('IDLE');
    }
  }, [activeSection, isMoving, isHovered, isNear]);

  // Debugging sub-cycle (Error -> Thinking -> Fixing -> Success)
  useEffect(() => {
    if (currentState !== 'DEBUGGING') return;

    const t1 = setTimeout(() => setDebugPhase('THINKING'), 1400);
    const t2 = setTimeout(() => setDebugPhase('FIXING'), 2800);
    const t3 = setTimeout(() => setDebugPhase('SUCCESS'), 4200);
    const t4 = setTimeout(() => setDebugPhase('ERROR'), 6000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [currentState, debugPhase]);

  return {
    currentState,
    debugPhase,
    setCurrentState,
  };
}
