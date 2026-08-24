import { useEffect, useRef, useState } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

interface UseRobotCursorProps {
  containerRef: React.RefObject<HTMLDivElement>;
  enabled?: boolean;
}

export function useRobotCursor({ containerRef, enabled = true }: UseRobotCursorProps) {
  const [isNear, setIsNear] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [facing, setFacing] = useState<'left' | 'right'>('right');

  // Motion values for target offset [-45px to 45px] inside boundary
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const lookX = useMotionValue(0);
  const lookY = useMotionValue(0);

  // Smooth springs for laggy natural response (not instantaneous teleportation)
  const springX = useSpring(targetX, { stiffness: 45, damping: 18 });
  const springY = useSpring(targetY, { stiffness: 45, damping: 18 });
  const lookSpringX = useSpring(lookX, { stiffness: 75, damping: 14 });
  const lookSpringY = useSpring(lookY, { stiffness: 75, damping: 14 });

  const lastPos = useRef({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);
  const moveTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    // Check if mobile / touch
    if (window.matchMedia('(max-width: 768px)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Distance from robot center
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      setIsNear(dist < 400);

      // Facing orientation based on cursor position relative to robot
      if (dx < -20) {
        setFacing('left');
      } else if (dx > 20) {
        setFacing('right');
      }

      // Looking angles (clamped normalized values [-1, 1])
      const normalizedLookX = Math.max(-1, Math.min(1, dx / 400));
      const normalizedLookY = Math.max(-1, Math.min(1, dy / 400));
      lookX.set(normalizedLookX * 12); // eye/head movement in pixels
      lookY.set(normalizedLookY * 8);

      // Robot movement inside its boundary box (clamped)
      const clampedX = Math.max(-45, Math.min(45, (dx / 300) * 45));
      const clampedY = Math.max(-25, Math.min(25, (dy / 300) * 25));

      targetX.set(clampedX);
      targetY.set(clampedY);

      // Detect movement
      if (Math.abs(e.clientX - lastPos.current.x) > 2 || Math.abs(e.clientY - lastPos.current.y) > 2) {
        setIsMoving(true);
        lastPos.current = { x: e.clientX, y: e.clientY };

        if (moveTimeout.current) clearTimeout(moveTimeout.current);
        moveTimeout.current = setTimeout(() => {
          setIsMoving(false);
        }, 300);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (moveTimeout.current) clearTimeout(moveTimeout.current);
    };
  }, [containerRef, enabled, lookX, lookY, targetX, targetY]);

  return {
    springX,
    springY,
    lookSpringX,
    lookSpringY,
    facing,
    isNear,
    isMoving,
    isHovered,
    setIsHovered,
  };
}
