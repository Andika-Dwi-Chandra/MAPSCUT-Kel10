import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "./utils";

function TooltipProvider(props) {
  return <TooltipPrimitive.Provider {...props} />;
}

function Tooltip({ children, ...props }) {
  return <TooltipPrimitive.Root {...props}>{children}</TooltipPrimitive.Root>;
}

function TooltipTrigger({ ...props }) {
  return <TooltipPrimitive.Trigger {...props} />;
}

function TooltipContent({ className, ...props }) {
  return <TooltipPrimitive.Content className={cn("rounded-md bg-slate-950 px-3 py-1 text-sm text-white shadow-lg", className)} sideOffset={5} {...props} />;
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };