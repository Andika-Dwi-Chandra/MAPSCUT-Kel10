import * as MenubarPrimitive from "@radix-ui/react-menubar";
import { cn } from "./utils";

function Menubar({ className, ...props }) {
  return <MenubarPrimitive.Root className={cn("flex rounded-md border bg-background p-1", className)} {...props} />;
}

function MenubarItem({ className, ...props }) {
  return <MenubarPrimitive.Item className={cn("px-3 py-2 text-sm outline-none focus:bg-accent", className)} {...props} />;
}

function MenubarTrigger({ className, ...props }) {
  return <MenubarPrimitive.Trigger className={cn("px-3 py-2 text-sm outline-none focus:bg-accent", className)} {...props} />;
}

function MenubarContent({ className, ...props }) {
  return <MenubarPrimitive.Content className={cn("rounded-md border bg-background p-2 shadow-lg", className)} {...props} />;
}

export { Menubar, MenubarContent, MenubarItem, MenubarTrigger };