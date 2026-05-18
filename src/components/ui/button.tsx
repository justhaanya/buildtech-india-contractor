import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { motion, type HTMLMotionProps } from "framer-motion"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold tracking-tight transition-all duration-250 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 rounded-xl hover:-translate-y-0.5 active:translate-y-0 shadow-[0_12px_30px_-18px_rgba(0,0,0,0.35)]",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:shadow-[0_16px_38px_-18px_rgba(245,158,11,0.45)]",
        destructive:
          "bg-destructive text-destructive-foreground hover:shadow-[0_16px_36px_-18px_rgba(239,68,68,0.5)]",
        outline:
          "border-2 border-primary/25 bg-white/40 text-foreground shadow-[0_10px_24px_-18px_rgba(15,23,42,0.22)] backdrop-blur-sm hover:border-primary hover:shadow-[0_16px_36px_-20px_rgba(15,23,42,0.28)]",
        secondary:
          "bg-secondary text-secondary-foreground border border-secondary-border shadow-[0_12px_28px_-20px_rgba(15,23,42,0.16)] hover:shadow-[0_16px_36px_-18px_rgba(15,23,42,0.22)]",
        ghost: "border border-transparent hover:bg-accent/10 shadow-none",
        link: "text-primary underline-offset-4 hover:underline hover:translate-y-0 shadow-none",
      },
      size: {
        default: "min-h-11 px-6 py-[14px]",
        sm: "min-h-9 px-4 py-2.5 text-xs",
        lg: "min-h-12 px-7 py-[15px] text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "children">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  children?: React.ReactNode
}

const springHover = {
  whileHover: { y: -2, scale: 1.01 },
  whileTap: { scale: 0.985 },
  transition: { type: "spring", stiffness: 320, damping: 24, mass: 0.45 },
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    if (asChild) {
      const slotProps = props as unknown as React.ComponentPropsWithoutRef<typeof Slot>

      return (
        <motion.div {...springHover} className="inline-block max-w-full" ref={ref as any}>
          <Slot className={cn(buttonVariants({ variant, size, className }))} {...slotProps} />
        </motion.div>
      )
    }

    return (
      <motion.button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...springHover}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
