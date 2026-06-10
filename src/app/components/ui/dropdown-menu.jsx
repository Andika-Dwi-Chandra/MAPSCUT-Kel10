import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { cn } from "./utils";

function DropdownMenu({ children, ...props }) {
  return <DropdownMenuPrimitive.Root {...props}>{children}</DropdownMenuPrimitive.Root>;
}

function DropdownMenuTrigger(props) {
  return <DropdownMenuPrimitive.Trigger {...props} />;
}

function DropdownMenuContent({ className, ...props }) {
  return <DropdownMenuPrimitive.Content className={cn("rounded-md border bg-background p-2 shadow-lg", className)} {...props} />;
}

function DropdownMenuItem({ className, ...props }) {
  return <DropdownMenuPrimitive.Item className={cn("cursor-pointer rounded-sm px-2 py-1 text-sm outline-none focus:bg-accent", className)} {...props} />;
}

function DropdownMenuSeparator(props) {
  return <DropdownMenuPrimitive.Separator className="my-1 h-px bg-border" {...props} />;
}

export { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger };