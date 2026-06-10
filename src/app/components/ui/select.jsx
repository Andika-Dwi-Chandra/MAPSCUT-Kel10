import * as SelectPrimitive from "@radix-ui/react-select";
import { cn } from "./utils";

function Select({ className, ...props }) {
  return <SelectPrimitive.Root {...props} />;
}

function SelectTrigger({ className, children, ...props }) {
  return (
    <SelectPrimitive.Trigger className={cn("inline-flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className)} {...props}>
      {children}
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({ className, ...props }) {
  return <SelectPrimitive.Content className={cn("overflow-hidden rounded-md border bg-background shadow-lg", className)} {...props} />;
}

function SelectItem({ className, ...props }) {
  return <SelectPrimitive.Item className={cn("cursor-pointer select-none rounded-sm px-2 py-2 text-sm outline-none focus:bg-accent", className)} {...props} />;
}

export { Select, SelectContent, SelectItem, SelectTrigger };