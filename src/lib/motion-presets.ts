import { Variants } from "framer-motion";

export const pageTransition = {
  initial: { opacity: 0, y: 18 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
  },
  exit: {
    opacity: 0,
    y: -14,
    transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] },
  },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 0.61, 0.36, 1], delay },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1], delay },
  }),
};

export const hoverLift = {
  whileHover: { y: -4, scale: 1.01 },
  whileTap: { scale: 0.985 },
  transition: { type: "spring", stiffness: 260, damping: 20, mass: 0.4 },
};

export const cardHover = {
  whileHover: { y: -6, scale: 1.01, boxShadow: "0 18px 50px rgba(0,0,0,0.08)" },
  transition: { type: "spring", stiffness: 220, damping: 18, mass: 0.4 },
};

export const stagger = (staggerChildren = 0.08) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      when: "beforeChildren",
    },
  },
});
