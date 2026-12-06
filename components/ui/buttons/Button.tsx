import React from "react"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "brand-solid" | "brand-outline" | "outline" | "secondary" | "ghost" | "link"
  size?: "sm" | "default" | "lg"
  children: React.ReactNode
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "default", children, ...props }, ref) => {
    // Base styles
    const baseStyles =
      "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-300 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 font-nunito  disabled:cursor-not-allowed"

    // Variant styles
    const variantStyles = {
      default: "bg-wine text-white hover:bg-wine-light focus:ring-gold-300",
      'brand-solid': "bg-gradient-button text-white shadow-soft hover:brightness-95",
      'brand-outline': "border-[1.5px] border-brand bg-white text-brand hover:bg-gold-50 ",
      outline: "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 focus:ring-slate-500",
      secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200 focus:ring-slate-500",
      ghost: "text-slate-900 hover:bg-slate-100 focus:ring-slate-500",
      link: "text-brand underline-offset-4 hover:underline focus:ring-blue-500",
    }

    // Size styles
    const sizeStyles = {
      sm: "py-3 px-6 text-xs",
      default: "py-4 px-6",
      lg: "py-6 px-6",
    }

    const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`

    return (
      <button ref={ref} className={combinedClassName} {...props}>
        {children}
      </button>
    )
  },
)

Button.displayName = "Button"

export { Button }
