import * as TogglePrimitive from "@radix-ui/react-toggle";
import { cn } from "./utils";

function Toggle({ className, ...props }) {
  return <TogglePrimitive.Root className={cn("inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className)} {...props} />;
}

export { Toggle };