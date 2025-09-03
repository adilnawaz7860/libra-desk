"use client";;
import { AnimatePresence, motion } from "motion/react";
import { Playfair_Display, Inter } from 'next/font/google';


import { cn } from "@/lib/utils";
import React from "react";

const defaultVariants = {
  hidden: { rotateX: -90, opacity: 0 },
  visible: { rotateX: 0, opacity: 1 },
};


const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-hero',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-body',
});
export function FlipText({
  children,
  duration = 0.5,
  delayMultiple = 0.08,
  className,
  as: Component = "span",
  variants,
  ...props
}) {
  const MotionComponent = motion.create(Component);
  const characters = React.Children.toArray(children).join("").split("");

  return (
    (<div className={`flex justify-center space-x-2 ${playfair.variable}`}>
      <AnimatePresence mode="wait">
        {characters.map((char, i) => (
          <MotionComponent
            key={i}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={variants || defaultVariants}
            transition={{ duration, delay: i * delayMultiple }}
            className={cn("origin-center drop-shadow-sm", className)}
            {...props}>
            {char}
          </MotionComponent>
        ))}
      </AnimatePresence>
    </div>)
  );
}
