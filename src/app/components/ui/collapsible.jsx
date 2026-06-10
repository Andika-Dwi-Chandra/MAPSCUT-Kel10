import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import { cn } from "./utils";

function Collapsible({ className, ...props }) {
  return <CollapsiblePrimitive.Root className={cn(className)} {...props} />;
}

function CollapsibleTrigger({ className, ...props }) {
  return <CollapsiblePrimitive.Trigger className={cn("cursor-pointer", className)} {...props} />;
}

function CollapsibleContent({ className, ...props }) {
  return <CollapsiblePrimitive.Content className={cn(className)} {...props} />;
}

export { Collapsible, CollapsibleContent, CollapsibleTrigger };