import { useReducedMotion } from 'framer-motion';

export function useReducedMotionSafe() {
  const shouldReduceMotion = useReducedMotion();

  const pageVariants = shouldReduceMotion
    ? {
        initial: { opacity: 1 },
        animate: { opacity: 1 },
        exit: { opacity: 1 },
      }
    : {
        initial: { opacity: 0, y: 10 },
        animate: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
        },
        exit: {
          opacity: 0,
          y: -6,
          transition: { duration: 0.18, ease: 'easeIn' },
        },
      };

  const cardHover = shouldReduceMotion
    ? {}
    : {
        y: -3,
        transition: { duration: 0.2, ease: 'easeOut' },
      };

  return {
    shouldReduceMotion,
    pageVariants,
    cardHover,
  };
}
