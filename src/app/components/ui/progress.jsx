import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "./utils";

function Progress({ className, ...props }) {
  return (
    <ProgressPrimitive.Root className={cn("relative h-2 overflow-hidden rounded-full bg-muted", className)} {...props}>
      <ProgressPrimitive.Indicator className="h-full bg-primary transition-all" />
    </ProgressPrimitive.Root>
  );
}

export { Progress };