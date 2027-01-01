import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "min-h-[52px] w-full min-w-0 rounded-2xl border-[1.5px] border-input bg-paper px-[18px] py-3 text-lg transition-[border-color] duration-200 placeholder:text-[#5c6982] focus-visible:border-primary focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-accent file:inline-flex file:mr-3 file:border-0 file:bg-transparent file:font-medium file:text-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
