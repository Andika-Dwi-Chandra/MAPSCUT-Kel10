import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import { cn } from "./utils";

function ContextMenu({ children, ...props }) {
  return <ContextMenuPrimitive.Root {...props}>{children}</ContextMenuPrimitive.Root>;
}

function ContextMenuTrigger(props) {
  return <ContextMenuPrimitive.Trigger {...props} />;
}

function ContextMenuContent({ className, ...props }) {
  return <ContextMenuPrimitive.Content className={cn("rounded-md border bg-background p-2 shadow-lg", className)} {...props} />;
}

function ContextMenuItem({ className, ...props }) {
  return <ContextMenuPrimitive.Item className={cn("cursor-pointer rounded-sm px-2 py-1 text-sm outline-none focus:bg-accent", className)} {...props} />;
}

export { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger };