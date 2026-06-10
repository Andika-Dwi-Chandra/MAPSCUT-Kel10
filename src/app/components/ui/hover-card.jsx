import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import { cn } from "./utils";

function HoverCard({ children, ...props }) {
  return <HoverCardPrimitive.Root {...props}>{children}</HoverCardPrimitive.Root>;
}

function HoverCardTrigger(props) {
  return <HoverCardPrimitive.Trigger {...props} />;
}

function HoverCardContent({ className, ...props }) {
  return <HoverCardPrimitive.Content className={cn("rounded-md border bg-background p-3 shadow-lg", className)} sideOffset={5} {...props} />;
}

export { HoverCard, HoverCardContent, HoverCardTrigger };