import * as LabelPrimitive from "@radix-ui/react-label";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "./utils";

function Form({ className, ...props }) {
  return <form className={cn("space-y-4", className)} {...props} />;
}

function FormField({ className, ...props }) {
  return <div className={cn("space-y-2", className)} {...props} />;
}

function FormItem({ className, ...props }) {
  return <div className={cn("space-y-1", className)} {...props} />;
}

function FormLabel({ className, ...props }) {
  return <LabelPrimitive.Root className={cn("text-sm font-medium leading-none", className)} {...props} />;
}

function FormControl({ className, ...props }) {
  return <div className={cn(className)} {...props} />;
}

function FormDescription({ className, ...props }) {
  return <p className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

function FormMessage({ className, ...props }) {
  return <p className={cn("text-sm text-destructive", className)} {...props} />;
}

export { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage };