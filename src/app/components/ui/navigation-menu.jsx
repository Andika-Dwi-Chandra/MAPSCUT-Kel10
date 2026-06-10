import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { cn } from "./utils";

function NavigationMenu({ children, ...props }) {
  return <NavigationMenuPrimitive.Root className={cn("relative z-10", props.className)} {...props}>{children}</NavigationMenuPrimitive.Root>;
}

function NavigationMenuList({ className, ...props }) {
  return <NavigationMenuPrimitive.List className={cn("flex list-none p-0 m-0", className)} {...props} />;
}

function NavigationMenuItem({ children, ...props }) {
  return <NavigationMenuPrimitive.Item {...props}>{children}</NavigationMenuPrimitive.Item>;
}

function NavigationMenuTrigger({ className, ...props }) {
  return <NavigationMenuPrimitive.Trigger className={cn("inline-flex items-center justify-center px-3 py-2 text-sm font-medium", className)} {...props} />;
}

function NavigationMenuContent({ className, ...props }) {
  return <NavigationMenuPrimitive.Content className={cn("absolute left-0 top-full mt-2 rounded-md border bg-background p-4 shadow-lg", className)} {...props} />;
}

export { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger };