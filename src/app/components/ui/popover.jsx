import * as PopoverPrimitive from "@radix-ui/react-popover";
import { cn } from "./utils";

function Popover({ className, ...props }) {
  return <PopoverPrimitive.Root {...props} />;
}

function PopoverTrigger({ className, ...props }) {
  return <PopoverPrimitive.Trigger className={cn(className)} {...props} />;
}

function PopoverContent({ className, ...props }) {
  return <PopoverPrimitive.Content className={cn("rounded-md border border-input bg-background p-4 shadow-lg", className)} {...props} />;
}

export { Popover, PopoverContent, PopoverTrigger };