import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "./utils";

function RadioGroup({ className, ...props }) {
  return <RadioGroupPrimitive.Root className={cn("flex gap-2", className)} {...props} />;
}

function RadioGroupItem({ className, ...props }) {
  return <RadioGroupPrimitive.Item className={cn("inline-flex h-4 w-4 items-center justify-center rounded-full border border-input bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className)} {...props} />;
}

export { RadioGroup, RadioGroupItem };