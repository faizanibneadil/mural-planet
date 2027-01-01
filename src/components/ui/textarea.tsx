import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-[130px] w-full resize-y rounded-2xl border-[1.5px] border-input bg-paper px-[18px] py-3 text-lg transition-[border-color] duration-200 placeholder:text-[#5c6982] focus-visible:border-primary focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
