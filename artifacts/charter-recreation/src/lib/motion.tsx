import {
  AnimatePresence,
  LayoutGroup,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type HTMLMotionProps,
  type Variants,
} from 'framer-motion';
import { useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';

/** Premium easing — cubic-bezier(0.22, 1, 0.36, 1) */
export const easeOut = [0.22, 1, 0.36, 1] as const;

export const duration = {
  fast: 0.4,
  base: 0.55,
  slow: 0.7,
} as const;

export const pageVariants: Variants = {
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: easeOut },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.32, ease: easeOut },
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: easeOut },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: duration.base, ease: easeOut },
  },
};

export const cardEnter: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: duration.base, ease: easeOut },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.97, x: 24 },
  show: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 120, damping: 18, mass: 0.85 },
  },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.slow, ease: easeOut },
  },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.slow, ease: easeOut },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

export const staggerFast: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.06,
    },
  },
};

export const heroStagger: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.12,
    },
  },
};

export const cardHover = {
  y: -2,
  scale: 1.01,
  transition: { duration: 0.28, ease: easeOut },
};

export const cardTap = {
  scale: 0.99,
  transition: { duration: 0.15, ease: easeOut },
};

type MotionDivProps = HTMLMotionProps<'div'> & {
  children: ReactNode;
  className?: string;
};

export function PageTransition({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={reduce ? undefined : pageVariants}
      initial={reduce ? false : 'initial'}
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}

export function Reveal({
  children,
  className,
  variants = fadeUp,
  delay = 0,
  once = true,
  amount = 0.28,
  as: Tag = motion.div,
  ...rest
}: MotionDivProps & {
  variants?: Variants;
  delay?: number;
  once?: boolean;
  amount?: number;
  as?: typeof motion.div | typeof motion.section | typeof motion.article | typeof motion.span;
}) {
  const reduce = useReducedMotion();
  return (
    <Tag
      className={className}
      variants={reduce ? undefined : variants}
      initial={reduce ? false : 'hidden'}
      whileInView={reduce ? undefined : 'show'}
      viewport={{ once, amount, margin: '0px 0px -8% 0px' }}
      transition={reduce ? undefined : { delay, duration: duration.base, ease: easeOut }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Stagger({
  children,
  className,
  fast = false,
  once = true,
  amount = 0.22,
  variants,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  fast?: boolean;
  once?: boolean;
  amount?: number;
  variants?: Variants;
} & HTMLMotionProps<'div'>) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={reduce ? undefined : variants ?? (fast ? staggerFast : staggerContainer)}
      initial={reduce ? false : 'hidden'}
      whileInView={reduce ? undefined : 'show'}
      viewport={{ once, amount, margin: '0px 0px -6% 0px' }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  variants = fadeUp,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  as?: 'div' | 'article' | 'span' | 'li';
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp className={className} variants={reduce ? undefined : variants}>
      {children}
    </Comp>
  );
}

export function MotionCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={reduce ? undefined : cardEnter}
      whileHover={reduce ? undefined : cardHover}
      whileTap={reduce ? undefined : cardTap}
    >
      {children}
    </motion.div>
  );
}

export function SoftFloat({
  children,
  className,
  amplitude = 5,
  durationMs = 7000,
  delay = 0,
  ...rest
}: {
  children?: ReactNode;
  className?: string;
  amplitude?: number;
  durationMs?: number;
  delay?: number;
} & Omit<HTMLMotionProps<'div'>, 'animate' | 'transition' | 'children'>) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -amplitude, 0] }}
      transition={{ duration: durationMs / 1000, repeat: Infinity, ease: 'easeInOut', delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Count-up for visible stats — keeps final display value accurate. */
export function CountUp({
  value,
  suffix = '',
  decimals = 0,
  className,
  durationSec = 1.1,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
  className?: string;
  durationSec?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const mv = useMotionValue(reduce ? value : 0);
  const display = useTransform(mv, (latest) => {
    const n = decimals > 0 ? latest.toFixed(decimals) : Math.round(latest).toString();
    return `${n}${suffix}`;
  });

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      mv.set(value);
      return;
    }
    const controls = animate(mv, value, {
      duration: durationSec,
      ease: easeOut,
    });
    return controls.stop;
  }, [inView, value, reduce, mv, durationSec]);

  return <motion.span ref={ref} className={className}>{display}</motion.span>;
}

/** Progress bar that fills when scrolled into view. */
export function ProgressFill({
  width,
  className,
}: {
  width: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.i
      className={className}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={reduce ? undefined : { scaleX: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.85, ease: easeOut, delay: 0.15 }}
      style={{ width, transformOrigin: 'left center', display: 'block' }}
    />
  );
}

/**
 * Cursor-reactive tilt — phones, cards, and mock UI feel alive.
 * Nested transforms keep parent CSS rotates intact.
 */
export function AliveTilt({
  children,
  className,
  max = 7,
  gloss = false,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  gloss?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 160, damping: 18, mass: 0.4 });
  const springY = useSpring(my, { stiffness: 160, damping: 18, mass: 0.4 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [max, -max]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-max, max]);
  const glossX = useTransform(springX, [-0.5, 0.5], [20, 80]);
  const glossY = useTransform(springY, [-0.5, 0.5], [15, 85]);
  const sheen = useTransform(
    [glossX, glossY],
    ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,.28), transparent 55%)`,
  );

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={`alive-tilt${gloss ? ' alive-tilt-gloss' : ''}${className ? ` ${className}` : ''}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
      {gloss ? (
        <motion.span className="alive-tilt-sheen" aria-hidden="true" style={{ background: sheen }} />
      ) : null}
    </motion.div>
  );
}

/** Horizontal parallax shift following the pointer — lighter than full tilt. */
export function AliveShift({
  children,
  className,
  amount = 10,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(useTransform(mx, [-0.5, 0.5], [-amount, amount]), { stiffness: 120, damping: 20 });
  const y = useSpring(useTransform(my, [-0.5, 0.5], [-amount * 0.6, amount * 0.6]), { stiffness: 120, damping: 20 });

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export { motion, AnimatePresence, LayoutGroup };
