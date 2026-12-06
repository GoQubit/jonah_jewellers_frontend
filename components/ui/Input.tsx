import * as React from "react"
import { cn } from "@/utils/cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-brand selection:text-primary-foreground dark:bg-input/30 border-gold-200 flex min-w-[200px] rounded-xl border focus:border-brand bg-white px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex  file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Input }