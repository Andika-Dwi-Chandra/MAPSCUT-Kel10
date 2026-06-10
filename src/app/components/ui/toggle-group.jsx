import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { cn } from "./utils";

function ToggleGroup({ className, ...props }) {
  return <ToggleGroupPrimitive.Root className={cn("inline-flex items-center rounded-md border border-input bg-background", className)} {...props} />;
}

function ToggleGroupItem({ className, ...props }) {
  return <ToggleGroupPrimitive.Item className={cn("inline-flex items-center justify-center px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className)} {...props} />;
}

export { ToggleGroup, ToggleGroupItem };