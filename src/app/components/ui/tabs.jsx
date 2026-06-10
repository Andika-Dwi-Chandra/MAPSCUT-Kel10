import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "./utils";

function Tabs({ className, ...props }) {
  return <TabsPrimitive.Root className={cn("space-y-6", className)} {...props} />;
}

function TabsList({ className, ...props }) {
  return <TabsPrimitive.List className={cn("inline-flex items-center rounded-md border bg-muted p-1", className)} {...props} />;
}

function TabsTrigger({ className, ...props }) {
  return <TabsPrimitive.Trigger className={cn("inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium transition-all hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...props} />;
}

function TabsContent({ className, ...props }) {
  return <TabsPrimitive.Content className={cn("mt-2 focus:outline-none", className)} {...props} />;
}

export { Tabs, TabsContent, TabsList, TabsTrigger };